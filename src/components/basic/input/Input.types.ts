import { TextInputProps } from "react-native";

import { PropsWithClassNames } from "../../../structure";

export type InputProps = TextInputProps &
  PropsWithClassNames & {
    disabled?: boolean;
  };
