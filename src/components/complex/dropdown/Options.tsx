import { IOption } from "./Dropdown.types";
import { Button } from "../../common";

interface OptionProps<T> {
  option: IOption<T>;
  onSelectOption: (selectedValue: string) => void;
}

export function Option<T>({ option, onSelectOption }: OptionProps<T>) {
  const handlePress = () => {
    onSelectOption(JSON.stringify({ label: option.label, value: option.value }));
  };

  return (
    <Button
      classNames={["btnBlock", "btnTextNeutralDarker", "textLeft", "justifyContentFlexStart", "l1Regular"]}
      title={option.label}
      onPress={handlePress}
    />
  );
}

interface OptionsProps<T> {
  options: IOption<T>[];
  onSelectOption: (selectedValue: string) => void;
}

export function Options<T>({ options, onSelectOption }: OptionsProps<T>) {
  return (
    <>
      {options.map((option, index) => (
        <Option key={index} option={option} onSelectOption={onSelectOption} />
      ))}
    </>
  );
}
