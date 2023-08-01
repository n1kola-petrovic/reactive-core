import { IFontLoad } from "./Font.types";
import { useFonts } from "expo-font";

export function useLoadFont(fonts: IFontLoad) {
  const [fontsLoaded, error] = useFonts(fonts);
  return { loading: !fontsLoaded };
}
