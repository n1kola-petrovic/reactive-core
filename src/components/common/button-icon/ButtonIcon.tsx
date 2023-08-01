import { Pressable, View } from "react-native";

import { ButtonIconProps } from "./ButtonIcon.types";
import { useButtonClasses } from "./useButton";
import Icon from "../../basic/icon/Icon";
import { Loader } from "../../basic/loader";

export default function Button({
  classNames,
  icon,
  disabled,
  onBlur,
  onFocus,
  onLongPress,
  onPress,
  isLoading,
}: ButtonIconProps) {
  const { style, pressedStyle, loaderProps, onLayout } = useButtonClasses(
    classNames
      ? ["btnIcon", "btnIconPrimary", "btnIconSmall", ...classNames]
      : ["btnIcon", "btnIconPrimary", "btnIconSmall"],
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
    >
      <View style={style.loaderContainer as any}>
        <Loader {...loaderProps} />
      </View>
      <Icon color={style.text.color} size={style.text.fontSize} {...icon} />
    </Pressable>
  );
}
