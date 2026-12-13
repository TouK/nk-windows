import isPropValid from "@emotion/is-prop-valid";
import styled from "@emotion/styled";
import { ComponentType, PropsWithChildren } from "react";
import { rgba } from "../../rgba";
import { WindowWithOrder } from "../../types";

export interface WindowSurfaceOwnProps<K extends number | string = any> {
  data: WindowWithOrder<K>;
  focused: boolean;
  maximized: boolean;
}

export type WindowSurfaceProps<K extends number | string = any> = PropsWithChildren<
  WindowSurfaceOwnProps<K> & {
    /**
     * layout of the surface inside the frame, has to be applied to the root element
     */
    className?: string;
  }
>;

export type WindowSurfaceComponent<K extends number | string = any> = ComponentType<WindowSurfaceProps<K>>;

const ownProps: PropertyKey[] = ["data", "focused", "maximized"] satisfies (keyof WindowSurfaceOwnProps)[];

/**
 * Default window surface, a styled div: extend it with `styled(DefaultComponents.Surface)`,
 * other div props (ref, style, handlers) go to the element.
 */
export const WindowSurface = styled("div", {
  shouldForwardProp: (prop) => isPropValid(prop) && !ownProps.includes(prop),
})<WindowSurfaceOwnProps>(({ theme: { colors, spacing = {}, backgroundOpacity, backdropFilter } }) => {
  const { baseUnit = 0 } = spacing;
  return {
    backdropFilter: backdropFilter,
    background: rgba(colors.primaryBackground, backgroundOpacity),
    boxShadow: `0 4px 16px 0 ${rgba(colors.borderColor, 0.5)}`,
    border: `${Math.round(baseUnit / 2)}px solid ${colors?.borderColor}`,
  };
});

WindowSurface.displayName = "WindowSurface";
