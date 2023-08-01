import { PayloadAction, createPersistReducer, initReducer, PersistConfig, Storage } from "@reactive-core";

export interface AuthState {
  user: string | null;
}

const initialState: AuthState = {
  user: null,
};

const authSlice = initReducer({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state: AuthState, action: PayloadAction<string | null>) => {
      state.user = action.payload;
    },
  },
});

const persistConfig: PersistConfig<AuthState> = {
  key: "auth",
  storage: Storage,
};

export const authActions = authSlice.actions;

export default createPersistReducer(persistConfig, authSlice.reducer);
