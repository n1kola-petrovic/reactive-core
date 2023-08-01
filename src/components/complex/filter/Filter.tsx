import { Fragment, forwardRef, useCallback } from "react";
import { View } from "react-native";

import { DateRange, FilterItem, FilterProps } from "./Filter.types";
import { FilterHeader } from "./components/FilterHeader";
import { useFilter } from "./useFilter";
import { useToggleFilter } from "./useToggleFilter";
import { Div } from "../../basic";
import { Accordion, Chip } from "../../common";
import { DateTimePicker } from "../date-time-picker";

export const Filter = forwardRef<View, FilterProps>(
  (
    {
      name,
      items,
      required,
      multiple,
      defaultActive = true,
      predefinedValues,
      classNames,
      headerComponent,
      headerContainerStyle,
      labelStyle,
      onChange,
      onClose,
      onOpen,
      onActivityChange,
    }: FilterProps,
    ref,
  ) => {
    const {
      selectedItems,
      cachedDates,
      selectedDateOptions,
      handleSelectionChange,
      handleDateChangeRange,
      handleSingleDateChange,
    } = useFilter({
      items,
      required,
      multiple,
      predefinedValues,
      onChange,
    });

    const { handleClose, handleOpen, rotateAnim, isActive, handleActivityChange } = useToggleFilter({
      onClose,
      onOpen,
      defaultActive,
      onActivityChange,
    });

    const isSelected = useCallback(
      (name: string) => {
        if (selectedItems) {
          return Object.keys(selectedItems).includes(name) || selectedDateOptions.includes(name);
        }
        return false;
      },
      [selectedItems],
    );

    const startDate = useCallback(
      (name: string, type: "single" | "range") => {
        if (selectedItems && selectedItems?.[name]) {
          if (type === "single") {
            return selectedItems[name];
          } else {
            return (selectedItems[name] as DateRange)?.from;
          }
        } else if (cachedDates && cachedDates?.[name]) {
          if (type === "single") {
            return cachedDates[name];
          } else {
            return (cachedDates[name] as DateRange)?.from;
          }
        }
        return new Date();
      },
      [selectedItems, cachedDates],
    );

    const endDate = useCallback(
      (name: string) => {
        if (selectedItems && selectedItems?.[name]) {
          return (selectedItems[name] as DateRange)?.to;
        } else if (cachedDates && cachedDates?.[name]) {
          return (cachedDates[name] as DateRange)?.to;
        }
        return new Date();
      },
      [selectedItems, cachedDates],
    );

    return (
      <Accordion
        ref={ref}
        label={name}
        classNames={classNames || ["rounded", "ph8", "pv4", "pb-{8}"]}
        headerComponent={
          headerComponent || (
            <FilterHeader
              isActive={isActive}
              setIsActive={handleActivityChange}
              label={name}
              rotateAnim={rotateAnim}
              labelStyle={labelStyle}
              headerContainerStyle={headerContainerStyle}
            />
          )
        }
        headerContainerStyle={headerContainerStyle}
        onClose={handleClose}
        onOpen={handleOpen}
      >
        {items.map((item: FilterItem, index: number) => {
          const { name, label, classNames, disabled, date } = item;

          return (
            <Fragment key={index}>
              <Chip
                noFocus
                disabled={disabled}
                classNames={["bgTransparent"].concat(classNames || []).concat(disabled ? ["opacity-{0.5}"] : [])}
                type={multiple ? "checkbox" : "radio"}
                title={label}
                value={isSelected(name)}
                onPress={(value) => {
                  if (disabled) return;
                  if (date) {
                    if (date === "single") {
                      handleSelectionChange(name, value, cachedDates?.[name] || new Date());
                    } else if (date === "range") {
                      handleSelectionChange(name, value, cachedDates?.[name] || { from: new Date(), to: new Date() });
                    }
                  } else handleSelectionChange(name, value);
                }}
              />
              {date === "single" && isSelected(name) && !disabled ? (
                <Div classNames={[]}>
                  <DateTimePicker
                    label="From"
                    mode="date"
                    value={startDate(name, "single") as Date}
                    onChange={(date) => {
                      handleSingleDateChange(name, date);
                    }}
                  />
                </Div>
              ) : date === "range" && isSelected(name) && !disabled ? (
                <Div classNames={["gap8", "ph8", "mb-{4}", "gap-{10}"]}>
                  <DateTimePicker
                    label="From"
                    mode="date"
                    value={startDate(name, "range") as Date}
                    onChange={(date) => {
                      handleDateChangeRange(name, date, "from");
                    }}
                  />
                  <DateTimePicker
                    label="To"
                    minDate={startDate(name, "range") as Date}
                    mode="date"
                    value={endDate(name)}
                    onChange={(date) => {
                      handleDateChangeRange(name, date, "to");
                    }}
                  />
                </Div>
              ) : null}
            </Fragment>
          );
        })}
      </Accordion>
    );
  },
);
