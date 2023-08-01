import { Text } from "react-native";
import { ParagraphProps } from "./Paragraph.types";
import { useClassNames } from "../../../structure";

export default function Paragraph({ children, classNames }: ParagraphProps) {
  const style = useClassNames(classNames || ["b2Regular"]);
  return <Text style={style}>{children}</Text>;
}
