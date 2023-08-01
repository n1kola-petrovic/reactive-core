import { useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
  View,
  LayoutChangeEvent,
} from "react-native";
import { KeyboardAwareAreaProps } from "./KeyboardAwareArea.types";
export default function KeyboardAwareArea({ children, dismissKeyboardOnPress = false }: KeyboardAwareAreaProps) {
  const [topOffset, setTopOffset] = useState(0);
  const ref = useRef<View | null>(null);
  const onLayout = (e: LayoutChangeEvent) => {
    ref.current?.measure((x, y, w, h, pageX, pageY) => setTopOffset(pageY));
  };
  return (
    <View style={{ flex: 1 }} onLayout={onLayout} ref={ref}>
      <KeyboardAvoidingView
        style={{
          flex: 1,
        }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={topOffset}
      >
        {dismissKeyboardOnPress ? (
          <TouchableWithoutFeedback style={{ flex: 1 }} onPress={Keyboard.dismiss}>
            <View style={{ flex: 1 }}>{children}</View>
          </TouchableWithoutFeedback>
        ) : (
          children
        )}
      </KeyboardAvoidingView>
    </View>
  );
}
