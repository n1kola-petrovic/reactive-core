import React from "react";
import { TextInput, View } from "react-native";

import { FormInputProps } from "./FormInput.types";
import { useTheme } from "../../../structure";
import { Icon, Input, Label } from "../../basic";

export const FormInput = React.forwardRef(
  (
    { iconLeft, iconRight, input, label, message, state, isOptional, disabled }: FormInputProps,
    ref: React.Ref<TextInput>,
  ) => {
    const { theme } = useTheme();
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
        <View style={{ position: "relative", display: "flex", flexDirection: "row", alignItems: "center" }}>
          {iconLeft ? (
            <View style={{ padding: 8, marginRight: -36, zIndex: 1, elevation: 1 }}>
              <Icon color={theme.colors.neutralDarker.main} {...iconLeft} />
            </View>
          ) : null}
          <Input
            {...input}
            ref={ref}
            disabled={disabled}
            classNames={[
              "flex1",
              ...(input?.classNames || ["input", "inputLarge"]),
              iconLeft ? "pl32" : "",
              iconRight ? "pr32" : "",
              state ? "border" + state.charAt(0).toUpperCase() + state.slice(1) : "",
            ]}
          />
          {iconRight ? (
            <View style={{ padding: 8, right: 0, marginLeft: -36 }}>
              <Icon color={theme.colors.neutralDarker.main} {...iconRight} />
            </View>
          ) : null}
        </View>
        {message ? (
          <Label type="l3Regular" color={theme.colors[state ? state : "neutralDarker"].main}>
            {message}
          </Label>
        ) : null}
      </View>
    );
  },
);
