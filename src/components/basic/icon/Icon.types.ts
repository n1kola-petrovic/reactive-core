import { PropsWithClassNames } from "../../../structure";
import { Fonts } from "../../../structure/layout/font";

export interface IconProps extends PropsWithClassNames {
  name: IconName;
  color?: string;
  variant?: IconVariant;
  size?: number;
  onPress?: () => void;
  disabled?: boolean;
}

export type IconName =
  | "search"
  | "menu"
  | "home"
  | "check"
  | "check_circle"
  | "visibility"
  | "visibility_off"
  | "info"
  | "error"
  | "warning"
  | "cancel"
  | "check_box"
  | "check_box_outline_blank"
  | "radio_button_checked"
  | "radio_button_unchecked"
  | "arrow_back"
  | "arrow_back_ios"
  | "schedule"
  | "date_range"
  | "expand_more"
  | "expand_less"
  | "chevron_left"
  | "chevron_right"
  | "down"
  | "up"
  | "replace"
  | "filter"
  | "swap_vert"
  | "edit"
  | "autorenew"
  | "more_vert"
  | "description"
  | "inventory_2"
  | "person"
  | "account_circle"
  | "delete"
  | "send"
  | "document_scanner"
  | "upload_file"
  | "refresh";

export type IconVariant = "outlined" | "rounded" | "sharp";

export const IconVariantMap: { [key in IconVariant]: Fonts } = {
  outlined: Fonts.IconsOutline,
  rounded: Fonts.IconsRound,
  sharp: Fonts.IconsSharp,
};
