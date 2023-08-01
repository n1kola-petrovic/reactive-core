import { useClassNames } from "../../../structure";
import { H1Props } from "./H1.types";

export default function H1({ children, classNames }: H1Props) {
  const style = useClassNames([...(classNames ? [...classNames, "h1"] : ["h1"])]);
  return <h1 style={style}>{children}</h1>;
}
