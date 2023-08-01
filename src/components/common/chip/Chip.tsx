import { Pressable, Text } from "react-native";

import { ChipProps } from "./Chip.types";
import { useChipClasses } from "./useChip";
import { IconName, Icon } from "../../basic";

export default function Chip({
  title,
  classNames,
  disabled,
  onPress,
  onClear,
  type = "tag",
  value,
  noFocus,
}: ChipProps) {
  const { style, pressedStyle, onLayout } = useChipClasses(
    classNames
      ? ["chip", "chipNeutralLighter", "chipMedium", "bgSecondaryWashed", "b2Regular", ...classNames]
      : ["chip", "chipNeutralLighter", "bgSecondaryWashed", "chipMedium", "b2Regular"],
    (disabled && !noFocus) || false,
  );
  const nameType = {
    positive: {
      radio: "radio_button_checked",
      checkbox: "check_circle",
    },
    negative: {
      radio: "radio_button_unchecked",
      checkbox: "radio_button_unchecked",
    },
  };
  return (
    <Pressable
      onPress={() => {
        onPress && onPress(!value);
      }}
      disabled={disabled}
      style={({ pressed }) => ({
        ...(pressed && !noFocus ? pressedStyle.container : style.container),
        paddingLeft: type === "radio" || type === "checkbox" ? style.container.paddingTop : style.container.paddingLeft,
        paddingRight: type === "filter" ? style.container.paddingTop : style.container.paddingRight,
      })}
      onLayout={onLayout}
    >
      {type === "radio" || type === "checkbox" ? (
        <Icon
          name={nameType[value ? "positive" : "negative"][type] as IconName}
          color={style.text.color}
          variant="rounded"
          size={style.text.fontSize + 4}
        />
      ) : null}
      <Text style={style.text}>{title}</Text>
      {onClear && type === "filter" ? (
        <Icon
          name="cancel"
          color={style.text.color}
          size={style.text.fontSize + 4}
          onPress={onClear}
          disabled={disabled}
        />
      ) : null}
    </Pressable>
  );
}
