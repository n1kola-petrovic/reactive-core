import { Div, H1, H2, H3, H4, H5, H6, Icon, Paragraph, Toggle } from "@reactive-core";
import { useState } from "react";

export default function BasicComponents() {
  const [switchValue, setSwitchValue] = useState(false);

  return (
    <Div>
      <H1 classNames={["h1", "underline", "mb-{10}"]}>Typography</H1>
      <H1 classNames={["h1"]}>H1</H1>
      <H2 classNames={["h2"]}>H2</H2>
      <H3 classNames={["h3"]}>H3</H3>
      <H4 classNames={["h4"]}>H4</H4>
      <H5 classNames={["h5"]}>H5</H5>
      <H6 classNames={["h6"]}>H6</H6>
      <Paragraph classNames={["b1Regular", "bgColor-{purple}", "color-{white}"]}>Paragraph</Paragraph>
      <Icon name="home" />
      <Div classNames={["h-{50}", "w-{50}", "bgColor-{green}"]} />
      <Div classNames={["h-{30}", "w-{60}", "br-{6}", "bw-{2}", "m-{5}"]} />
      <Div classNames={["dFlex", "flexRow", "alignItemsCenter", "gap4", "m-{2}"]}>
        <Toggle value={switchValue} disabled onChange={(e) => setSwitchValue(e.nativeEvent.value)} />
        <Toggle value={switchValue} disabled={false} onChange={(e) => setSwitchValue(e.nativeEvent.value)} />
        <Toggle value={switchValue} small disabled onChange={(e) => setSwitchValue(e.nativeEvent.value)} />
        <Toggle value={switchValue} small disabled={false} onChange={(e) => setSwitchValue(e.nativeEvent.value)} />
      </Div>
    </Div>
  );
}
