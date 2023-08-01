import { useClassNames } from "../../../structure";
import { H4Props } from "./H4.types";

export default function H4({ children, classNames }: H4Props) {
  const style = useClassNames(classNames || ["h4"]);
  return <h4 style={style}>{children}</h4>;
}
