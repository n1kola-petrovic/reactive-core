import React, { useCallback, useMemo } from "react";
import { TextInput } from "react-native";

import { FormControlOption, FormControlProps } from "./FormBuilder.types";
import { CheckboxControl } from "./components/CheckBoxControl";
import { DateControl } from "./components/DateControl";
import { InputControl } from "./components/InputControl";
import { PasswordControl } from "./components/PasswordControl";
import { SelectControl } from "./components/SelectControl";
// import { TextAreaControl } from "./components/TextAreaControl";

export interface IOption<T> {
  label: string;
  value: T;
}

export const FormControl = React.forwardRef<any, FormControlProps<any, any>>(
  (
    {
      control,
      isTouched,
      isSubmitted,
      error,
      value,
      onChange,
      formState,
      label,
      onSubmitEditing,
    }: FormControlProps<any, any>,
    ref: React.Ref<TextInput>,
  ) => {
    const getValidationClassName = useCallback(() => {
      if (error && isTouched && isSubmitted)
        return { classes: control?.invalidClassNames || ["isInvalid"], state: "danger" as const };
      if (!error && isTouched && value && isSubmitted)
        return { classes: control?.validClassNames || [], state: "success" as const };
      return { classes: [], state: undefined };
    }, [error, isTouched, isSubmitted, value]);

    const inputError = useMemo(() => {
      if (error && isTouched && isSubmitted) return error;
      return "";
    }, [error, isTouched, isSubmitted]);

    function onInputChange(value: string) {
      onChange(value);
    }

    function onSelectChange(value: FormControlOption | undefined) {
      onChange(value?.value);
    }

    function onDateChange(value: Date | null) {
      onChange(value);
    }

    function onCheckedChange(value: boolean) {
      onChange(value);
    }

    function renderControl() {
      switch (control.type) {
        case "input":
          return (
            <InputControl
              {...{
                getValidationClassName,
                onInputChange,
                control,
                formState,
                value,
                error: inputError,
                label,
                required: control.required,
                onSubmitEditing,
              }}
              ref={ref}
            />
          );
        case "textarea":
          return <></>;
        // return <TextAreaControl {...{ getValidationClassName, onInputChange, control, formState, value, error }} />;
        case "password":
          return (
            <PasswordControl
              {...{
                getValidationClassName,
                onInputChange,
                control,
                formState,
                value,
                error: inputError,
                label,
                required: control.required,
                onSubmitEditing,
              }}
              ref={ref}
            />
          );
        case "select":
          return (
            <SelectControl
              {...{
                getValidationClassName,
                onSelectChange,
                control,
                formState,
                value,
                error: inputError,
                label,
                required: control.required,
              }}
            />
          );
        case "date":
          return (
            <DateControl
              {...{
                getValidationClassName,
                onDateChange,
                control,
                formState,
                value,
                error: inputError,
                label,
                required: control.required,
              }}
            />
          );

        case "checkbox":
          return (
            <CheckboxControl
              {...{ getValidationClassName, onCheckedChange, control, formState, value, error, label }}
            />
          );
        case "hidden":
          return <></>;

        default:
          console.warn("Unsupported data type! Please consider adding custom FormControl");
          return <></>;
      }
    }
    return renderControl();
  },
);
