import React, { useMemo } from "react";
import { Keyboard, TextInput } from "react-native";

import { InputProps } from "./Input.types";
import { useClassNames, useTheme } from "../../../structure";

export const Input = React.forwardRef((props: InputProps, ref: React.ForwardedRef<TextInput>) => {
  const { classNames, disabled } = props;
  const { colors } = useTheme().theme;

  const _classNames = useMemo(() => {
    const _classNames = classNames?.length ? classNames : ["input", "inputLarge"];
    if (disabled) {
      _classNames.push("inputDisabled");
    }

    return _classNames;
  }, [classNames, disabled]);

  const style = useClassNames(_classNames);
  const propsForwards = { ...props };
  delete propsForwards.disabled;
  delete propsForwards.classNames;
  const [isFocused, setIsFocused] = React.useState(false);
  return (
    <TextInput
      {...propsForwards}
      ref={ref}
      onFocus={(e) => {
        setIsFocused(true);
        if (propsForwards.onFocus) {
          propsForwards.onFocus(e);
        }
      }}
      onBlur={(e) => {
        setIsFocused(false);
        if (propsForwards.onBlur) {
          propsForwards.onBlur(e);
        }
      }}
      autoCapitalize={props.autoCapitalize || "none"}
      placeholderTextColor={colors.neutralLighter.dark}
      style={
        {
          ...style,
          borderColor: isFocused ? colors.info.main : style.borderColor,
        } as any
      }
      editable={!props.disabled}
      selectTextOnFocus={!props.disabled}
    />
  );
});
