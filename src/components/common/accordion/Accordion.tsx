import React, { ForwardedRef, forwardRef } from "react";
import { View, Pressable, Animated } from "react-native";

import { AccordionProps } from "./Accordion.types";
import { useAccordion } from "./useAccordion";
import { Div, Icon, Paragraph } from "../../basic";

function Accordion(
  {
    children,
    headerComponent,
    label,
    defaultOpen,
    disabled,
    persistOpen,
    onOpen,
    onClose,
    classNames,
    headerContainerStyle,
    labelStyle,
    iconProps,
  }: AccordionProps,
  ref: ForwardedRef<View>,
) {
  const { toggleAccordion, isOpen, rotateAnim } = useAccordion({
    defaultOpen,
    disabled,
    persistOpen,
    onOpen,
    onClose,
  });

  const renderHeader = () => {
    if (headerComponent) return headerComponent;
    return (
      <Div
        ref={ref}
        classNames={
          headerContainerStyle || ["dFlex", "flexRow", "alignItemsCenter", "justifyContentSpaceBetween", "ph8"]
        }
      >
        {label ? <Paragraph classNames={labelStyle || []}>{label}</Paragraph> : <Div classNames={["flex1"]} />}
        <Animated.View
          style={{
            marginRight: -4,
            transform: [{ rotate: rotateAnim.interpolate({ inputRange: [0, 1], outputRange: ["-90deg", "90deg"] }) }],
          }}
        >
          <Icon name="chevron_left" size={28} color="#000" variant="outlined" {...iconProps} />
        </Animated.View>
      </Div>
    );
  };

  return (
    <Div classNames={classNames || ["rounded"]}>
      <Pressable onPress={toggleAccordion}>{renderHeader()}</Pressable>
      {isOpen ? children : null}
    </Div>
  );
}

export default forwardRef(Accordion) as (props: AccordionProps & { ref?: ForwardedRef<View> }) => React.ReactElement;
