import React from "react";
import { SystemFonts, store, persistor, loadFonts, loadReducers, loadThemes } from "../structure";
import { UseBootstrapProps } from "./Bootstrap.types";
import { loadDateTimeFormats } from "../components";

function useBootstrap({ onLoad, fonts = {}, reducers = {}, themes = {}, dateTime = {} }: UseBootstrapProps) {
  const [appLoaded, setAppLoaded] = React.useState(false);
  React.useEffect(() => {
    const loadApp = async () => {
      try {
        await loadFonts({
          ...SystemFonts,
          ...fonts,
        });
        loadReducers(reducers);
        loadThemes(themes);
        loadDateTimeFormats(dateTime);
      } catch (error) {
        console.log(error);
      } finally {
        setAppLoaded(true);
        if (onLoad) onLoad();
      }
    };
    loadApp();
  }, []);

  return { isLoading: !appLoaded, store, persistor };
}

export { useBootstrap };
