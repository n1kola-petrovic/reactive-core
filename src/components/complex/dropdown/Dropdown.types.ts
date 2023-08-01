export interface IOption<T> {
  label: string;
  value: T;
}
export interface DropdownProps<T> {
  options: IOption<T>[];
  defaultValue?: string;
  placeholder?: string;
  label?: string;
  selected: IOption<T> | undefined;
  onSelect: (selected: IOption<T> | undefined) => void;
  disabled?: boolean;
  isLoading?: boolean;
  onFocused?: () => void;
  message?: string;
  state?: "danger" | "success" | "warning";
  isOptional?: boolean;
  maxHeight?: number;
}
export interface NoResultsProps {
  isShowing: boolean;
  message?: string;
}
export interface DropdownListProps<T> {
  options: IOption<T>[];
  onSelectOption: (selectedValue: any) => void;
  selected: IOption<T> | undefined;
  onRemove: () => void;
  dropdownDimensions: {
    top: number;
    left: number;
    width: number;
  };
  isVisible: boolean;
  renderItem?: (item: IOption<T>, index: number) => JSX.Element;
  hideList: () => void;
  maxHeight?: number;
}
export interface DropdownFieldProps<T> {
  isVisible: boolean;
  state: "danger" | "success" | "warning" | undefined;
  disabled?: boolean;
  selected: IOption<T> | undefined;
  showList: () => void;
  hideList: () => void;
  placeholder?: string;
  onRemove: () => void;
  isLoading?: boolean;
}
