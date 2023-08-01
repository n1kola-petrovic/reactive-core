import { useActionSheet } from "@expo/react-native-action-sheet";

import { ActionSheetModalProps } from "./ActionSheetModal.types";

export const useActionSheetModal = ({ title, message, options }: ActionSheetModalProps) => {
  const { showActionSheetWithOptions } = useActionSheet();
  const optionsWithCancel = [...options, { title: "Cancel", onPress: () => {} }];
  const show = () => {
    showActionSheetWithOptions(
      {
        options: optionsWithCancel.map((option) => option.title),
        cancelButtonIndex: optionsWithCancel.length - 1,
        destructiveButtonIndex: optionsWithCancel
          .map((option, index) => (option.isDestructive ? index : undefined))
          .filter((item): item is number => typeof item === "number"),
      },
      (selectedIndex?: number) => {
        if (selectedIndex === undefined) return;
        optionsWithCancel[selectedIndex].onPress();
      },
    );
  };

  return {
    show,
  };
};
