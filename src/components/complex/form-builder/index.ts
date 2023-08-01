import { FormBuilder } from "./FormBuilder";
import {
  FormBuilderProps,
  FormBuilderType,
  FormBuilderRefProps,
  FormBuilderState,
  validatorFunc,
} from "./FormBuilder.types";
import {
  email,
  required,
  regex,
  password,
  minChar,
  maxChar,
  alphaOnly,
  numericOnly,
  charLength,
  customValidator,
} from "./lib/FormBuilderValidator";

const FormBuilderValidator = {
  email,
  required,
  regex,
  password,
  minChar,
  maxChar,
  alphaOnly,
  numericOnly,
  charLength,
  customValidator,
};

export {
  FormBuilder,
  FormBuilderProps,
  FormBuilderType,
  FormBuilderValidator,
  FormBuilderRefProps,
  FormBuilderState,
  validatorFunc,
};
