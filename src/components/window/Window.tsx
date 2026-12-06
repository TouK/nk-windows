import React, { forwardRef, useCallback, useMemo } from "react";
import { useWindowManager, useWindowZoom } from "../../hooks";
import { WindowWithOrder } from "../../types";
import { ContentGetter, WindowContent, WindowContentCtx } from "./WindowContent";
import { WindowContentProps } from "./WindowContentProps";
import { WindowFrame } from "./WindowFrame";
import { WindowSurfaceComponent } from "./WindowSurface";

export interface WindowProps {
  data: WindowWithOrder;
  contentGetter: ContentGetter;
  Surface?: WindowSurfaceComponent;
}

export const Window = forwardRef<HTMLDivElement, WindowProps>(({ data, contentGetter, Surface }, ref) => {
  const { isResizable, isStatic, focusParent, id, order, shouldCloseOnEsc } = data;

  const { focus: onFocus, close: onClose, frontWindow } = useWindowManager(id);
  const [zoom, onToggleZoom] = useWindowZoom(data);

  const onEscKey = useCallback(() => {
    if (shouldCloseOnEsc && frontWindow === id) {
      return onClose();
    }
  }, [frontWindow, id, onClose, shouldCloseOnEsc]);

  // provided above the frame, so a custom surface can use window hooks too
  const windowContext = useMemo<WindowContentProps>(
    () => ({ data, close: onClose, zoom: onToggleZoom, isMaximized: zoom }),
    [data, onClose, onToggleZoom, zoom],
  );

  return (
    <WindowContentCtx.Provider value={windowContext}>
      <WindowFrame
        data={data}
        Surface={Surface}
        zIndex={order}
        focusGroup={focusParent}
        onFocus={onFocus}
        maximized={zoom}
        resizable={isResizable}
        moveable={!isStatic}
        randomizePosition={data.isModal ? 0 : 100}
        onEscape={onEscKey}
        width={data.width}
        height={data.height}
        minWidth={data.minWidth}
        minHeight={data.minHeight}
        ref={ref}
        layoutData={{
          width: data.width,
          height: data.height,
          minWidth: data.minWidth,
          minHeight: data.minHeight,
          ...data.layoutData,
        }}
      >
        <WindowContent contentGetter={contentGetter} data={data} close={onClose} zoom={onToggleZoom} isMaximized={zoom} />
      </WindowFrame>
    </WindowContentCtx.Provider>
  );
});

Window.displayName = "Window";
