import { useRef } from "react";
import { View } from "react-native";

import { DropdownProps } from "./Dropdown.types";
import { DropdownField } from "./DropdownField";
import { DropdownList } from "./DropdownList";
import { useDropdown } from "./useDropdown";
import { Div, Label, useTheme } from "../../..";

export function Dropdown<T>({
  selected,
  options,
  onSelect,
  message,
  state,
  label,
  isOptional,
  isLoading,
  disabled,
  placeholder,
  maxHeight,
}: DropdownProps<T>) {
  const { theme } = useTheme();
  const dropdownRef = useRef<View>(null);

  const { hideList, isVisible, onSelectOption, showList, onRemove, dropdownDimensions, setDropdownDimensions } =
    useDropdown(onSelect, selected, options, dropdownRef);

  return (
    <View
      ref={dropdownRef}
      onLayout={(event) => {
        setDropdownDimensions({
          ...dropdownDimensions,
          width: event.nativeEvent.layout.width,
        });
      }}
      style={{ display: "flex", flexDirection: "column", gap: 4 }}
    >
      <Div classNames={["dFlex", "flexRow", "justifyContentSpaceBetween"]}>
        {label ? <Label type="l2Bold">{label}</Label> : null}
        {isOptional ? (
          <Label color={theme.colors.neutralDarker.light} type="l2Regular">
            Optional
          </Label>
        ) : null}
      </Div>
      <DropdownField
        isVisible={isVisible}
        disabled={disabled}
        placeholder={placeholder}
        isLoading={!!isLoading}
        state={state}
        selected={selected}
        showList={showList}
        hideList={hideList}
        onRemove={onRemove}
      />
      <DropdownList
        options={options}
        onSelectOption={onSelectOption}
        selected={selected}
        onRemove={onRemove}
        dropdownDimensions={dropdownDimensions}
        isVisible={isVisible}
        hideList={hideList}
        maxHeight={maxHeight}
      />
      {message ? (
        <Label type="l2Regular" color={theme.colors[state ? state : "neutralDarker"].main}>
          {message}
        </Label>
      ) : null}
    </View>
  );
}
