import {
  Button,
  Div,
  FormInput,
  Input,
  PasswordInput,
  Chip,
  SearchInput,
  useAlert,
  useAppDispatch,
  Paragraph,
  useActionSheetModal,
  Dropdown,
  IOption,
  Accordion,
  ClassNames,
} from "@reactive-core";
import { useState } from "react";

import { authActions } from "../store/auth/AuthReducer";
import { useUser } from "../store/auth/AuthSelector";

const AccordionBody = ({ items, classNames }: { items: any[]; classNames?: ClassNames }) => {
  return (
    <Div classNames={classNames || ["roundedBottom", "dFlex", "flexColumn", "gap4", "p8"]}>
      {items.map((item: any, index: number) => (
        <Paragraph key={item.value}>{item.label}</Paragraph>
      ))}
    </Div>
  );
};

export default function CommonComponents() {
  const [isLoading, setIsLoading] = useState(false);
  const { danger } = useAlert();
  const [isDisabled, setIsDisabled] = useState(true);
  const dispatch = useAppDispatch();
  const user = useUser();
  const onAddToStore = () => {
    dispatch(authActions.setUser("peki car"));
  };
  const onPress = () => {
    setIsLoading(true);
    setTimeout(() => {
      danger({
        message:
          "This is a danger message. A real long danger message to test alert width.This is a danger message. A real long danger message to test alert width.This is a danger message. A real long danger message to test alert width",
      });
      setIsLoading(false);
    }, 1000);
  };
  const { show: onPressToShowActions } = useActionSheetModal({
    title: "Action Sheet",
    message: "This is an action sheet",
    options: [
      { title: "Option 1", onPress: () => console.log("Option 1") },
      { title: "Option 2", onPress: () => console.log("Option 2") },
      { title: "Delete Option", onPress: () => console.log("Option 3"), isDestructive: true },
    ],
  });
  const [value, setValue] = useState(false);
  const [options, setOptions] = useState<IOption<number>[]>([
    { label: "Option 1", value: 1 },
    { label: "Option 2", value: 2 },
    { label: "Option 3", value: 3 },
  ]);
  const [selected, setSelected] = useState<IOption<number> | undefined>(undefined);
  return (
    <Div classNames={["flexColumn", "gap8", "dFlex", "ph16", "pv64"]}>
      <Accordion
        label="Custom Accordion"
        classNames={["bgInfoDark", "p4", "rounded"]}
        headerContainerStyle={["colorInfoLight", "dFlex", "flexRow", "alignItemsCenter", "justifyContentSpaceBetween"]}
        labelStyle={["b2Regular", "colorNeutralLighterLight"]}
        iconProps={{ color: "#eed" }}
      >
        <AccordionBody
          items={options}
          classNames={["bgInfoLight", "p4", "dFlex", "flexColumn", "gap4", "roundedBottom"]}
        />
      </Accordion>
      <Accordion classNames={["border2", "borderDark", "rounded"]}>
        <AccordionBody items={options} />
      </Accordion>
      <Accordion persistOpen label="Accordion - Persist Open">
        <AccordionBody items={options} />
      </Accordion>
      <Accordion disabled label="Accordion - Disabled">
        <AccordionBody items={options} />
      </Accordion>
      <Input placeholder="Input" />
      <Input placeholder="Input" disabled={isDisabled} value="This is disabled text" />
      <SearchInput onChangeText={function (text: string): void {}} />
      <PasswordInput onChangeText={function (text: string): void {}} />
      <FormInput
        isOptional
        label="Form Input"
        input={{
          onChangeText: (text) => {},
          placeholder: "Input placeholder",
        }}
        message="This is a message"
        state="danger"
      />
      <Chip title="Chip" />
      <Chip
        title="Chip"
        type="radio"
        value={value}
        onPress={(value) => {
          setValue(value);
        }}
      />
      <Chip
        title="Chip"
        type="checkbox"
        value={value}
        onPress={(value) => {
          setValue(value);
        }}
      />
      <Chip title="Chip" type="filter" onClear={() => {}} />
      <Chip title="Chip" type="filter" onClear={() => {}} disabled />
      <Button isLoading={isLoading} onPress={onPress} title="Press Me" classNames={["btnBlock"]} />
      <Paragraph classNames={["mt-{5}", "b2Regular"]}>Auth user: {user}</Paragraph>
      <Button isLoading={isLoading} onPress={onAddToStore} title="Add to Auth" classNames={["btnBlock"]} />
      <Button
        onPress={() => {
          onPressToShowActions();
        }}
        title="Show Action Sheet"
      />
      <Dropdown
        label="Dropdown"
        options={options}
        selected={selected}
        onSelect={function (selected: IOption<number> | undefined): void {
          setSelected(selected);
        }}
      />
    </Div>
  );
}
