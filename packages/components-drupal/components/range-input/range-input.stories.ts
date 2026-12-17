import { anglesLeft, anglesRight } from "@cityofportland/icons";
import type { RangeInputProps } from "@cityofportland/types/input";
import type { Meta, StoryObj } from "@storybook/html-vite";
import "../control/control.component.yml";
import "../input/input.component.yml";
import ControlAddon from "../control/control-addon/control-addon.component.yml";
import Icon from "../icon/icon.component.yml";
import RangeInput from "./range-input.component.yml";

type RangeStoryArgs = Omit<RangeInputProps, "type" | "list">;

const meta: Meta<RangeStoryArgs> = {
  title: "Components/Forms/Range",
  parameters: {
    docs: {
      description: {
        component:
          "A native range input. Use arrow keys, Home, End, or Page Up and Page Down to change the value, or click or drag the slider. Key behavior depends on the browser. The label is an example, not part of the component.",
      },
    },
  },
  argTypes: {
    id: { control: "text", description: "The input id" },
    name: { control: "text", description: "The submitted input name" },
    min: { control: "number", description: "The minimum allowed value" },
    max: { control: "number", description: "The maximum allowed value" },
    step: {
      control: "number",
      description:
        'The numeric stepping interval; the component also accepts "any"',
    },
    value: { control: "number" },
    state: {
      control: "select",
      options: ["error", "disabled"],
      description: "An explicit visual error or disabled state",
    },
    disabled: { control: "boolean" },
  },
  args: {
    id: "range",
    name: "volume",
    min: 0,
    max: 100,
    step: 5,
    value: 25,
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<RangeStoryArgs>;

export const Basic: Story = {
  args: { id: "range-basic" },
  render: ({ id = "range", ...args }) => `
      <div class="grid grid-cols-1 gap-xs">
        <label for="${id}">Volume</label>
        ${RangeInput.component({
          ...args,
          id,
        })}
      </div>
    `,
};

export const Addons: StoryObj<
  RangeStoryArgs & { prefix: boolean; suffix: boolean }
> = {
  parameters: { controls: { exclude: ["id", "name"] } },
  argTypes: {
    prefix: {
      control: "boolean",
      description: "Whether to show the prefix addon",
    },
    suffix: {
      control: "boolean",
      description: "Whether to show the suffix addon",
    },
  },
  args: { prefix: true, suffix: true },
  render: ({ prefix, suffix, ...args }) => `
    <div class="grid grid-cols-1 gap-xl">
      <div>
        <label class="mb-xs block" for="range-text">
          Range input with announced addons
        </label>
        ${RangeInput.component({
          ...args,
          id: "range-text",
          name: "range-text",
          addons: `
            ${
              prefix
                ? ControlAddon.component({
                    id: "range-text",
                    content: "Quiet",
                    orientation: "start",
                    decorative: false,
                    describeControl: true,
                  })
                : ""
            }
            ${
              suffix
                ? ControlAddon.component({
                    id: "range-text",
                    content: "Loud",
                    orientation: "end",
                    decorative: false,
                    describeControl: true,
                  })
                : ""
            }
          `,
        })}
      </div>
      <div>
        <label class="mb-xs block" for="range-icon">
          Range input with unannounced addons
        </label>
        ${RangeInput.component({
          ...args,
          id: "range-icon",
          name: "range-icon",
          addons: `
            ${
              prefix
                ? ControlAddon.component({
                    id: "range-icon",
                    content: Icon.component({
                      icon: anglesLeft.name,
                      size: "sm",
                    }),
                    orientation: "start",
                    decorative: true,
                    describeControl: false,
                  })
                : ""
            }
            ${
              suffix
                ? ControlAddon.component({
                    id: "range-icon",
                    content: Icon.component({
                      icon: anglesRight.name,
                      size: "sm",
                    }),
                    orientation: "end",
                    decorative: true,
                    describeControl: false,
                  })
                : ""
            }
          `,
        })}
      </div>
    </div>
  `,
};
