import { useClassNames } from "../../../structure";
import { H6Props } from "./H6.types";

export default function H6({ children, classNames }: H6Props) {
  const style = useClassNames(classNames || ["h6"]);
  return <h6 style={style}>{children}</h6>;
}
