import { Button, Div, Header, Icon, KeyboardAwareArea, useTheme } from "@reactive-core";
import { ScrollView } from "react-native";

import BasicComponents from "./components/BasicComponents";
import CommonComponents from "./components/CommonComponents";
import ComplexComponents from "./components/ComplexComponents";

export default function Container() {
  const { colors } = useTheme().theme;
  return (
    <Div classNames={["flex1"]}>
      <Header
        left={<Icon name="arrow_back_ios" size={24} color="gray" />}
        center={"Home Screen"}
        right={<Button classNames={["btnXSmall", "btnNeutralLighter", "dFlex"]} title="Upload" />}
      />
      <KeyboardAwareArea>
        <ScrollView style={{ flex: 1, backgroundColor: colors.neutralLighter.main }}>
          <BasicComponents />
          <CommonComponents />
          <ComplexComponents />
        </ScrollView>
      </KeyboardAwareArea>
    </Div>
  );
}
