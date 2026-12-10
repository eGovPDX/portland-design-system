import type { BoxProps } from "./box";

export const INPUT_STATES = ["disabled", "error"] as const;

export type InputState = (typeof INPUT_STATES)[number];

export const INPUT_TYPES = [
  "button",
  "checkbox",
  "color",
  "date",
  "datetime-local",
  "email",
  "file",
  "hidden",
  "image",
  "month",
  "number",
  "password",
  "radio",
  "range",
  "reset",
  "search",
  "submit",
  "tel",
  "text",
  "time",
  "url",
  "week",
] as const;

export type InputType = (typeof INPUT_TYPES)[number];

export const TEXT_INPUT_TYPES = [
  "text",
  "email",
  "password",
  "search",
  "tel",
  "url",
] as const;

export type TextInputType =
  | "text"
  | "email"
  | "password"
  | "search"
  | "tel"
  | "url";

export interface InputProps<T extends InputType = InputType>
  extends Omit<BoxProps, "as"> {
  autoComplete?: string;
  autoFocus?: boolean;
  disabled?: boolean;
  form?: string;
  id?: string;
  name?: string;
  placeholder?: string;
  readOnly?: boolean;
  required?: boolean;
  state?: InputState;
  type: T;
  value?: string | number;
}

export interface TextInputProps extends InputProps<TextInputType> {
  minLength?: number;
  maxLength?: number;
  pattern?: string;
}

export interface NumberInputProps extends InputProps<"number"> {
  min?: number;
  max?: number;
  step?: number;
  list?: string;
}

export interface CheckboxProps
  extends Omit<InputProps<"checkbox">, "placeholder" | "readOnly"> {
  checked?: boolean;
  indeterminate?: boolean;
}

export type AnyInputProps = TextInputProps | NumberInputProps;
