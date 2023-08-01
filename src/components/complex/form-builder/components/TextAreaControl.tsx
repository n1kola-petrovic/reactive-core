import { TextInputControlProps } from "./TextInputControl.types";
import { useClassNames } from "../../../../structure";

export const TextAreaControl = <T, P>({
  getValidationClassName,
  onInputChange,
  control,
  formState,
  value,
  error,
}: TextInputControlProps<T, P>): React.ReactElement => {
  const classNames = useClassNames(["formControl", ...getValidationClassName().classes].concat(control.classNames || []));
  return (
    <textarea
      style={classNames}
      value={String(value)}
      onChange={(event) => onInputChange(event.target.value)}
      disabled={!!control.disabledIf && control.disabledIf(formState)}
    />
  );
};
