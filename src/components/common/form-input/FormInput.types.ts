import { IconProps, InputProps } from "../../basic";

export interface FormInputProps {
  iconLeft?: IconProps;
  iconRight?: IconProps;
  input: InputProps;
  label?: string;
  message?: string;
  state?: "danger" | "success" | "warning";
  isOptional?: boolean;
  value?: string;
  disabled?: boolean;
}
