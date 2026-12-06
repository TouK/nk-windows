import { cx } from "@emotion/css";
import React, { ComponentType, PropsWithChildren } from "react";
import { useSurfaceTheme } from "../../themeHooks";
import { WindowWithOrder } from "../../types";

export type WindowSurfaceProps<K extends number | string = any> = PropsWithChildren<{
  data: WindowWithOrder<K>;
  focused: boolean;
  maximized: boolean;
  /**
   * layout of the surface inside the frame, has to be applied to the root element
   */
  className: string;
}>;

export type WindowSurfaceComponent<K extends number | string = any> = ComponentType<WindowSurfaceProps<K>>;

export function WindowSurface({ className, children }: WindowSurfaceProps) {
  const surfaceTheme = useSurfaceTheme();
  return <div className={cx(className, surfaceTheme)}>{children}</div>;
}
