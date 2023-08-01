import { store } from "../../../store";
import { LoadThemeProps } from "../Theme.types";
import { themeActions } from "../ThemeReducer";

export default function loadThemes({ initial, options }: LoadThemeProps) {
  if (options && options.length) {
    store.dispatch(themeActions.setThemes(options));
  }
  const currentActiveTheme = store.getState().theme?.active;
  if (initial && !currentActiveTheme) {
    store.dispatch(themeActions.setActiveTheme(initial));
  }
}
