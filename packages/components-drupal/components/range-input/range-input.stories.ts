import { anglesLeft, anglesRight } from "@cityofportland/icons";
import type { RangeInputProps } from "@cityofportland/types/input";
import type { Meta, StoryObj } from "@storybook/html-vite";
import { DrupalAttribute } from "drupal-attribute";

import "../control/control.component.yml";
import "../input/input.component.yml";
import ControlAddon from "../control/control-addon/control-addon.component.yml";
import Icon from "../icon/icon.component.yml";
import RangeInput from "./range-input.component.yml";

type RangeStoryArgs = Omit<RangeInputProps, "type">;

const renderRange = (
  { id = "range", list, ...args }: RangeStoryArgs,
  addons = ""
) => {
  const listAttributes = new DrupalAttribute().setAttribute("id", list);

  return `
    <div class="grid grid-cols-1 gap-xs">
      <label for="${id}">Volume</label>
      ${RangeInput.component({
        ...args,
        id,
        list,
        addons,
      })}
      ${
        list
          ? `<datalist ${listAttributes}>
        <option value="0"></option>
        <option value="25"></option>
        <option value="50"></option>
        <option value="75"></option>
        <option value="100"></option>
      </datalist>`
          : ""
      }
    </div>
  `;
};

const meta: Meta<RangeStoryArgs> = {
  title: "Components/Forms/Range",
  parameters: {
    docs: {
      description: {
        component:
          "A native range input. Use arrow keys, Home, End, or Page Up and Page Down to change the value, or click or drag the slider. Tick-mark rendering and key behavior depend on the browser. The label is an example, not part of the component.",
      },
    },
  },
  argTypes: {
    id: { control: "text", description: "The input id" },
    name: { control: "text", description: "The submitted input name" },
    list: {
      control: "text",
      description: "The id of the example datalist; clear to omit tick marks",
    },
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
    list: "range-ticks",
    value: 25,
    disabled: false,
  },
  render: (args) => renderRange(args),
};

export default meta;
type Story = StoryObj<RangeStoryArgs>;

export const Basic: Story = {
  args: { id: "range-basic" },
};

export const Addons: StoryObj<
  Omit<RangeStoryArgs, "list"> & { prefix: boolean; suffix: boolean }
> = {
  parameters: { controls: { exclude: ["id", "name", "list"] } },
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
  render: ({ prefix, suffix, list: _list, ...args }) => {
    const renderAddons = (id: string, decorative: boolean) =>
      [
        prefix &&
          ControlAddon.component({
            id,
            orientation: "start",
            content: decorative
              ? Icon.component({ icon: anglesLeft.name, size: "sm" })
              : "Quiet",
            decorative,
            describeControl: !decorative,
          }),
        suffix &&
          ControlAddon.component({
            id,
            orientation: "end",
            content: decorative
              ? Icon.component({ icon: anglesRight.name, size: "sm" })
              : "Loud",
            decorative,
            describeControl: !decorative,
          }),
      ]
        .filter(Boolean)
        .join("");

    return `
      <div class="grid grid-cols-1 gap-xl">
        <div>
          <div class="font-semibold text-heading-lg">With text addons that are announced</div>
          ${renderRange(
            {
              ...args,
              id: "range-text",
              name: "range-text",
            },
            renderAddons("range-text", false)
          )}
        </div>
        <div>
          <div class="font-semibold text-heading-lg">With icon addons that are not announced</div>
          ${renderRange(
            {
              ...args,
              id: "range-icon",
              name: "range-icon",
            },
            renderAddons("range-icon", true)
          )}
        </div>
      </div>
    `;
  },
};
