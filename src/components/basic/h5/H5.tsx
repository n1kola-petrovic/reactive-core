import { Text } from "react-native";
import { H5Props } from "./H5.types";
import { useClassNames } from "../../../structure";

export default function H5({ children, classNames }: H5Props) {
  const style = useClassNames([...(classNames ? [...classNames, "h5"] : ["h5"])]);
  return <Text style={style}>{children}</Text>;
}
