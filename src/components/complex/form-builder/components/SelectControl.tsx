import { SelectControlProps } from "./SelectControl.types";
import { Dropdown } from "../../dropdown";

export const SelectControl = <T, P>({
  getValidationClassName,
  onSelectChange,
  control,
  formState,
  value,
  error,
  label,
  required = false,
}: SelectControlProps<T, P>): React.ReactElement => {
  return (
    <Dropdown
      isOptional={!required}
      label={label}
      disabled={!!control.disabledIf && control.disabledIf(formState)}
      state={getValidationClassName().state}
      message={error || ""}
      options={control.options ? control.options : []}
      selected={
        control.options && value
          ? control.options.find((option) => option.value === (value as any).toString())
          : undefined
      }
      onSelect={onSelectChange}
    />
  );
};
