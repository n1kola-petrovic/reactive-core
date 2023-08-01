import { Animated } from "react-native";

import { Div, Icon, Paragraph, Toggle } from "../../../basic";

type FilterHeaderProps = {
  rotateAnim: Animated.Value;
  isActive: boolean;
  setIsActive: (value: boolean) => void;
  label?: string;
  headerContainerStyle?: string[];
  labelStyle?: string[];
};

export const FilterHeader = ({
  label,
  headerContainerStyle,
  labelStyle,
  rotateAnim,
  isActive,
  setIsActive,
}: FilterHeaderProps) => {
  return (
    <Div
      classNames={
        headerContainerStyle || ["dFlex", "flexRow", "alignItemsCenter", "justifyContentSpaceBetween", "ph8", "pb-{8}"]
      }
    >
      <Toggle small value={isActive} onValueChange={setIsActive} />
      {label ? (
        <Paragraph classNames={labelStyle || ["flexRow", "flex1", "ml-{4}", "l2Bold"]}>{label}</Paragraph>
      ) : (
        <Div classNames={["flex1"]} />
      )}
      <Animated.View
        style={{
          marginRight: -4,
          transform: [{ rotate: rotateAnim.interpolate({ inputRange: [0, 1], outputRange: ["-90deg", "90deg"] }) }],
        }}
      >
        <Icon name="chevron_left" size={28} color="#000" variant="outlined" />
      </Animated.View>
    </Div>
  );
};
