import React from "react";
import { GestureResponderEvent } from "react-native";

import { PropsWithClassNames } from "../../../structure";

export interface FormProps extends React.PropsWithChildren, PropsWithClassNames {
  onSubmit?: (
    event: React.FormEvent<HTMLFormElement> | GestureResponderEvent | React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) => void;
}
