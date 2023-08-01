import { Text } from "react-native";
import { H1Props } from "./H1.types";
import { useClassNames } from "../../../structure";

export default function H1({ children, classNames }: H1Props) {
  const style = useClassNames([...(classNames ? [...classNames, "h1"] : ["h1"])]);
  return <Text style={style}>{children}</Text>;
}
