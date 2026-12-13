import { ThemeProvider } from "@emotion/react";
import { defaultsDeep } from "lodash";
import React, { DetailedHTMLProps, HTMLAttributes } from "react";
import { AppTheme } from "../AppTheme";
import { WindowManagerContextProvider } from "../context";
import { ContentGetter } from "./window/WindowContent";
import { WindowSurfaceComponent } from "./window/WindowSurface";
import { WindowsContainer } from "./WindowsContainer";

const defaultTheme = {
  backgroundOpacity: 0.9,
  backdropFilter: "blur(16px)",
  colors: {
    focusColor: "#0082c2",
    primaryBackground: "#FFFFFF",
    secondaryBackground: "#CCCCCC",
    borderColor: "#000000",
    mutedColor: "#999999",
  },
  spacing: {
    baseUnit: 5,
  },
  zIndex: 1500,
};

export interface WindowManagerComponents<K extends number | string = any> {
  /**
   * draws the window around its content (background, border, shadow), gets window data to vary the look per window.
   * Keep it a stable component (not created during render), a new component type remounts the window content.
   */
  Surface: WindowSurfaceComponent<K>;
}

interface WindowManagerProps<K extends number | string = any> extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  theme?: AppTheme;
  contentGetter: ContentGetter<K>;
  components?: Partial<WindowManagerComponents<K>>;
}

export function WindowManager<K extends number | string = any>({
  theme = {},
  contentGetter,
  components = {},
  children,
  ...props
}: WindowManagerProps<K>) {
  return (
    <WindowManagerContextProvider>
      <div {...props}>
        {children}
        <ThemeProvider theme={(outerTheme = {}) => defaultsDeep(theme, outerTheme, defaultTheme)}>
          <WindowsContainer contentGetter={contentGetter} Surface={components.Surface} />
        </ThemeProvider>
      </div>
    </WindowManagerContextProvider>
  );
}
