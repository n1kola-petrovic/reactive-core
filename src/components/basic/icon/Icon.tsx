import { Text } from "react-native";

import { IconProps, IconVariantMap } from "./Icon.types";
import { useTheme } from "../../../structure";

export default function Icon({ name, variant = "outlined", size, color, onPress, disabled }: IconProps) {
  const { theme } = useTheme();
  return (
    <Text
      onPress={onPress}
      style={{
        fontFamily: IconVariantMap[variant],
        fontSize: size || theme.fonts.baseSize,
        color: color || theme.colors.primary.main,
      }}
      disabled={disabled}
    >
      {name}
    </Text>
  );
}
