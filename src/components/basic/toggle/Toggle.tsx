import { forwardRef, useMemo } from "react";
import { Platform, Switch, View } from "react-native";

import { ToggleProps } from "./Toggle.types";
import { useClassNames, useTheme } from "../../../structure";
import { adjustColor } from "../../../structure/layout/style/lib";

export const Toggle = forwardRef((props: ToggleProps, ref: React.ForwardedRef<Switch>) => {
  const { classNames, small } = props;
  delete props.classNames;
  delete props.small;

  const style = useClassNames(classNames);
  const { colors } = useTheme().theme;

  const _thumbColor = useMemo(() => {
    if (props?.thumbColor) {
      return props.thumbColor;
    }

    let _thumbColor = colors.secondary.dark;

    if (Platform.OS === "android") {
      if (props.value) {
        _thumbColor = colors.secondary.dark;
      } else {
        _thumbColor = colors.secondary.light;
      }
      if (props?.disabled) {
        _thumbColor = colors.neutralDarker.light;
      }
    } else {
      _thumbColor = colors.common.white;
    }

    return _thumbColor;
  }, [props?.thumbColor, props.value, colors.secondary.dark, colors.neutralLighter.dark, props?.disabled]);

  const _trackColor = useMemo(() => {
    if (props?.trackColor) {
      return props.trackColor;
    }

    const _trackColor = { false: colors.secondary.light, true: colors.secondary.dark };

    if (Platform.OS === "android") {
      _trackColor.false = adjustColor({ hexColor: colors.secondary.light, shadeFactor: 1, tintFactor: 0.5 });
      _trackColor.true = adjustColor({ hexColor: colors.secondary.light, shadeFactor: 1, tintFactor: 0.5 });
      if (props?.disabled) {
        _trackColor.false = adjustColor({ hexColor: colors.neutralDarker.light, shadeFactor: 1, tintFactor: 0.5 });
        _trackColor.true = adjustColor({ hexColor: colors.neutralDarker.light, shadeFactor: 1, tintFactor: 0.5 });
      }
    } else {
      _trackColor.false = colors.neutralDarker.light;
      _trackColor.true = colors.secondary.light;

      if (props?.disabled) {
        _trackColor.false = adjustColor({ hexColor: _trackColor.false, shadeFactor: 1, tintFactor: 0.5 });
        _trackColor.true = adjustColor({ hexColor: _trackColor.true, shadeFactor: 1, tintFactor: 0.5 });
      }
    }

    return _trackColor;
  }, [props?.trackColor, props.value, colors.secondary.dark, colors.neutralLighter.dark, props?.disabled]);

  return (
    <Switch
      ref={ref}
      style={[
        style,
        Platform.OS === "ios" &&
          small && {
            transform: [{ scale: 0.8 }, { translateX: -6 }],
            marginRight: -10,
          },
      ]}
      {...props}
      ios_backgroundColor={props.disabled ? undefined : props?.trackColor?.false || _trackColor?.false || "white"}
      trackColor={props.trackColor || _trackColor}
      thumbColor={_thumbColor}
    />
  );
});
