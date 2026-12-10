import type { ButtonGroupProps } from "@cityofportland/types/button-group";
import React from "react";

import { mergeClasses } from "../utils";

import "@cityofportland/components-css/button-group.css";

export type ReactButtonGroupProps = ButtonGroupProps &
  React.ComponentPropsWithoutRef<"div">;

export function ButtonGroup({
  segmented = false,
  label,
  className,
  children,
  ...props
}: ReactButtonGroupProps) {
  return (
    <div
      {...props}
      role="group"
      aria-label={label}
      className={mergeClasses(
        "button-group",
        segmented && "button-group--segmented",
        className
      )}
    >
      {children}
    </div>
  );
}
