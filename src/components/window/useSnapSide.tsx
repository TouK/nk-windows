import { useCallback } from "react";
import { useViewportSize } from "../../hooks";
import { Side } from "./types";

export function useSnapSide(getRect: () => DOMRect) {
  const viewport = useViewportSize();
  return useCallback(
    (threshold = 15): Side => {
      const { top, left, right, bottom } = getRect();

      let side = Side.none;
      if (top <= threshold) {
        side |= Side.top;
      }
      if (Math.round(viewport?.height - bottom) <= threshold) {
        side |= Side.bottom;
      }
      if (left <= threshold) {
        side |= Side.left;
      }
      if (Math.round(viewport?.width - right) <= threshold) {
        side |= Side.right;
      }
      return side;
    },
    [getRect, viewport?.height, viewport?.width],
  );
}
