import { css, cx } from "@emotion/css";
import { isEqual } from "lodash";
import { mapValues } from "lodash/fp";
import React, { forwardRef, PropsWithChildren, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import FocusLock from "react-focus-lock";
import { HandleClasses, Position, Rnd, RndDragCallback, RndResizeCallback } from "react-rnd";
import { CSSTransition } from "react-transition-group";
import { useDebounce, useMutationObserver, usePreviousDifferent, usePreviousImmediate } from "rooks";
import { DRAG_HANDLE_CLASS_NAME, DRAG_PREVENT_CLASS_NAME, RESIZE_HANDLE_CLASS_NAME } from "../../consts";
import { useViewportSize } from "../../hooks";
import { useScrollFix } from "../../hooks/useScrollFix";
import { useFrameTheme } from "../../themeHooks";
import { LayoutData, WindowWithOrder } from "../../types";
import { random } from "../../utils";
import { defaultFadeAnimation } from "../getFadeInAnimation";
import { SnapMask } from "./SnapMask";
import { Coords, Side, Size } from "./types";
import { Box, useSnapAreas } from "./useSnapAreas";
import { useSnapSide } from "./useSnapSide";
import { WindowSurface, WindowSurfaceComponent } from "./WindowSurface";

interface WindowFrameProps {
  data: WindowWithOrder;
  Surface?: WindowSurfaceComponent;
  focusGroup?: string;
  zIndex?: number;
  randomizePosition?: number;
  onFocus?: () => void;
  moveable?: boolean;
  resizable?: boolean;
  maximized?: boolean;
  onEscape?: () => void;
  onEdgeSnap?: (e: { name: string; code: Side }) => void;
  /**
   * @deprecated use layoutData
   */
  width?: number;
  /**
   * @deprecated use layoutData
   */
  height?: number;
  /**
   * @deprecated use layoutData
   */
  minWidth?: number;
  /**
   * @deprecated use layoutData
   */
  minHeight?: number;
  layoutData?: LayoutData;
}

const zoomAnimation = {
  enter: css({ transition: "all 150ms" }),
  exit: css({ transition: "all 150ms" }),
};

function calcCoord(start: number, end: number, size: number, viewportSize: number, padding: number) {
  return Math.max(padding, end >= viewportSize - padding / 2 ? viewportSize - size - padding : start);
}

const roundCoords = mapValues<Coords, number>(Math.round);

const resizeDirections = ["top", "right", "bottom", "left", "topRight", "bottomRight", "bottomLeft", "topLeft"] as const;
type ResizeDirection = (typeof resizeDirections)[number];

const getResizeHandleClass = (direction: ResizeDirection) => `${RESIZE_HANDLE_CLASS_NAME}-${direction}`;

const resizeHandleClasses = resizeDirections.reduce<HandleClasses>(
  (classes, direction) => ({ ...classes, [direction]: cx(RESIZE_HANDLE_CLASS_NAME, getResizeHandleClass(direction)) }),
  {},
);

// resizing covers the page with an overlay on mousedown, so the browser never fires dblclick on a resize handle
const DOUBLE_CLICK_TIME = 500;

function expandBox(box: Box, direction: ResizeDirection, viewport: Size, margin: number): Box {
  const right = box.x + box.width;
  const bottom = box.y + box.height;
  const x = Math.round(/left/i.test(direction) ? margin : box.x);
  const y = Math.round(/top/i.test(direction) ? margin : box.y);
  return {
    x,
    y,
    width: Math.round((/right/i.test(direction) ? viewport.width - margin : right) - x),
    height: Math.round((/bottom/i.test(direction) ? viewport.height - margin : bottom) - y),
  };
}

function useContentVisibility(ref: React.MutableRefObject<HTMLElement>, onContentChange?: (children: Element) => void) {
  const [firstChild, setFirstChild] = useState<Element>();
  if (firstChild !== ref.current?.children[0]) {
    setFirstChild(ref.current?.children[0]);
  }

  // support lazy loaded content with different size fallback
  useMutationObserver(ref, () => setFirstChild(ref.current?.children[0]));

  useLayoutEffect(() => firstChild && onContentChange?.(firstChild), [onContentChange, firstChild]);

  return !!firstChild;
}

const focusWrapperClass = css({
  boxSizing: "border-box",
  overflow: "auto",
  width: "100%",
  height: "100%",
  display: "flex",
  outline: "none",
});

const surfaceClass = css({
  boxSizing: "border-box",
  flex: 1,
  display: "flex",
  minWidth: 0,
  minHeight: 0,
});

const windowClass = css({
  boxSizing: "border-box",
  overflow: "visible",
});

// a permanent compositing layer breaks the content in Chrome on macOS (backdrop-filter inside an SVG foreignObject flickers),
// so the frame gets its own layer only while it moves
function setMoving(node: HTMLElement | null, moving: boolean) {
  if (node) {
    node.style.willChange = moving ? "transform" : "";
  }
}

export const WindowFrame = forwardRef<HTMLDivElement, PropsWithChildren<WindowFrameProps>>((props, windowRef) => {
  const {
    data,
    Surface = WindowSurface,
    focusGroup,
    zIndex,
    randomizePosition,
    onFocus,
    onEscape,
    onEdgeSnap: onSnapCallback,
    maximized = false,
    resizable = false,
    moveable = false,
    layoutData = {},
  } = props;
  const { minWidth = props.minWidth ?? 400, minHeight = props.minHeight ?? 140 } = layoutData;
  const ref = useRef<HTMLDivElement>();
  const rndNodeRef = useRef<HTMLElement>(null);
  // the box of the whole window, the surface (with its border) is drawn between it and the content wrapper
  const getFrameRect = useCallback(() => (rndNodeRef.current || ref.current).getBoundingClientRect(), []);
  const rndRef = useCallback((instance: InstanceType<typeof Rnd>) => {
    rndNodeRef.current = instance?.resizableElement?.current || null;
  }, []);
  const viewport = useViewportSize();
  const [position, setPosition] = useState<Coords>();
  const [size, setSize] = useState<Size>(() => {
    const { right, bottom, left, top, width, height } = layoutData;
    return {
      height: top >= 0 && bottom >= 0 ? viewport.height - top - bottom : height ?? props.height,
      width: left >= 0 && right >= 0 ? viewport.width - left - right : width ?? props.width,
    };
  });

  const { windowTheme, windowMargin } = useFrameTheme();
  const dragging = useRef(false);

  const [touched, _setTouched] = useState(false);
  const touch = useCallback(() => _setTouched(true), []);

  // drawn once, untouched windows are centered again on rerenders and opening another window would move them
  const [randomOffset] = useState<Coords>(() => ({ x: random(randomizePosition), y: random(randomizePosition) }));

  const forceCenterWindow = useCallback(
    (initialPosition: Coords) => {
      if (ref.current) {
        const { height, width } = getFrameRect();
        const center = {
          x: Math.max(0, (viewport.width - width) / 2 + randomOffset.x),
          y: Math.max(0, (viewport.height * 0.75 - height) / 2 + randomOffset.y),
        };

        setPosition(
          roundCoords({
            x: initialPosition.x ?? center.x,
            y: initialPosition.y ?? center.y,
          }),
        );
      }
    },
    [getFrameRect, randomOffset, viewport.height, viewport.width],
  );

  const centerWindow = useCallback(() => {
    const { height, width } = getFrameRect();
    const { right, bottom, left, top } = layoutData;
    forceCenterWindow({
      x: !(left >= 0) && right >= 0 ? viewport.width - right - width : left,
      y: !(top >= 0) && bottom >= 0 ? viewport.height - bottom - height : top,
    });
  }, [forceCenterWindow, getFrameRect, layoutData, viewport.height, viewport.width]);

  // the frame still has its maximized size in the first render after restore
  const wasMaximizedLastRender = usePreviousImmediate(maximized);
  const justRestored = wasMaximizedLastRender && !maximized;

  const onContentChanged = useCallback(() => {
    // centering a maximized frame would move the restored window to the corner
    if (!touched && !maximized && !justRestored) {
      centerWindow();
    }
  }, [centerWindow, justRestored, maximized, touched]);

  // a window opened maximized has no position to restore to
  useLayoutEffect(() => {
    if (!justRestored || position || touched) {
      return;
    }
    requestAnimationFrame(() => {
      const node = rndNodeRef.current;
      if (!node) {
        return;
      }
      // measure the restored size instead of a frame of the zoom transition, centering after the transition would make the window jump
      node.style.transition = "none";
      centerWindow();
      node.style.transition = "";
    });
  }, [centerWindow, justRestored, position, touched]);

  const contentAvailable = useContentVisibility(ref, onContentChanged);

  const wasMaximized = usePreviousDifferent(maximized);

  // setup position correction for screen edges
  const calcEdgePosition = useCallback(
    (viewport, box: Box = getFrameRect()) => {
      const width = size?.width || box?.width || 0;
      const height = size?.height || box?.height || 0;
      return roundCoords({
        x: calcCoord(box.x, box.x + box.width, width, viewport.width, windowMargin),
        y: calcCoord(box.y, box.y + box.height, height, viewport.height, windowMargin),
      });
    },
    [getFrameRect, size, windowMargin],
  );

  // it fixes an issue with  Maximum update depth exceeded  error
  const debounceSetPosition = useDebounce(setPosition, 0, { leading: true });

  useLayoutEffect(() => {
    if (contentAvailable && position && !(maximized || wasMaximized)) {
      const newValue = calcEdgePosition(viewport);
      debounceSetPosition((current) => (isEqual(newValue, current) ? current : newValue));
    }
  }, [contentAvailable, wasMaximized, calcEdgePosition, maximized, position, viewport, debounceSetPosition]);

  const savePosition = useCallback((position: Position) => !maximized && setPosition(roundCoords(position)), [maximized]);

  const [side, setSide] = useState<Side>(Side.none);
  const getSnapSide = useSnapSide(getFrameRect);

  const setFrameBox = useCallback((box: Box) => {
    const { y, height, width, x } = box;
    setSize({ width, height });
    setPosition({ x, y });
  }, []);

  const [snapPreviewBox, onSideSnap] = useSnapAreas(windowMargin, setFrameBox);

  useEffect(() => {
    onSideSnap?.(side, !dragging.current);
  }, [onSideSnap, side]);

  const timeout = useRef<NodeJS.Timeout>();
  const onDrag = useCallback(() => {
    dragging.current = true;

    clearTimeout(timeout.current);

    if (!resizable) {
      return;
    }

    const side = getSnapSide(1);

    if (side) {
      timeout.current = setTimeout(() => {
        if (dragging.current && !maximized) {
          setSide(side);
        }
      }, 100);
    } else {
      setSide(side);
    }
  }, [getSnapSide, maximized, resizable]);

  const onDragStart = useCallback<RndDragCallback>(
    (e) => {
      touch();
      setMoving(rndNodeRef.current, true);
      if (e.type !== "mousedown") {
        return;
      }
      // react-draggable only makes the selection transparent while dragging, browsers with highlight inheritance show it anyway,
      // so a drag must not start one (text and elements under the window got selected)
      e.preventDefault();
      // that also stops the browser from moving focus to the window (which brings it to front), do it the same way
      ref.current?.focus({ preventScroll: true });
    },
    [touch],
  );

  const onDragStop = useCallback(
    (e, { x, y }) => {
      setMoving(rndNodeRef.current, false);
      if (!dragging.current) {
        return;
      }

      dragging.current = false;
      savePosition({ x, y });
      onSideSnap?.(side, true);
      onSnapCallback?.({ name: Side[side], code: side });
      setSide(Side.none);
    },
    [onSideSnap, onSnapCallback, savePosition, side],
  );

  // size before maximize, with undefined dimensions for windows that fit their content
  const sizeBeforeMaximize = useRef<Size>();

  const onEnter = useCallback(() => {
    sizeBeforeMaximize.current = size;
    const { height, width } = getFrameRect();
    setSize({ width, height });
  }, [getFrameRect, size]);

  const onExit = useCallback(() => {
    // keep the position from before maximize
    if (position) {
      touch();
    }
  }, [position, touch]);

  const onExited = useCallback(() => {
    setSize(sizeBeforeMaximize.current || null);
  }, []);

  const onResizeStart = useCallback(() => {
    touch();
    setMoving(rndNodeRef.current, true);
    const { width, height } = getFrameRect();
    setSize({ width, height });
  }, [getFrameRect, touch]);

  const lastResizeClick = useRef<{ direction: ResizeDirection; time: number }>();

  const onResizeStop = useCallback<RndResizeCallback>(
    (e, direction, el, delta, position) => {
      setMoving(el, false);
      const { width, height } = el.getBoundingClientRect();
      const box = { ...position, width, height };

      if (delta.width || delta.height) {
        lastResizeClick.current = undefined;
        setFrameBox(box);
        return;
      }

      const lastClick = lastResizeClick.current;
      const time = Date.now();
      if (lastClick?.direction === direction && time - lastClick.time < DOUBLE_CLICK_TIME) {
        lastResizeClick.current = undefined;
        setFrameBox(expandBox(box, direction, viewport, windowMargin));
        return;
      }

      lastResizeClick.current = { direction, time };
      setFrameBox(box);
    },
    [setFrameBox, viewport, windowMargin],
  );

  const [focused, setFocused] = useState(false);
  const focus = useCallback(() => {
    onFocus();
    setFocused(true);
  }, [onFocus]);
  const blur = useCallback(() => {
    setFocused(false);
  }, []);

  const maxSize = useMemo(
    () => ({
      width: `calc(100% - ${position?.x <= windowMargin ? windowMargin * 2 : position?.x || 0}px)`,
      // position limits per resize direction come from Rnd bounds, a position-based value would stop resizing to the top
      height: viewport.height - windowMargin * 2,
    }),
    [windowMargin, position?.x, viewport.height],
  );

  const normalizeMinSize = useCallback(
    (size: number, viewportSize: number) => {
      if (!contentAvailable) {
        return 0;
      }
      if (maximized) {
        return viewportSize;
      }
      const maxSize = viewportSize - windowMargin * 2;
      if (size >= maxSize) {
        return maxSize;
      }
      return size;
    },
    [contentAvailable, maximized, windowMargin],
  );

  const currentMinWidth = useMemo(() => normalizeMinSize(minWidth, viewport.width), [normalizeMinSize, viewport.width, minWidth]);

  const currentMinHeight = useMemo(() => normalizeMinSize(minHeight, viewport.height), [normalizeMinSize, viewport.height, minHeight]);

  useScrollFix(ref.current);

  return (
    // the fade-in opacity makes this wrapper a stacking context, without its own zIndex a new window would show up below the others
    <div ref={windowRef} style={{ position: "relative", zIndex }}>
      {/*fallback animation for lazy loaded content*/}
      <CSSTransition nodeRef={ref} in={contentAvailable} timeout={250} classNames={defaultFadeAnimation}>
        <CSSTransition
          nodeRef={rndNodeRef}
          in={maximized}
          timeout={250}
          classNames={zoomAnimation}
          onEnter={onEnter}
          onExit={onExit}
          onExited={onExited}
        >
          <Rnd
            ref={rndRef}
            disableDragging={maximized || !moveable}
            enableResizing={resizable && !maximized}
            className={cx(windowClass, windowTheme)}
            style={{ display: "flex", zIndex }} // override default inline-block
            bounds="#windowsViewport"
            size={size}
            position={maximized ? { x: 0, y: 0 } : position}
            minWidth={currentMinWidth}
            minHeight={currentMinHeight}
            maxHeight={maxSize.height}
            maxWidth={maxSize.width}
            onResizeStop={onResizeStop}
            resizeHandleClasses={resizeHandleClasses}
            onDrag={onDrag}
            onMouseDown={touch}
            onDragStart={onDragStart}
            onResizeStart={onResizeStart}
            onDragStop={onDragStop}
            dragHandleClassName={DRAG_HANDLE_CLASS_NAME}
            cancel={`a[href], textarea, input, select, button, ${DRAG_PREVENT_CLASS_NAME}`}
            data-testid="window-frame"
          >
            {/* trap keyboard focus within group (windows opened since last modal) */}
            <FocusLock
              className={css({
                flex: 1,
                display: "flex",
                maxHeight: size?.height != null ? undefined : viewport.height - Math.max(windowMargin, position?.y || 0) - windowMargin,
              })}
              group={focusGroup}
              disabled={!focusGroup}
              returnFocus
              autoFocus
            >
              <Surface data={data} focused={focused} maximized={maximized} className={surfaceClass}>
                <div
                  ref={ref}
                  onFocus={focus}
                  onBlur={blur}
                  onKeyDown={(event) => {
                    event.key === "Escape" && onEscape?.();
                    touch();
                  }}
                  tabIndex={-1}
                  className={focusWrapperClass}
                  data-testid="window"
                >
                  {props.children}
                </div>
              </Surface>
            </FocusLock>
          </Rnd>
        </CSSTransition>
      </CSSTransition>
      <SnapMask previewBox={snapPreviewBox} />
    </div>
  );
});

WindowFrame.displayName = "WindowFrame";
