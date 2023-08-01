import { View } from "react-native";

import { AlertProps } from "./Alert.type";
import { Div, Icon, Paragraph } from "../../basic";
import { Button } from "../../common/button";
import { useEffect } from "react";

export function Alert({
  bodyClassNames,
  headerClassNames,
  containerClassNames,
  title,
  message,
  onPress,
  align = "right",
  icon,
}: AlertProps) {
  return (
    <View
      style={{
        flex: 1,
        display: "flex",
        paddingLeft: 16,
        paddingRight: 16,
        flexDirection: "row",
        justifyContent: align === "center" ? "center" : align === "left" ? "flex-start" : "flex-end",
      }}
    >
      <Div classNames={["br-{8}", "flex1"]}>
        <Button
          classNames={[...(containerClassNames ? ["flex1", "mr-{27}", ...containerClassNames] : ["flex1", "mr-{27}"])]}
          onPress={onPress}
        >
          {icon ? <Icon {...icon} /> : null}
          <Div classNames={["flexColumn", "gap4", title ? "" : "mt-{2}"]}>
            {title ? <Paragraph classNames={headerClassNames}>{title}</Paragraph> : null}
            <Paragraph classNames={bodyClassNames}>{message}</Paragraph>
          </Div>
        </Button>
      </Div>
    </View>
  );
}
