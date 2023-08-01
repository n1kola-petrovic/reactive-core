import { FormBuilderState, FormControl, FormControlOption } from "../FormBuilder.types";

export interface SelectControlProps<T, P> {
  getValidationClassName: () => { classes: string[]; state: "danger" | "success" | "warning" | undefined };
  onSelectChange: (option: FormControlOption | undefined) => void;
  control: FormControl<T, P>;
  formState: FormBuilderState<T>;
  value: P;
  error: string | null;
  required?: boolean;
  label?: string;
}

// Usage: SelectControl: React.FC<SelectControlProps<T, P>>
