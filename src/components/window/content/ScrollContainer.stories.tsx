import { css } from "@emotion/css";
import styled from "@emotion/styled";
import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { useContentScroll } from "./OverflowContext";
import { ScrollContainer, scrollContainerClasses, SCROLL_SHADOW_STRENGTH_VAR } from "./ScrollContainer";

const meta = {
  title: "ScrollContainer",
  component: ScrollContainer,
} satisfies Meta<typeof ScrollContainer>;

export default meta;

type Story = StoryObj<typeof meta>;

const lines = Array.from({ length: 30 }, (_, i) => `line ${i + 1}`);

function ScrollButtons() {
  const { hasTopOverflow, hasBottomOverflow, scrollTo, scrollToBottom, scrollToTop } = useContentScroll();
  return (
    <div style={{ position: "sticky", top: 0, display: "flex", gap: 8, padding: 8, background: "white" }}>
      <button disabled={!hasTopOverflow()} onClick={scrollToTop}>
        scroll to top
      </button>
      <button onClick={() => scrollTo(200)}>scroll to 200</button>
      <button disabled={!hasBottomOverflow()} onClick={scrollToBottom}>
        scroll to bottom
      </button>
    </div>
  );
}

export const Default: Story = {
  args: {
    style: { maxHeight: 200, width: 320, border: "1px solid #999" },
    children: (
      <>
        <ScrollButtons />
        {lines.map((line) => (
          <div key={line} style={{ padding: 8 }}>
            {line}
          </div>
        ))}
      </>
    ),
  },
};

const GradientShadows = styled(ScrollContainer)({
  [`.${scrollContainerClasses.shadow}`]: {
    boxShadow: "none",
    height: 32,
    pointerEvents: "none",
    opacity: `var(${SCROLL_SHADOW_STRENGTH_VAR})`,
  },
  [`.${scrollContainerClasses.shadowTop}`]: {
    top: 0,
    background: "linear-gradient(to bottom, rgba(0, 90, 200, .6), transparent)",
  },
  [`.${scrollContainerClasses.shadowBottom}`]: {
    bottom: 0,
    background: "linear-gradient(to top, rgba(0, 90, 200, .6), transparent)",
  },
});

/** shadows replaced by the styles of `styled(ScrollContainer)`, the same selectors work in `sx` */
export const StyledShadows: Story = {
  ...Default,
  render: (args) => <GradientShadows {...args} />,
};

/** shadows replaced by a class passed in `shadowClassName` */
export const ShadowClassName: Story = {
  ...Default,
  args: {
    ...Default.args,
    shadowClassName: css({ boxShadow: `0 0 6px calc(var(${SCROLL_SHADOW_STRENGTH_VAR}) * 3px) rgba(200, 0, 0, .8)` }),
  },
};
