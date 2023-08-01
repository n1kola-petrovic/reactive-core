import { useEffect, useState } from "react";

import { IOption } from "./Dropdown.types";
import { View } from "react-native";

export function useDropdown<T>(
  onSelect: (selected: IOption<T> | undefined) => void,
  selected: IOption<T> | undefined | null,
  options: IOption<T>[],
  dropdownRef: React.RefObject<View>,
) {
  //Handling show of options
  const [isVisible, setIsVisible] = useState<boolean>(false);

  //Handling select of option
  const onSelectOption = (selectedValue: any) => {
    if (!selectedValue) return;
    onSelect(JSON.parse(selectedValue));
    setIsVisible(false);
  };

  // Handling remove of selected option
  const onRemove = () => {
    onSelect(undefined);
  };
  const [dropdownDimensions, setDropdownDimensions] = useState({
    top: 0,
    left: 0,
    width: 0,
  });

  return {
    isVisible,
    onSelectOption,
    onRemove,
    showList: () => {
      dropdownRef.current?.measure((_fx, _fy, _w, h, _px, py) => {
        setDropdownDimensions({
          ...dropdownDimensions,
          top: py + h,
          left: _px,
        });
      });
      setTimeout(() => setIsVisible(true), 100);
    },
    hideList: () => {
      setIsVisible(false);
    },
    dropdownDimensions,
    setDropdownDimensions,
  };
}
