import { css } from "@emotion/css";
import { useTheme } from "@emotion/react";
import { useMemo } from "react";
import { rgba } from "./rgba";

export function useFrameTheme() {
  const { spacing = {} } = useTheme();
  const { baseUnit = 0 } = spacing;
  const windowMargin = useMemo(() => Math.max(8, baseUnit * 2), [baseUnit]);
  const windowTheme = useMemo(
    () =>
      css({
        margin: windowMargin, // just to show in devtools
      }),
    [windowMargin],
  );

  return { windowTheme, windowMargin };
}

export function useSurfaceTheme() {
  const { colors, spacing = {}, backgroundOpacity, backdropFilter } = useTheme();
  const { baseUnit = 0 } = spacing;
  return useMemo(
    () =>
      css({
        backdropFilter: backdropFilter,
        background: rgba(colors.primaryBackground, backgroundOpacity),
        boxShadow: `0 4px 16px 0 ${rgba(colors.borderColor, 0.5)}`,
        border: `${Math.round(baseUnit / 2)}px solid ${colors?.borderColor}`,
      }),
    [backdropFilter, backgroundOpacity, baseUnit, colors.borderColor, colors.primaryBackground],
  );
}

export function useModalMaskTheme() {
  const theme = useTheme();
  const modalMaskTheme = css({
    background: rgba(theme.colors.borderColor, 0.6),
  });
  return modalMaskTheme;
}
