import React, { forwardRef } from "react";
import { Pressable, Text, View } from "react-native";

import { ButtonProps } from "./Button.types";
import { useButtonClasses } from "./useButton";
import Icon from "../../basic/icon/Icon";
import { Loader } from "../../basic/loader";

const Button = forwardRef(
  (
    {
      title,
      children,
      classNames,
      left,
      right,
      disabled,
      type = "button",
      onBlur,
      onFocus,
      onLongPress,
      onPress,
      isLoading,
    }: ButtonProps,
    ref,
  ) => {
    const { style, pressedStyle, loaderProps, onLayout } = useButtonClasses(
      classNames ? ["btn", "btnPrimary", "btnMedium", ...classNames] : ["btn", "btnPrimary", "btnMedium"],
      disabled || false,
      isLoading || false,
    );

    return (
      <Pressable
        onPress={onPress}
        onLongPress={onLongPress}
        onBlur={onBlur}
        onFocus={onFocus}
        disabled={disabled}
        style={({ pressed }) => (pressed && !isLoading ? pressedStyle.container : style.container)}
        onLayout={onLayout}
        ref={ref as any}
      >
        <View style={style.loaderContainer as any}>
          <Loader {...loaderProps} />
        </View>
        {left ? <Icon color={style.text.color} size={style.text.fontSize} disabled={disabled} {...left} /> : null}
        {title ? <Text style={style.text}>{title}</Text> : children}
        {right ? <Icon color={style.text.color} size={style.text.fontSize} disabled={disabled} {...right} /> : null}
      </Pressable>
    );
  },
);

export default Button;
