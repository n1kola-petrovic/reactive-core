export interface IAction {
  title: string;
  onPress: () => void;
  isDestructive?: boolean;
  isDisabled?: boolean;
}
export interface ActionSheetModalProps {
  title?: string;
  message?: string;
  options: IAction[];
  tintColor?: string;
}
