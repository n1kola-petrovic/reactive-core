import {
  Button,
  Div,
  Filter,
  FilterItem,
  FormBuilder,
  FormBuilderType,
  FormBuilderValidator,
  FormBuilderRefProps,
} from "@reactive-core";
import { useRef } from "react";

const filterData: FilterItem[] = [
  {
    name: "optionOne",
    label: "Option One",
    classNames: ["colorInfoDark"],
    disabled: false,
  },
  {
    name: "optionTwo",
    label: "Option Date Single",
    classNames: [""],
    disabled: true,
    date: "single",
  },
  {
    name: "optionThree",
    label: "Option Date Range",
    classNames: [""],
    disabled: false,
    date: "range",
  },
];
interface FormData {
  username: string;
  email: string;
  password: string;
  age: number | undefined;
  startDate?: Date;
  agreeTerms: boolean;
  accountPeriod: string | undefined;
}

const formConfig: FormBuilderType<FormData> = {
  username: {
    type: "input",
    name: "username",
    defaultValue: "",
    label: "Username",
    validators: [
      FormBuilderValidator.required(),
      FormBuilderValidator.minChar(8),
      FormBuilderValidator.maxChar(16),
      FormBuilderValidator.alphaOnly(),
    ],
    classNames: ["bgColor-{red}", "maxW-{80}", "m-{10}"],
    placeholder: "Enter your username",
    required: true,
  },
  age: {
    type: "input",
    name: "age",
    defaultValue: undefined,
    label: "Age",
    validators: [FormBuilderValidator.numericOnly()],
    placeholder: "Enter your age",
  },
  email: {
    type: "input",
    name: "email",
    defaultValue: "",
    label: "Email",
    validators: [FormBuilderValidator.required(), FormBuilderValidator.email()],
    placeholder: "Enter your email",
    required: true,
  },
  password: {
    type: "password",
    name: "password",
    defaultValue: "",
    label: "Password",
    validators: [FormBuilderValidator.required(), FormBuilderValidator.minChar(8)],
    placeholder: "Enter your password",
    required: true,
  },

  startDate: {
    type: "date",
    name: "startDate",
    defaultValue: undefined,
    label: "Start Date",
    validators: [],
  },
  agreeTerms: {
    type: "checkbox",
    name: "agreeTerms",
    defaultValue: false,
    label: "Agree to Terms",
    validators: [FormBuilderValidator.required()],
  },
  accountPeriod: {
    type: "select",
    name: "accountPeriod",
    defaultValue: "C42",
    validators: [FormBuilderValidator.required()],
    label: "Accounting period",
    disabledIf: () => {
      return true;
    },
    options: [
      {
        label: "C42",
        value: "C42",
      },
      {
        label: "C48",
        value: "C48",
      },
      {
        label: "C46",
        value: "C46",
      },
    ],
  },
};

export default function ComplexComponents() {
  const onSubmit = (data: FormData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        console.log("form data submitted ", data);
        resolve(data);
      }, 2000);
    });
  };
  const ref = useRef<FormBuilderRefProps<FormData>>({ submit: () => {}, setState: () => {} });

  return (
    <Div classNames={["ph16", "mb-{16}"]}>
      <Filter
        name="Test multiple choice filter"
        items={filterData}
        multiple
        onActivityChange={(value) => console.log("activity change", value)}
        onChange={(state) => console.log(JSON.stringify(state, null, 2))}
        onOpen={() => console.log("open")}
        onClose={() => console.log("close")}
        classNames={["m-{4}", "bgInfoWashed", "rounded", "border2", "borderInfo"]}
        predefinedValues={{
          optionThree: {
            from: new Date("2023-12-01"),
            to: new Date("2023-12-31"),
          },
        }}
      />
      <Filter
        name="Test single choice filter"
        items={filterData}
        required
        onChange={(state) => console.log(JSON.stringify(state, null, 2))}
        predefinedValues={{
          optionThree: {
            from: new Date("2023-12-01"),
            to: new Date("2023-12-31"),
          },
        }}
      />
      <FormBuilder<FormData>
        form={formConfig}
        submitText="Send"
        onSubmit={onSubmit}
        resetFormOnSubmit
        submitFormOnEnter={false}
        showSubmitButton={false}
        formRef={ref}
      />
      <Button
        onPress={() => {
          //
          ref.current && ref.current.submit();
        }}
        classNames={["btnBlock"]}
        title="Submit outside"
      />
    </Div>
  );
}
