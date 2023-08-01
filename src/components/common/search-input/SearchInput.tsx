import { SearchInputProps } from "./SearchInput.types";
import { FormInput } from "../form-input";

export const SearchInput = ({ onChangeText, value, placeholder = "Search" }: SearchInputProps) => {
  return (
    <FormInput
      iconLeft={{ name: "search", size: 20 }}
      input={{
        onChangeText,
        placeholder,
        clearButtonMode: "always",
      }}
      value={value}
    />
  );
};
