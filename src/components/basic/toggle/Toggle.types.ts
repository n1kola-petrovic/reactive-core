import { SwitchProps } from "react-native";

import { PropsWithClassNames } from "../../../structure";

export type ToggleProps = SwitchProps &
  PropsWithClassNames & {
    disabled?: boolean;
    small?: boolean;
  };
