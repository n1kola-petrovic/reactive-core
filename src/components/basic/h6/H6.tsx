import { Text } from "react-native";
import { H6Props } from "./H6.types";
import { useClassNames } from "../../../structure";

export default function H6({ children, classNames }: H6Props) {
  const style = useClassNames([...(classNames ? [...classNames, "h6"] : ["h6"])]);
  return <Text style={style}>{children}</Text>;
}
