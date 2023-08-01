import { useState } from "react";
import { LayoutChangeEvent } from "react-native";

import { isOutlined, setPressedStyle } from "./lib";
import { ClassNames, useClassNames } from "../../../structure";
import { extractTextStyles } from "../../../structure/layout/style/lib";

export function useChipClasses(classNames: ClassNames, isDisabled: boolean) {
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
        fontSize: defaultStyle.text.fontSize,
        color: defaultStyle.text.color,
      },
    },
    pressedStyle,
    onLayout,
    loaderProps: {
      size: defaultStyle.text.fontSize,
      color: defaultStyle.text.color,
    },
  };
}
