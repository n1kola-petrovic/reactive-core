import { Bootstrap } from "@reactive-core";
import * as SplashScreen from "expo-splash-screen";

import Container from "./src/Container";
import AuthReducer from "./src/store/auth/AuthReducer";

SplashScreen.preventAutoHideAsync();

export default function App() {
  return (
    <Bootstrap onLoad={SplashScreen.hideAsync} reducers={{ auth: AuthReducer }} dateTime={{ dateFormat: "DD.MM.YYYY" }}>
      <Container />
    </Bootstrap>
  );
}
