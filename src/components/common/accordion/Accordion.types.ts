import { ClassNames } from "../../../structure";
import { IconProps } from "../../basic";

/**
 * @param {boolean} defaultOpen - Optional initial state of the accordion (open).
 * @param {boolean} disabled - If true, the accordion cannot be opened.
 * @param {Function} onOpen - Callback triggered when the accordion opens.
 * @param {Function} onClose - Callback triggered when the accordion closes.
 * @param {boolean} persistOpen - If true, the accordion cannot be closed.
 * @param {number} duration - Duration of the animation.
 */

export type UseAccordionProps = {
  persistOpen?: boolean;
  disabled?: boolean;
  duration?: number;
  defaultOpen?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
};

type AccordionIconProps = Omit<IconProps, "name">;

/**
 * Accordion component for displaying collapsible content.
 * @param {React.ReactNode} children - Content to be displayed.
 * @param {React.ReactNode} headerComponent - Optional custom header component.
 * @param {boolean} persistOpen - If true, the accordion cannot be closed.
 * @param {string} label - Optional label for the default header.
 * @param {boolean} defaultOpen - Optional initial state of the accordion (open).
 * @param {boolean} disabled - If true, the accordion cannot be opened.
 * @param {Function} onOpen - Callback triggered when the accordion opens.
 * @param {Function} onClose - Callback triggered when the accordion closes.
 * @param {ClassNames} classNames - Optional styles for the accordion.
 * @param {ClassNames} headerContainerStyle - Optional styles for the header container.
 * @param {ClassNames} labelStyle - Optional styles for the label.
 * @param {AccordionIconProps} iconProps - Optional props for the icon.
 */
export type AccordionProps = {
  children: React.ReactNode;
  headerComponent?: React.ReactNode;
  persistOpen?: boolean;
  label?: string;
  defaultOpen?: boolean;
  disabled?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
  classNames?: ClassNames;
  headerContainerStyle?: ClassNames;
  labelStyle?: ClassNames;
  iconProps?: AccordionIconProps;
};
