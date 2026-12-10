import { INPUT_STATES, type CheckboxProps } from "@cityofportland/types/input";
import type { Meta, StoryObj } from "@storybook/html-vite";

import "../control/control.component.yml";
import "../input/input.component.yml";

import Checkbox from "./checkbox.component.yml";

type CheckboxStoryArgs = CheckboxProps;

export default {
  title: "Components/Forms/Checkbox",
  render: (args) => Checkbox.component({ ...args }),
  argTypes: {
    state: {
      control: "select",
      options: INPUT_STATES,
      description: "The visual state of the checkbox",
      if: { arg: "disabled", truthy: false },
    },
    name: {
      control: "text",
      description: "The checkbox name submitted with a form",
    },
    id: {
      control: "text",
      description: "The checkbox id",
    },
    value: {
      control: "text",
      description: "The checkbox value submitted with a form",
    },
    checked: {
      control: "boolean",
      description: "Whether the checkbox is checked",
      if: { arg: "indeterminate", truthy: false },
    },
    indeterminate: {
      control: "boolean",
      description: "Whether the checkbox is in a partially selected state",
      if: { arg: "checked", truthy: false },
    },
    required: {
      control: "boolean",
      description: "Whether the checkbox is required",
    },
    disabled: {
      control: "boolean",
      description: "Whether the checkbox is disabled",
      if: { arg: "state", neq: "disabled" },
    },
  },
  args: {
    id: "checkbox",
    name: "checkbox",
    value: "1",
    checked: false,
    indeterminate: false,
    required: false,
    disabled: false,
  },
} satisfies Meta<CheckboxStoryArgs>;

export const Basic: StoryObj<CheckboxStoryArgs> = {
  render: (args) => `
    <label for="${args.id}" class="inline-flex items-center gap-xs">
      ${Checkbox.component({ ...args })}
      <span>Checkbox</span>
    </label>
  `,
};

export const States: StoryObj<CheckboxStoryArgs> = {
  parameters: {
    controls: { disable: true },
  },
  render: (args) => `
    <form class="grid grid-cols-1 gap-xs">
      <label for="checkbox-unchecked" class="inline-flex items-center gap-xs">
        ${Checkbox.component({ ...args, id: "checkbox-unchecked", name: "checkbox-unchecked" })}
        <span>Unchecked</span>
      </label>
      <label for="checkbox-checked" class="inline-flex items-center gap-xs">
        ${Checkbox.component({ ...args, id: "checkbox-checked", name: "checkbox-checked", checked: true })}
        <span>Checked</span>
      </label>
      <label for="checkbox-indeterminate" class="inline-flex items-center gap-xs">
        ${Checkbox.component({ ...args, id: "checkbox-indeterminate", name: "checkbox-indeterminate", indeterminate: true })}
        <span>Indeterminate</span>
      </label>
      <label for="checkbox-disabled" class="inline-flex items-center gap-xs">
        ${Checkbox.component({ ...args, id: "checkbox-disabled", name: "checkbox-disabled", disabled: true })}
        <span>Disabled</span>
      </label>
    </form>
  `,
};
