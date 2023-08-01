import { useCallback, useRef, useState } from "react";
import { Animated } from "react-native";

type UseToggleFilterProps = {
  defaultActive: boolean;
  onActivityChange?: (isActive: boolean) => void;
  onClose?: () => void;
  onOpen?: () => void;
};

export const useToggleFilter = ({ onClose, onOpen, onActivityChange, defaultActive }: UseToggleFilterProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isActive, setIsActive] = useState(defaultActive);
  const rotateAnim = useRef(new Animated.Value(isOpen ? 1 : 0)).current;

  const handleOpen = useCallback(() => {
    setIsOpen(true);
    onOpen && onOpen();
    Animated.timing(rotateAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [onOpen]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    onClose && onClose();
    Animated.timing(rotateAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [onClose]);

  const handleActivityChange = (isActive: boolean) => {
    setIsActive(isActive);
    onActivityChange && onActivityChange(isActive);
  };

  return { isOpen, rotateAnim, handleOpen, handleClose, isActive, handleActivityChange };
};
