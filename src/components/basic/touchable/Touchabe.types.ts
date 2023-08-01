import { GestureResponderEvent } from "react-native";
import { PropsWithClassNames } from "../../../structure";
import React from "react";

export interface TouchableProps extends React.PropsWithChildren, PropsWithClassNames {
  touchedOpacity?: number;
  onPress?: (event: GestureResponderEvent) => any;
  disabled?: boolean;
}
