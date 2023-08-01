import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { HeaderProps } from "./Header.types";
import { Div, Paragraph } from "../../basic";

export const Header = ({ left, right, center, statusBarColor }: HeaderProps) => {
  const insets = useSafeAreaInsets();
  const sideSize = !left && !right ? "flex-{0}" : center ? "flex-{0.33}" : "flex-{0.5}";
  const centerSize = !left && !right ? "flex-{1}" : center ? "flex-{0.33}" : "flex-{0}";
  return (
    <Div classNames={["w100", ...(Platform.OS == "web" ? ["fixed", "w100abs", "zIndex10000"] : [])]}>
      {statusBarColor ? <Div classNames={[`h-{${insets.top}}`, `bgColor-{${statusBarColor}}`]}></Div> : null}
      <Div
        classNames={[
          "dFlex",
          "flexRow",
          "alignItemsCenter",
          "justifyContentSpaceBetween",
          "relative",
          "bgNeutralLighterLight",
          "shadowDarker",
          "ph8",
          `pt-{${statusBarColor ? 4 : insets.top + 4}}`,
          `pb-{8}`,
        ]}
      >
        <Div classNames={[sideSize, "dFlex"]}>
          {typeof left === "string" ? <Paragraph classNames={["b1Bold"]}>{left}</Paragraph> : left}
        </Div>
        <Div classNames={[centerSize, "dFlex", "flexRow", "justifyContentCenter"]}>
          {typeof center === "string" ? <Paragraph classNames={["b1Bold"]}>{center}</Paragraph> : center}
        </Div>
        <Div classNames={[sideSize, "dFlex", "flexRow", "justifyContentFlexEnd"]}>
          {typeof right === "string" ? <Paragraph classNames={["b1Bold", "textCenter"]}>{right}</Paragraph> : right}
        </Div>
      </Div>
    </Div>
  );
};
