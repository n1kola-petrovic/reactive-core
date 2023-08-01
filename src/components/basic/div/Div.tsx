import { ForwardedRef, forwardRef } from "react";
import { View } from "react-native";

import { DivProps } from "./Div.types";
import { useClassNames } from "../../../structure";

const Div = forwardRef(
  ({ children, classNames, onStartShouldSetResponder, onTouchEnd }: DivProps, ref: ForwardedRef<View>) => {
    const style = useClassNames(classNames);

    return (
      <View ref={ref} onStartShouldSetResponder={onStartShouldSetResponder} onTouchEnd={onTouchEnd} style={style}>
        {children}
      </View>
    );
  },
);

export default Div;
