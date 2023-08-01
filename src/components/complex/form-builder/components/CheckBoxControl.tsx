import { useMemo } from "react";

import { CheckboxControlProps } from "./CheckBoxControl.types";
import { Chip } from "../../../common";

export const CheckboxControl = <T, P>({
  getValidationClassName,
  onCheckedChange,
  control,
  formState,
  value,
  label = "",
  error,
}: CheckboxControlProps<T, P>): React.ReactElement => {
  return <Chip type="checkbox" title={label} value={value} onPress={onCheckedChange} />;
};
