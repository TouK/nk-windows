import { css, cx } from "@emotion/css";
import React, { CSSProperties, forwardRef, HTMLAttributes, UIEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useForkRef } from "rooks";
import { useSize } from "../../../hooks";
import { Ctx, OverflowContext } from "./OverflowContext";

/**
 * Constant class names of the shadow elements, for selectors in the styles of the container:
 * `styled(ScrollContainer)({ [`.${scrollContainerClasses.shadow}`]: { ... } })`, the same in `sx`.
 */
export const scrollContainerClasses = {
  /** both shadows */
  shadow: "ScrollContainer-shadow",
  /** the shadow at the top edge */
  shadowTop: "ScrollContainer-shadowTop",
  /** the shadow at the bottom edge */
  shadowBottom: "ScrollContainer-shadowBottom",
} as const;

/**
 * Custom property set on each shadow element: a number from 0 (nothing hidden past that edge)
 * to 1 (at least 20px hidden). Styles that replace the default shadow can use it to fade theirs in.
 */
export const SCROLL_SHADOW_STRENGTH_VAR = "--scroll-shadow-strength";

export interface ScrollContainerProps extends HTMLAttributes<HTMLElement> {
  /** class of the element that wraps the children inside the scrolling element */
  contentClassName?: string;
  /** class added to both shadow elements, its styles replace the default ones */
  shadowClassName?: string;
}

interface ShadowStyle extends CSSProperties {
  [SCROLL_SHADOW_STRENGTH_VAR]: number;
}

const shadowHolderClass = css({
  position: "sticky",
  left: 0,
  zIndex: 1,
});

const shadowClass = css({
  position: "absolute",
  width: "100%",
  boxShadow: `0 0 4px calc(var(${SCROLL_SHADOW_STRENGTH_VAR}) * 2px) rgba(0,0,0, .5)`,
});

/**
 * Element that scrolls its children vertically and draws a shadow at the top and at the bottom edge
 * as long as there is content hidden past that edge.
 * The ref points to the scrolling element. The children can scroll it with `useContentScroll`.
 */
export const ScrollContainer = forwardRef<HTMLElement, ScrollContainerProps>(function ScrollContainer(props, forwardedRef) {
  const { children, className, contentClassName, shadowClassName, onScroll, ...passProps } = props;
  const { observe: parentRef, height: availableHeight, entry } = useSize();
  const { observe: childRef, height: contentHeight } = useSize();
  const contentHeightRef = useRef(contentHeight);
  contentHeightRef.current = contentHeight;

  const overflowSize = useMemo(() => Math.max(0, Math.round(contentHeight - availableHeight)), [availableHeight, contentHeight]);
  const [overflowTop, setOverflowTop] = useState(0);
  const [overflowBottom, setOverflowBottom] = useState(0);
  const updateOverflows = useCallback(() => {
    const scrollTop = entry?.target.scrollTop || 0;
    const topOverflow = Math.max(0, Math.min(2, scrollTop / 10));
    const bottomOverflow = Math.max(0, Math.min(2, (overflowSize - scrollTop) / 10));
    setOverflowTop(topOverflow);
    setOverflowBottom(bottomOverflow);
  }, [entry, overflowSize]);

  useEffect(() => {
    updateOverflows();
  }, [updateOverflows]);

  const handleScroll = useCallback(
    (event: UIEvent<HTMLElement>) => {
      updateOverflows();
      onScroll?.(event);
    },
    [onScroll, updateOverflows],
  );

  const [top, bottom] = useMemo(
    () => [overflowTop, overflowBottom].map((size): ShadowStyle => ({ [SCROLL_SHADOW_STRENGTH_VAR]: size / 2 })),
    [overflowBottom, overflowTop],
  );
  const scrollRef = useRef<HTMLElement>();
  const ref = useForkRef(useForkRef(parentRef, scrollRef), forwardedRef);

  const scrollTo = useCallback((top: number) => scrollRef.current?.scrollTo({ top, behavior: "smooth" }), []);

  const hasBottomOverflow = Boolean(overflowBottom);
  const hasTopOverflow = Boolean(overflowTop);

  const ctx = useMemo<Ctx>(
    () => ({
      scrollTo: hasTopOverflow || hasBottomOverflow ? scrollTo : null,
      scrollToTop: hasTopOverflow ? () => scrollTo(0) : null,
      scrollToBottom: hasBottomOverflow ? () => scrollTo(contentHeightRef.current) : null,
    }),
    [hasBottomOverflow, hasTopOverflow, scrollTo],
  );

  return (
    <OverflowContext.Provider value={ctx}>
      <section {...passProps} ref={ref} onScroll={handleScroll} className={cx(css({ overflow: "auto" }), className)}>
        {overflowSize >= 0 && (
          <div className={cx(shadowHolderClass, css({ top: 0 }))}>
            <div
              className={cx(scrollContainerClasses.shadow, scrollContainerClasses.shadowTop, shadowClass, shadowClassName)}
              style={top}
            />
          </div>
        )}

        <div ref={childRef} className={cx(contentClassName)}>
          {children}
        </div>

        {overflowSize >= 0 && (
          <div className={cx(shadowHolderClass, css({ bottom: 0 }))}>
            <div
              className={cx(scrollContainerClasses.shadow, scrollContainerClasses.shadowBottom, shadowClass, shadowClassName)}
              style={bottom}
            />
          </div>
        )}
      </section>
    </OverflowContext.Provider>
  );
});

ScrollContainer.displayName = "ScrollContainer";
