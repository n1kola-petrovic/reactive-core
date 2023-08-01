import { useState, useCallback, useEffect, useRef } from "react";
import { Animated, UIManager, LayoutAnimation, Platform } from "react-native";

import { UseAccordionProps } from "./Accordion.types";

if (Platform.OS === "android") {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export const useAccordion = ({
  defaultOpen,
  onClose,
  onOpen,
  persistOpen = false,
  disabled = false,
  duration = 300,
}: UseAccordionProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen || false);
  const [isDirty, setIsDirty] = useState(false);

  const rotateAnim = useRef(new Animated.Value(isOpen ? 1 : 0)).current;

  useEffect(() => {
    if (disabled && isOpen) {
      setIsOpen(false);
    }
  }, [disabled, isOpen]);

  useEffect(() => {
    if (persistOpen) {
      setIsOpen(true);
    }
  }, [persistOpen]);

  const toggleAccordion = useCallback(() => {
    if (disabled || persistOpen) return;

    LayoutAnimation.configureNext(LayoutAnimation.create(duration, "linear", "opacity"));

    setIsOpen((val) => !val);
    if (!isDirty) setIsDirty(true);

    Animated.timing(rotateAnim, {
      toValue: isOpen ? 0 : 1,
      duration: duration || 300,
      useNativeDriver: true,
    }).start();
  }, [isOpen, disabled, rotateAnim]);

  useEffect(() => {
    if (isOpen) {
      isDirty && onOpen && onOpen();
    } else {
      isDirty && onClose && onClose();
    }
  }, [onOpen, onClose, isOpen, isDirty]);

  return { isOpen, toggleAccordion, rotateAnim };
};
