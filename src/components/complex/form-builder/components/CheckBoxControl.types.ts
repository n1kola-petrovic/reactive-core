import { FormBuilderState, FormControl } from "../FormBuilder.types";

export interface CheckboxControlProps<T, P> {
  getValidationClassName: () => { classes: string[]; state: "danger" | "success" | "warning" | undefined };
  onCheckedChange: (value: boolean) => void;
  control: FormControl<T, P>;
  formState: FormBuilderState<T>;
  value: boolean;
  label?: string;
  error: string | null;
}

// Usage: CheckboxControl: React.FC<CheckboxControlProps<T, P>>
