import { Text } from "react-native";
import { H4Props } from "./H4.types";
import { useClassNames } from "../../../structure";

export default function H4({ children, classNames }: H4Props) {
  const style = useClassNames([...(classNames ? [...classNames, "h4"] : ["h4"])]);
  return <Text style={style}>{children}</Text>;
}
