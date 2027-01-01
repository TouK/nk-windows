export { WindowContentProps } from "./components/window/WindowContentProps";
export { ContentGetter } from "./components/window/WindowContent";
export { FooterButtonProps as WindowButtonProps } from "./components/window/footer/FooterButton";
export { WindowId, WindowType } from "./types";
export { useWindowManager, useOverflow, useContentScroll, useWindowContext } from "./hooks";
export { WindowManager as WindowManagerProvider, WindowManagerComponents } from "./components/WindowManager";
export { WindowSurfaceProps, WindowSurfaceOwnProps, WindowSurfaceComponent } from "./components/window/WindowSurface";
export { DefaultContent, DefaultContentProps } from "./components/window/DefaultContent";
export {
  ScrollContainer,
  ScrollContainerProps,
  scrollContainerClasses,
  SCROLL_SHADOW_STRENGTH_VAR,
} from "./components/window/content/ScrollContainer";
export * as DefaultComponents from "./components/window/defaultComponents";
export { DRAG_PREVENT_CLASS_NAME } from "./consts";
