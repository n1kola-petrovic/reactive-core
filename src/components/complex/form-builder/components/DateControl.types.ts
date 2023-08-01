import { FormBuilderState, FormControl } from "../FormBuilder.types";

export interface DateControlProps<T, P> {
  getValidationClassName: () => { classes: string[]; state: "danger" | "success" | "warning" | undefined };
  onDateChange: (date: Date) => void;
  control: FormControl<T, P>;
  formState: FormBuilderState<T>;
  value: P;
  label?: string;
  required?: boolean;
  error: string | null;
}

// Usage: DateControl: React.FC<DateControlProps<T, P>>
