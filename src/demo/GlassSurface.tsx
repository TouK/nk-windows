import styled from "@emotion/styled";
import React from "react";
import { DefaultComponents, useWindowContext, WindowSurfaceProps } from "../index";
import { DemoWindowKind } from "./DemoWindowKind";

const Glass = styled(DefaultComponents.Surface)<{ danger: boolean }>(({ maximized, focused, danger }) => ({
  borderRadius: maximized ? 0 : 24,
  overflow: "hidden",
  border: "1px solid rgba(255, 255, 255, 0.6)",
  background: danger ? "rgba(255, 120, 120, 0.35)" : "rgba(255, 255, 255, 0.35)",
  backdropFilter: "blur(12px) saturate(1.6)",
  boxShadow: focused ? "0 0 0 3px rgba(0, 130, 194, 0.8), 0 12px 40px rgba(0, 0, 0, 0.35)" : "0 12px 40px rgba(0, 0, 0, 0.25)",
  transition: "box-shadow 150ms, border-radius 150ms",
}));

// example of a custom surface: extends the default one with styled and reads the window with a hook
export function GlassSurface(props: WindowSurfaceProps<DemoWindowKind>) {
  const { data } = useWindowContext<DemoWindowKind>();
  return <Glass {...props} danger={data.kind === DemoWindowKind.danger} />;
}
