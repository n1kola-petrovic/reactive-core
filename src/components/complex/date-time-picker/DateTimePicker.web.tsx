import moment from "moment";
import * as Web from "react-native-web";

import { DateTimePickerProps } from "./DateTime.types";

export function DateTimePicker({
  value,
  minDate,
  maxDate,
  onChange,
  mode,
  minuteInterval,
  dateDisplayFormat,
  label,
  isOptional,
  message,
  state,
}: DateTimePickerProps) {
  return Web.unstable_createElement("input", {
    type: mode || "date",
    value: moment(value),
    onChange: (event) => {
      if (!event.target.value) {
        return;
      }
      const newValue: Date = mode === "time" ? moment(event.target.value).toDate() : new Date(event.target.value);
      if (onChange) {
        onChange(newValue);
      }
    },
    max: moment(maxDate),
    min: moment(minDate),
    pattern: /\d{4}-\d{2}-\d{2}/,
    minuteinterval: minuteInterval,
  });
}
