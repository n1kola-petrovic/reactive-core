import { Text } from "react-native";
import { H3Props } from "./H3.types";
import { useClassNames } from "../../../structure";

export default function H3({ children, classNames }: H3Props) {
  const style = useClassNames([...(classNames ? [...classNames, "h3"] : ["h3"])]);
  return <Text style={style}>{children}</Text>;
}
