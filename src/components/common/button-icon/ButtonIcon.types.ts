import React from "react";

import { PropsWithClassNames } from "../../../structure";
import { IconProps } from "../../basic";

export interface ButtonIconProps extends React.PropsWithChildren, PropsWithClassNames {
  icon: IconProps;
  disabled?: boolean;
  isLoading?: boolean;
  onPress?: () => void;
  onHover?: () => void;
  onLongPress?: () => void;
  onBlur?: () => void;
  onFocus?: () => void;
}
