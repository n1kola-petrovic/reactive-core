import RNDateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import * as React from "react";
import { Modal, View } from "react-native";

import { DateTimePickerProps } from "./DateTime.types";
import { useDateTime } from "./useDateTime";
import { useTheme } from "../../..";
import { Div, Label } from "../../basic";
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
  message,
  state,
  disabled,
}: DateTimePickerProps) {
  const { formatDate, formatTime, formatDateTime } = useDateTime();
  const { theme } = useTheme();
  const [modalVisible, setModalVisible] = React.useState(false);
  const closeModal = () => setModalVisible(false);
  const openModal = () => {
    setModalVisible(true);
    setDatePicked(value);
  };

  const [datePicked, setDatePicked] = React.useState(value);

  const onDateChange = (event: DateTimePickerEvent, date?: Date) => {
    if (event.type === "set") {
      setDatePicked(date);
    }
  };

  const onDateSelected = () => {
    if (datePicked && onChange) {
      onChange(datePicked);
    }
    setModalVisible(false);
  };

  return (
    <>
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
            state ? "border" + state.charAt(0).toUpperCase() + state.slice(1) : "",
          ]}
          disabled={disabled}
          onPress={openModal}
          right={{ name: mode === "time" ? "schedule" : "date_range", size: 20 }}
          title={
            !value
              ? " "
              : mode === "time"
                ? formatTime(value, dateDisplayFormat)
                : mode === "datetime"
                  ? formatDateTime(value, dateDisplayFormat)
                  : formatDate(value, dateDisplayFormat)
          }
        />
        {message ? (
          <Label type="l3Regular" color={theme.colors[state ? state : "neutralDarker"].main}>
            {message}
          </Label>
        ) : null}
      </View>
      <Modal visible={modalVisible} onDismiss={closeModal} animationType="slide">
        <Div
          classNames={[
            "bgNeutralLighterLight",
            "rounded",
            "p8",
            "borderLight",
            "border2",
            "alignItemsCenter",
            "justifyContentCenter",
          ]}
          onStartShouldSetResponder={() => true}
          onTouchEnd={(e) => e.stopPropagation()}
        >
          <RNDateTimePicker
            themeVariant="light"
            value={datePicked || new Date()}
            minimumDate={minDate}
            maximumDate={maxDate}
            onChange={onDateChange}
            mode={mode || "date"}
            display={mode === "time" ? "spinner" : "inline"}
            minuteInterval={minuteInterval}
            style={{ width: "100%", height: 450 }}
          />
          <Div classNames={["flexRow", "justifyContentSpaceBetween", "w100", "ph8"]}>
            <Button title="Select" onPress={onDateSelected} />
            <Button title="Cancel" classNames={["btnNeutralLighter"]} onPress={closeModal} />
          </Div>
        </Div>
      </Modal>
    </>
  );
}
