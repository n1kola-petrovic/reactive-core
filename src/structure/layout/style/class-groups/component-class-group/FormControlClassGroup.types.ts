import { Style, ThemeStyle } from "../../Style.types";

export interface IFormControlClassGroup {
  formGroup: Style;
  formControl: Style;
  formCheck: Style;
  formLabel: Style;
  formControlLabel: Style;
  formControlInput: Style;
  formControlError: Style;
  isValid: ThemeStyle;
  isInvalid: ThemeStyle;
  textDanger: ThemeStyle;
}
