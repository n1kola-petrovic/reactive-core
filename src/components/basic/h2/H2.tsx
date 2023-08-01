import { Text } from "react-native";
import { H2Props } from "./H2.types";
import { useClassNames } from "../../../structure";

export default function H2({ children, classNames }: H2Props) {
  const style = useClassNames([...(classNames ? [...classNames, "h2"] : ["h2"])]);
  return <Text style={style}>{children}</Text>;
}
