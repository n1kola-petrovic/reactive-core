import { useClassNames } from "../../../structure";
import { H3Props } from "./H3.types";

export default function H3({ children, classNames }: H3Props) {
  const style = useClassNames(classNames || ["h3"]);
  return <h3 style={style}>{children}</h3>;
}
