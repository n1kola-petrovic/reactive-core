import { DropdownFieldProps } from "./Dropdown.types";
import { useTheme } from "../../..";
import { Div, Icon } from "../../basic";
import { Loader } from "../../basic/loader";
import { Button } from "../../common/button";
import { Platform } from "react-native";

export const DropdownField = <T,>({
  isVisible,
  state,
  disabled,
  selected,
  showList,
  hideList,
  placeholder,
  onRemove,
  isLoading,
}: DropdownFieldProps<T>) => {
  const { theme } = useTheme();
  return (
    <Div classNames={["dFlex", "flexColumn", "gap2"]}>
      <Div
        classNames={[
          "dFlex",
          disabled ? "bgSecondaryWashedDisabled" : "bgSecondaryWashed",
          "flexRow",
          "alignItemsCenter",
          "justifyContentSpaceBetween",
          "pr16",
          "gap8",
          "border2",
          "borderLight",
          "borderSolid",
          isVisible ? "borderInfo" : state ? "border" + state.charAt(0).toUpperCase() + state.slice(1) : "",
          "rounded",
        ]}
      >
        <Button
          disabled={disabled}
          classNames={[
            "btnNeutralLighter",
            "flex1",
            "b2Regular",
            "bgSecondaryWashed",
            `pt-{${Platform.OS === "android" ? 12 : 10}}`,
            `pb-{${Platform.OS === "android" ? 12 : 10}}`,
          ]}
          title={selected?.label || placeholder || "Select an option"}
          onPress={showList}
          right={selected ? { onPress: onRemove, name: "cancel", size: 20 } : undefined}
        />

        {isLoading && <Loader color="primary" size="small" isLoading={!!isLoading} />}
        <Icon
          name={isVisible ? "expand_less" : "expand_more"}
          size={20}
          color={disabled ? theme.colors.neutralDarker.light : theme.colors.neutralDarker.main}
          onPress={!disabled ? (isVisible ? hideList : showList) : undefined}
        />
      </Div>
    </Div>
  );
};
