// Form Builder Types

import { ClassNames } from "../../../structure";
import { InputProps } from "../../basic";

/**
 * Defines the structure of a form with controls for each property in type T.
 * Each key in the form's data type T is associated with a FormControl configuration.
 */
export type FormBuilderType<T> = {
  [P in keyof T]: FormControl<T, T[P]>;
};

/**
 * Configuration options for the form builder.
 * - submitFormOnEnter: Indicates whether the form should be submitted when the Enter key is pressed.
 * - resetFormOnSubmit: Indicates whether the form should reset to its initial state after submission.
 */
export type FormBuilderOptions = {
  submitFormOnEnter?: boolean;
  resetFormOnSubmit?: boolean;
};

/**
 * Represents an option in a form control, such as a dropdown select or radio button.
 * - value: The value of the option.
 * - label: The display label for the option.
 */
export type FormControlOption = {
  value: string;
  label: string;
};

/**
 * Describes a single form control's configuration.
 * - type: The type of the form control (e.g., input, select).
 * - name: The name of the form control.
 * - defaultValue: The initial value of the control.
 * - placeholder: An optional placeholder for the control.
 * - required: Indicates whether the control is required.
 * - label: An optional label for the control.
 * - disabledIf: A function that determines if the control should be disabled based on the current form state.
 * - visibleIf: A function that determines if the control should be visible based on the current form state.
 * - validators: An array of validation functions for the control.
 * - options: An array of options for the control (used for select, radio buttons, etc.).
 * - classNames: An array of JSS class names to apply to the control.
 * - validClassNames: An array of JSS class names to apply to the control when valid.
 * - invalidClassNames: An array of JSS class names to apply to the control when invalid.
 * - parseOnSubmit: A function to parse the control's value on form submission.
 * - props: An object with props of the underlying component
 */
export type FormControl<T, P> = {
  type: FormControlTypes;
  name: string;
  defaultValue: P;
  placeholder?: string;
  required?: boolean;
  label?: string;
  disabledIf?: (state: FormBuilderState<T>) => boolean;
  visibleIf?: (state: FormBuilderState<T>) => boolean;
  validators?: validatorFunc[];
  options?: FormControlOption[];
  classNames?: ClassNames;
  validClassNames?: string[];
  invalidClassNames?: string[];
  parseOnSubmit?: <R>(value: P) => R; //<R> represents the return type which can be inferred from the usage or specified explicitly
  props?: Partial<InputProps>;
};

/**
 * Enumerated type representing the different types of form controls.
 */
export type FormControlTypes =
  | "input"
  | "password"
  | "select"
  | "date"
  | "checkbox"
  | "textarea"
  | "hidden"
  | "autocompleteMultipleChoice";

/**
 * Represents the state of a single form control.
 * - value: The current value of the control.
 * - error: The current validation error message, if any.
 * - isTouched: Indicates whether the control has been interacted with.
 * - isSubmitted: Indicates whether the form has been submitted.
 * - required: Indicates whether the control is required (optional property).
 */
export type FormControlState<T> = {
  value: T;
  error: string | null;
  isTouched: boolean;
  isSubmitted: boolean;
  required?: boolean;
};

/**
 * Represents the overall state of the form, with a FormControlState for each form control.
 */
export type FormBuilderState<T> = {
  [P in keyof T]: FormControlState<T[P]>;
};

/**
 * Properties available in the form builder's ref object.
 * - setState: A function to programmatically update the form's state.
 */
export interface FormBuilderRefProps<T> {
  setState: (entity: T) => void;
  submit: () => void;
}

export type FormBuilderRef<T> = React.MutableRefObject<FormBuilderRefProps<T>>;

/**
 * Properties for the FormBuilder component.
 * - form: The configuration of the form (FormBuilder).
 * - onSubmit: The function to call when the form is submitted.
 * - onError: Optional function to call when an error occurs during form processing.
 * - initialState: The initial state of the form.
 * - submitControl: A function that returns a React element for submitting the form.
 * - classNames: Optional, array of JSS classes for styling the form.
 * - formRef: A ref object for accessing the form's state and methods.
 * - submitFormOnEnter: Indicates whether to submit the form on Enter key press.
 * - resetFormOnSubmit: Indicates whether to reset the form after submission.
 */
export interface FormBuilderProps<T> {
  form: FormBuilderType<T>;
  onSubmit: (form: T) => any;
  submitText?: string;
  onError?: () => void;
  initialState?: T;
  submitControl?: (submit: () => any) => React.ReactElement;
  classNames?: ClassNames;
  formRef?: FormBuilderRef<T>;
  submitFormOnEnter?: boolean;
  resetFormOnSubmit?: boolean;
  showSubmitButton?: boolean;
}

/**
 * Properties for the useFormBuilder hook.
 * Similar to FormBuilderProps but tailored for use within a custom hook.
 */
export interface UseFormBuilderProps<T> {
  form: FormBuilderType<T>;
  entity?: T;
  onSubmit?: (entity: T) => any;
  formRef?: FormBuilderRef<T>;
  submitFormOnEnter?: boolean;
  resetFormOnSubmit?: boolean;
  onError?: () => void;
  submitedOutside?: boolean;
}

/**
 * Properties for individual FormControl components.
 * - control: The configuration for this control.
 * - value: The current value of the control.
 * - onChange: A function to call when the control's value changes.
 * - error: The current validation error message, if any.
 * - isTouched: Indicates whether the control has been interacted with.
 * - isSubmitted: Indicates whether the form has been submitted.
 * - formState: The current state of the entire form.
 * - label: An optional label for the control.
 * - onSubmitEditing: An optional function to call when the Enter key is pressed.
 */
export interface FormControlProps<T, P> {
  control: FormControl<T, P>;
  value: P;
  onChange: (value: any) => any;
  error: string | null;
  isTouched: boolean;
  isSubmitted: boolean;
  formState: FormBuilderState<T>;
  label?: string;
  onSubmitEditing?: () => void;
}

/**
 * Type definition for a validation function.
 * - value: The value to validate.
 * - field: The name of the field being validated.
 * Returns an object with a 'valid' boolean and an optional 'error' message.
 */
export type validatorFunc = (
  value: string,
  field: string,
  state: FormBuilderState<any>,
) => { valid: boolean; error?: string };

/**
 * Type definition for a hook that returns a FormBuilderHook.
 * - T: The type of the form data.
 * Returns a FormBuilderHook.
 * - onFormSubmit: A function to call when the form is submitted.
 * - submit: A function to programmatically submit the form.
 * - onValueChange: A function to call when a form control's value changes.
 * - formState: The current state of the form.
 */
export interface FormBuilderHook<T> {
  onFormSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  submit: () => void;
  onValueChange: <PValue>(key: keyof T, value: PValue) => void;
  formState: FormBuilderState<T>;
  isLoading: boolean;
}
