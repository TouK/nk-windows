import React, { PropsWithChildren } from "react";
import { MoveFocusInside } from "react-focus-lock";
import { ScrollContainer } from "./ScrollContainer";

export type WithOverflowProps = PropsWithChildren<{
  className?: string;
}>;

export function WithOverflow(props: WithOverflowProps) {
  const { children, className } = props;

  return (
    <ScrollContainer contentClassName={className}>
      <MoveFocusInside>{children}</MoveFocusInside>
    </ScrollContainer>
  );
}
