import { SafeAreaView } from "react-native-safe-area-context";
import { SafeAreaProps } from "./SafeArea.types";
import { useClassNames } from "../../../structure";

export default function SafeArea({ children, classNames }: SafeAreaProps) {
  const style = useClassNames(classNames)
  return <SafeAreaView style={style}>{children}</SafeAreaView>;
}
