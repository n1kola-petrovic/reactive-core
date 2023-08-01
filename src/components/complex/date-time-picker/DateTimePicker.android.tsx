import { DateTimePickerAndroid, DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { View } from "react-native";

import { DateTimePickerProps } from "./DateTime.types";
import { useDateTime } from "./useDateTime";
import { useTheme } from "../../../structure";
import { Label } from "../../basic";
import { Button } from "../../common";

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
  disabled,
  message,
  state,
}: DateTimePickerProps) {
  const { formatDate, formatTime } = useDateTime();
  const { theme } = useTheme();

  const onDateChange = (event: DateTimePickerEvent, date?: Date) => {
    if (event.type === "set" && date && onChange) {
      onChange(date);
    }
  };

  const showPicker = () =>
    DateTimePickerAndroid.open({
      value: value || new Date(),
      minimumDate: minDate,
      maximumDate: maxDate,
      mode: mode === "time" ? "time" : "date",
      onChange: onDateChange,
      minuteInterval,
    });

  return (
    <View
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 4,
      }}
    >
      <View style={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
        {label ? <Label type="l2Bold">{label}</Label> : null}
        {isOptional ? (
          <Label color={theme.colors.neutralDarker.light} type="l2Regular">
            Optional
          </Label>
        ) : null}
      </View>
      <Button
        classNames={[
          "btnNeutralLighter",
          "bgSecondaryWashed",
          "l1Regular",
          "btnBlock",
          "justifyContentSpaceBetween",
          "pr-{4}",
          "pt-{12}",
          "pb-{12}",
          state ? "border" + state.charAt(0).toUpperCase() + state.slice(1) : "",
        ]}
        disabled={disabled}
        onPress={showPicker}
        right={{ name: mode === "time" ? "schedule" : "date_range", size: 20 }}
        title={
          !value ? " " : mode === "time" ? formatTime(value, dateDisplayFormat) : formatDate(value, dateDisplayFormat)
        }
      />
      {message ? (
        <Label type="l3Regular" color={theme.colors[state ? state : "neutralDarker"].main}>
          {message}
        </Label>
      ) : null}
    </View>
  );
}
