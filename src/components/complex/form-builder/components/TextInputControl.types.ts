import { FormBuilderState, FormControl } from "../FormBuilder.types";

export interface TextInputControlProps<T, P> {
  getValidationClassName: () => { classes: string[]; state: "danger" | "success" | "warning" | undefined };
  onInputChange: (value: string) => void;
  control: FormControl<T, P>;
  formState: FormBuilderState<T>;
  value: P;
  error: string | null;
  label?: string;
  required?: boolean;
  onSubmitEditing?: () => void;
}

// Usage:
// InputControl: React.FC<TextInputProps<T, P>>
// TextAreaControl: React.FC<TextInputProps<T, P>>
// PasswordControl: React.FC<TextInputProps<T, P>>
