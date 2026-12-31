import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { useContentScroll } from "./OverflowContext";
import { ScrollContainer } from "./ScrollContainer";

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
