import React, { MouseEvent } from "react";
import { GestureResponderEvent } from "react-native";

import { PropsWithClassNames } from "../../../structure";
import { IconProps } from "../../basic";

export interface ButtonProps extends React.PropsWithChildren<PropsWithClassNames> {
  title?: string;
  left?: IconProps;
  right?: IconProps;
  disabled?: boolean;
  isLoading?: boolean;
  type?: "button" | "submit" | "reset";
  onPress?: (e: GestureResponderEvent | MouseEvent<HTMLButtonElement>) => void;
  onHover?: () => void;
  onLongPress?: () => void;
  onBlur?: () => void;
  onFocus?: () => void;
}
