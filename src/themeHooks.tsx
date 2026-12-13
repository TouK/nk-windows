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

export function useModalMaskTheme() {
  const theme = useTheme();
  const modalMaskTheme = css({
    background: rgba(theme.colors.borderColor, 0.6),
  });
  return modalMaskTheme;
}
