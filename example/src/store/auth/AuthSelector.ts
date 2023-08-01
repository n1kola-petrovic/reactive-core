import { AuthState } from "./AuthReducer";
import { AppState, useSelector, TypedUseSelectorHook } from "@reactive-core";

const useAuthSelector: TypedUseSelectorHook<{ auth: AuthState } & AppState> = useSelector;

export const useUser = () => useAuthSelector(({ auth }) => auth.user);
