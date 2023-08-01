import { PropsWithClassNames } from "../../../structure";

export interface ChipProps extends PropsWithClassNames {
  title: string;
  type?: "tag" | "filter" | "radio" | "checkbox";
  disabled?: boolean;
  onPress?: (value: boolean) => void;
  onClear?: () => void;
  value?: boolean;
  noFocus?: boolean;
}
