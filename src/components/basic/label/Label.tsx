import { Text } from "react-native";

import { LabelProps } from "./Label.types";
import { useClassNames } from "../../../structure";

export default function Label({ color = "black", children, type, classNames }: LabelProps) {
  const style = useClassNames([type || "l2Regular", ...(classNames ? classNames : [])]);
  return <Text style={{ color, ...style }}>{children}</Text>;
}
