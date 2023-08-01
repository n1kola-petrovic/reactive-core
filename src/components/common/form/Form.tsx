import { FormProps } from "./Form.types";
import { Div } from "../../basic";

export default function Form({ children, classNames }: FormProps) {
  return <Div classNames={classNames}>{children}</Div>;
}
