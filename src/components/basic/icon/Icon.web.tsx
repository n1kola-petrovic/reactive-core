import { IconProps, IconVariantMap } from "./Icon.types";
import { useTheme } from "../../../structure";

export default function Icon({ name, variant = "outlined", size, color, onPress, disabled }: IconProps) {
  const { theme } = useTheme();
  return (
    <>
      {onPress ? (
        <span
          style={{
            all: "unset",
            fontFamily: IconVariantMap[variant],
            fontSize: size || theme.fonts.baseSize,
            color: color || theme.colors.primary.main,
            cursor: disabled ? "not-allowed" : "pointer",
          }}
          onClick={onPress}
        >
          {name}
        </span>
      ) : (
        <span
          style={{
            fontFamily: IconVariantMap[variant],
            fontSize: size || theme.fonts.baseSize,
            color: color || theme.colors.primary.main,
          }}
        >
          {name}
        </span>
      )}
    </>
  );
}
