import { useSafeAreaInsets } from "react-native-safe-area-context";

export function useSafeArea() {
  const edges = useSafeAreaInsets();
  return edges;
}
