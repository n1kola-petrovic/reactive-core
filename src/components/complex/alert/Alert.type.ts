import { AlertOptions } from "react-native";

import { ClassNames } from "../../../structure";
import { IconProps } from "../../basic";

export interface AlertProps {
  autoHide?: boolean;
  visibilityTime?: number;
  position?: "top" | "bottom";
  align?: "left" | "center" | "right";
  topOffset?: number;
  bottomOffset?: number;
  title?: string | null;
  message?: string;
  onPress?: () => void;
  headerClassNames?: ClassNames;
  bodyClassNames?: ClassNames;
  containerClassNames?: ClassNames;
  icon?: IconProps;
}
export interface AlertParams {
  message: string;
  title?: string | null;
  onPress?: () => void;
  options?: AlertOptions | null;
  variant?: "contained" | "outlined" | "default";
  headerClassNames?: ClassNames;
  bodyClassNames?: ClassNames;
  containerClassNames?: ClassNames;
  align?: "left" | "center" | "right";
}
