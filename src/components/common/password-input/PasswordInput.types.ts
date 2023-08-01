import { PropsWithClassNames } from "./../../../structure/layout/style/Style.types";

export type PasswordInputProps = PropsWithClassNames & {
  onChangeText?: (text: string) => void;
  onSubmitEditing?: () => void;
  value?: string;
  message?: string;
  state?: "danger" | "success" | "warning";
  label?: string;
  placeholder?: string;
  disabled?: boolean;
};
