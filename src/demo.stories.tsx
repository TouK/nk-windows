import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import Demo from "./demo";
import { GlassSurface } from "./demo/GlassSurface";

const meta = {
  title: "Demo",
  component: Demo,
} satisfies Meta<typeof Demo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Defult: Story = {};

const glassComponents = { Surface: GlassSurface };

export const CustomSurface: Story = {
  args: { components: glassComponents },
  decorators: [
    (Story) => (
      <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #6a85b6, #bac8e0 40%, #f6d365)" }}>
        <Story />
      </div>
    ),
  ],
};
