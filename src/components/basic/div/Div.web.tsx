import { DivProps } from "./Div.types";
import { useClassNames } from "../../../structure";

export default function Div({ children, classNames }: DivProps) {
  const style = useClassNames(classNames);
  return <div style={{ ...style, boxSizing: "borderBox" }}>{children}</div>;
}
