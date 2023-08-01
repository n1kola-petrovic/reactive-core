import { useState } from "react";
import { LayoutChangeEvent } from "react-native";

import { isOutlined, setPressedStyle } from "./lib";
import { ClassNames, useClassNames } from "../../../structure";
import { extractTextStyles } from "../../../structure/layout/style/lib";

export function useButtonClasses(classNames: ClassNames, isDisabled: boolean, isLoading: boolean) {
  const defaultStyle = extractTextStyles(
    useClassNames([
      ...classNames,
      isDisabled ? (isOutlined(classNames) ? "btnOutlineDisabled" : "btnDisabled") : "",
    ] as ClassNames),
  );
  const pressedStyle = setPressedStyle(defaultStyle);

  const [width, setWidth] = useState(0);
  const onLayout = (event: LayoutChangeEvent) => {
    const { width } = event.nativeEvent.layout;
    setWidth(width);
  };

  return {
    style: {
      ...defaultStyle,
      loaderContainer: {
        position: "absolute",
        left: width / 2,
        width: 0,
      },
      text: {
        ...defaultStyle.text,
        color: isLoading ? "transparent" : defaultStyle.text.color,
        fontSize: defaultStyle.text.fontSize,
      },
    },
    pressedStyle,
    onLayout,
    loaderProps: {
      size: defaultStyle.text.fontSize,
      color: defaultStyle.text.color,
      isLoading,
    },
  };
}
