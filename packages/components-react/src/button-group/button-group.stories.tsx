import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";

import { Button } from "../button";
import { ButtonGroup, type ReactButtonGroupProps } from "./button-group";

type StoryProps = ReactButtonGroupProps & {
  rounded?: boolean;
};

const meta = {
  title: "Components/Button Group",
  component: ButtonGroup,
  parameters: {
    controls: {
      include: ["segmented", "label", "rounded"],
      sort: "none",
    },
  },
  argTypes: {
    segmented: {
      control: "boolean",
      description: "Whether the actions appear connected without gaps",
    },
    label: {
      control: "text",
      description: "Accessible name describing the group of actions",
    },
    rounded: {
      control: "boolean",
      description: "Whether to round the buttons",
    },
  },
  args: {
    segmented: false,
    label: "Publishing actions",
    rounded: false,
  },
  render: ({ rounded, ...args }) => (
    <ButtonGroup {...args}>
      {["Save draft", "Preview", "Publish"].map((content) => (
        <Button
          key={content}
          type="button"
          color="primary"
          variant="moderate"
          size="md"
          className={rounded ? "rounded-lg" : undefined}
        >
          {content}
        </Button>
      ))}
    </ButtonGroup>
  ),
} satisfies Meta<StoryProps>;

export default meta;
type Story = StoryObj<StoryProps>;

export const Basic: Story = {};

export const NarrowContainer: Story = {
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div className="flex min-h-screen items-center justify-center p-lg">
        <div className="@container w-full border p-xs sm:w-1/4">
          <Story />
        </div>
      </div>
    ),
  ],
};
