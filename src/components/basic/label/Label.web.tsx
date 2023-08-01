import { LabelProps } from "./Label.types";
import { useClassNames } from "../../../structure";

export default function Label({ color = "black", children, type, classNames }: LabelProps) {
  const style = useClassNames([type || "l2Regular", ...(classNames ? classNames : [])]);

  if (color) {
    style.color = color;
  }

  return <label style={{ ...style, boxSizing: "border-box" }}>{children}</label>;
}
