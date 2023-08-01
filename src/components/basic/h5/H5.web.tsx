import { useClassNames } from "../../../structure";
import { H5Props } from "./H5.types";

export default function H5({ children, classNames }: H5Props) {
  const style = useClassNames(classNames || ["h5"]);
  return <h5 style={style}>{children}</h5>;
}
