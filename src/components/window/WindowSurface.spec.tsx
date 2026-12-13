import "@testing-library/jest-dom";
import styled from "@emotion/styled";
import { act, fireEvent, render, screen } from "@testing-library/react";
import React, { useEffect } from "react";
import { DefaultComponents, useWindowContext, useWindowManager, WindowManagerProvider, WindowSurfaceProps } from "../../index";

const Opener = () => {
  const { open } = useWindowManager();
  useEffect(() => {
    open({ id: "glass", title: "Glass", kind: "prompt" });
  }, [open]);
  return null;
};

const Content = () => <div>window content</div>;

test("extends the default surface with styled, ref, props and window hooks", async () => {
  const ref = React.createRef<HTMLDivElement>();
  const onClick = jest.fn();

  const StyledSurface = styled(DefaultComponents.Surface)(({ maximized }) => ({
    borderRadius: maximized ? 0 : 24,
  }));

  const Surface = (props: WindowSurfaceProps) => {
    const { data, isMaximized } = useWindowContext();
    return (
      <StyledSurface
        {...props}
        ref={ref}
        data-testid="surface"
        data-kind={data.kind}
        data-maximized={String(isMaximized)}
        style={{ outline: "1px solid red" }}
        onClick={onClick}
      />
    );
  };

  await act(async () => {
    render(
      <WindowManagerProvider contentGetter={Content} components={{ Surface }}>
        <Opener />
      </WindowManagerProvider>,
    );
  });

  const surface = await screen.findByTestId("surface");
  expect(surface).toBe(ref.current);
  expect(surface).toContainElement(screen.getByText("window content"));
  expect(surface).toHaveAttribute("data-kind", "prompt");
  expect(surface).toHaveAttribute("data-maximized", "false");
  expect(surface).toHaveStyle({ borderRadius: "24px", outline: "1px solid red" });
  // window data and state are props of the surface, they should not land in the DOM
  expect(surface).not.toHaveAttribute("data");
  expect(surface).not.toHaveAttribute("focused");
  expect(surface).not.toHaveAttribute("maximized");

  fireEvent.click(surface);
  expect(onClick).toHaveBeenCalled();
});
