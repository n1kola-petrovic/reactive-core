import { ClassNames } from "../../../structure";
import { AccordionProps } from "../../common";

export type FilterItem = {
  name: string;
  label: string;
  placeholder?: string;
  classNames?: ClassNames;
  disabled?: boolean;
  options?: string[];
  date?: "single" | "range";
};

export type DateRange = { from: Date; to: Date };

export type SelectedValue = boolean | string | Date | DateRange;
export type FilterState = Record<string, SelectedValue> | null;

export type FilterProps = {
  name: string;
  items: FilterItem[];
  defaultActive?: boolean;
  required?: boolean;
  multiple?: boolean;
  onChange?: (state: FilterState) => void;
  onActivityChange?: (isActive: boolean) => void;
  predefinedValues?: FilterState;
  headerContainerStyle?: ClassNames;
  labelStyle?: ClassNames;
} & Omit<AccordionProps, "label" | "children" | "persistOpen">;

export type UseFilterProps = {
  items: FilterItem[];
  required?: boolean;
  multiple?: boolean;
  predefinedValues?: FilterState;
  onChange?: (state: FilterState) => void;
};
