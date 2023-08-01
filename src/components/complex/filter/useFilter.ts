import { useEffect, useState } from "react";
import { LayoutAnimation, Platform, UIManager } from "react-native";

import { DateRange, FilterState, UseFilterProps } from "./Filter.types";

if (Platform.OS === "android") {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export const useFilter = ({ items, required, multiple, predefinedValues, onChange }: UseFilterProps) => {
  const [selectedItems, setSelectedItems] = useState<FilterState>(predefinedValues || null);
  const [cachedDates, setCachedDates] = useState<Record<string, DateRange | Date> | null>(null);
  const [selectedDateOptions, setSelectedDateOptions] = useState<string[]>([]);

  const handleSelectionChange = (name: string, value: boolean, date?: Date | DateRange) => {
    LayoutAnimation.configureNext(LayoutAnimation.create(300, "linear", "opacity"));
    let newState: FilterState;
    // first we check if the filter is multiple or not
    if (multiple) {
      newState = { ...selectedItems };
      // we check the toggle value is it true or false
      // if true we check if the date is null or not, if null we add the value to the state
      if (value) {
        if (!date) {
          newState[name] = value;
        }
        // if the date is not null we check if the selectedDateOptions includes the name of the filter
        // if it does we remove the name from the filter state and the selected date options
        // if it doesn't we add the name to the filter state and the selected date options
        else {
          if (selectedDateOptions.includes(name)) {
            delete newState[name];
            setSelectedDateOptions(selectedDateOptions.filter((option) => option !== name));
          } else {
            newState[name] = date;
            setSelectedDateOptions([...selectedDateOptions, name]);
          }
        }
      }
      // if the value is false we check if the date is null or not
      // if null we remove the name from the filter state
      // we check if date, if date we remove the name from the filter state the selected date options
      else {
        delete newState[name];
        if (date) {
          setSelectedDateOptions(selectedDateOptions.filter((option) => option !== name));
        }
      }
      // we set the new state and call the onChange function if it exists
      setSelectedItems(newState);
      onChange && onChange(newState);
    }
    // if the filter is not multiple
    // we check if the toggle value is true or false
    // if true we check if the date is null or not
    // if null we add the value to the filter state and call the onChange function if it exists
    // if not null, option is date type, we add the date to the filter state and call the onChange function if it exists
    // if false we remove the name from the filter state and call the onChange function if it exists, if the filter is not required
    else {
      if (value) {
        if (!date) {
          newState = { [name]: value };
          setSelectedItems(newState);
          onChange && onChange(newState);
        } else {
          newState = { [name]: date };
          setSelectedItems(newState);
          onChange && onChange(newState);
        }
      } else {
        !required && setSelectedItems(null);
        !required && onChange && onChange(null);
      }
    }
  };

  const handleSingleDateChange = (name: string, value: Date) => {
    if (multiple) {
      const newState = { ...selectedItems };
      newState[name] = value;

      setSelectedItems(newState);
      onChange && onChange(newState);
    } else {
      const newState = { [name]: value };

      setSelectedItems(newState as FilterState);
      onChange && onChange(newState as FilterState);
    }
    setCachedDates((prev) => ({ ...prev, [name]: value }));
  };

  const handleDateChangeRange = (name: string, value: Date, position: "from" | "to") => {
    const newValue = {};
    if (position === "from") {
      const to = (cachedDates?.[name] as DateRange)?.to;
      newValue["to"] = value > to ? value : (cachedDates?.[name] as DateRange)?.to || value;
      newValue["from"] = value;
    } else {
      newValue["from"] = (cachedDates?.[name] as DateRange)?.from || new Date();
      newValue["to"] = value > newValue["from"] ? value : newValue["from"];
    }
    if (multiple) {
      const newState = { ...selectedItems };

      newState[name] = { ...newValue } as DateRange;

      setSelectedItems(newState);
      setCachedDates((prev) => ({ ...prev, [name]: newState[name] as DateRange }));
      onChange && onChange(newState);
    } else {
      const newState = { [name]: newValue };
      setSelectedItems(newState as FilterState);
      setCachedDates((prev) => ({ ...prev, [name]: newState[name] as DateRange }));
      onChange && onChange(newState as FilterState);
    }
  };

  useEffect(() => {
    const hasUniqueNames = items.every((item) => items.filter((i) => i.name === item.name).length === 1);
    if (!hasUniqueNames) {
      throw new Error("Filter items must have unique names");
    }
    setSelectedItems(predefinedValues || null);
  }, [predefinedValues, items]);

  return {
    selectedItems,
    selectedDateOptions,
    cachedDates,
    handleSelectionChange,
    handleDateChangeRange,
    handleSingleDateChange,
  };
};
