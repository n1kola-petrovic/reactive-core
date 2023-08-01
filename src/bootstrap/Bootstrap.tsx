import { ActionSheetProvider } from "@expo/react-native-action-sheet";
import Toast from "react-native-toast-message";

import { SafeAreaProvider } from "./../components";
import { BootstrapProps } from "./Bootstrap.types";
import { useBootstrap } from "./useBootstrap";
import { useAlert } from "../components/complex/alert/useAlert";
import { StoreProvider, StorePersistGate, StyleProvider } from "../structure";
import { BaseClassGroup } from "../structure/layout/style/Style.types";

export default function Bootstrap({ fonts, children, onLoad, classes, reducers, themes, dateTime }: BootstrapProps) {
  const { toastConfig } = useAlert();
  const { isLoading, store, persistor } = useBootstrap({ onLoad, fonts, reducers, themes, dateTime });
  return isLoading ? null : (
    <StoreProvider store={store}>
      <StorePersistGate loading={null} persistor={persistor}>
        <ActionSheetProvider>
          <StyleProvider classGroups={{ ...BaseClassGroup, ...(classes || {}) }}>
            <SafeAreaProvider>{children}</SafeAreaProvider>
            <Toast config={toastConfig} />
          </StyleProvider>
        </ActionSheetProvider>
      </StorePersistGate>
    </StoreProvider>
  );
}
