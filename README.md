# reactive-core

A batteries-included core library and boilerplate for React Native + Expo apps. It bundles a Redux store with persistence, a theming + class-based styling system, and a set of cross-platform components (basic primitives, common UI, complex widgets) so you can ship screens fast without reassembling the same plumbing on every project.

> Status: not yet published to npm. Use it via a local path, a tarball, or by installing it directly from a git URL until a release is cut.

## Highlights

- **Single `<Bootstrap>` setup** – wraps your app with the Redux store, persist gate, action sheet provider, style provider, safe-area provider, and toast host in one component.
- **Class-name styling** – Tailwind-flavoured `classNames={[...]}` props on every component, with dynamic value syntax (`p-{12}`, `bgColor-{#fff}`).
- **Theming** – swap themes at runtime (`useTheme().setTheme("dark")`), define your own palettes, and consume theme values from any component.
- **Form Builder** – declare a form as data, get validation, error states, conditional visibility/disabled, and submit handling for free.
- **Cross-platform** – web/native variants are resolved automatically (`*.web.tsx`, `*.android.tsx`, etc.).
- **Hooks for the common stuff** – `useRequest` for fetch + polling + auto-fetch, `useFilePicker` for document picking, `useAlert` for toast-style alerts, `useSafeArea`, `useWindowSize`, …

## Requirements

Peer dependencies the library expects in your app:

- `expo` 49.x
- `react` 18.x
- `react-dom` 18.x
- `react-native` 0.72.x

It also relies on `@reduxjs/toolkit`, `react-redux`, `redux-persist`, `@react-native-async-storage/async-storage`, `@expo/react-native-action-sheet`, `react-native-safe-area-context`, `react-native-screens`, `react-native-toast-message`, `expo-font`, `expo-document-picker`, `@react-native-community/datetimepicker`, and `moment`. Most of these are declared as direct dependencies of `reactive-core` and will be installed transitively, but make sure your Expo SDK / React Native versions line up with the peer ranges above.

## Installation

The package isn't on npm yet. Pick whichever flow fits your workflow:

```bash
# from a local checkout
npm install /absolute/path/to/reactive-core

# from a packed tarball
cd reactive-core && npm run build && npm pack
cd ../your-app && npm install ../reactive-core/reactive-core-1.0.0.tgz

# directly from a git URL
npm install git+https://github.com/n1kola-petrovic/reactive-core.git
```

Once published, this will simply be:

```bash
npm install reactive-core
```

## Quick start

Wrap your app in `<Bootstrap>` once, at the root:

```tsx
// App.tsx
import { Bootstrap } from "reactive-core";
import * as SplashScreen from "expo-splash-screen";

import Container from "./src/Container";
import AuthReducer from "./src/store/auth/AuthReducer";

SplashScreen.preventAutoHideAsync();

export default function App() {
  return (
    <Bootstrap
      onLoad={SplashScreen.hideAsync}
      reducers={{ auth: AuthReducer }}
      dateTime={{ dateFormat: "DD.MM.YYYY" }}
    >
      <Container />
    </Bootstrap>
  );
}
```

That single component sets up the Redux store, hydrates persisted state, loads default fonts (Roboto + Material Icons), registers your themes and date formats, and renders the toast / action-sheet / safe-area providers.

### `<Bootstrap>` props

| Prop       | Type                                       | Description                                                                 |
| ---------- | ------------------------------------------ | --------------------------------------------------------------------------- |
| `onLoad`   | `() => void`                               | Called once everything is loaded — typical place for `SplashScreen.hideAsync`. |
| `reducers` | `{ [key: string]: Reducer }`               | Your app's slice reducers. Combined with the built-in `theme` and `dateTime` slices. |
| `fonts`    | `IFontLoad`                                | Extra fonts to load via `expo-font` in addition to the system ones.         |
| `themes`   | `{ initial?: string; options?: ITheme[] }` | Themes available to `useTheme()`, plus the key of the initial active theme. |
| `dateTime` | `{ dateFormat?; timeFormat?; dateTimeFormat? }` | Default `moment` format strings used by the date-time picker.            |
| `classes`  | `ClassGroupType<any>`                      | Custom class groups merged on top of the built-in ones (see Styling).       |

## Styling

Every component accepts a `classNames` array. The built-in class groups cover spacing (`p`, `pt`, `mh`, …), flex (`dFlex`, `flexRow`, `alignItemsCenter`, `justifyContentSpaceBetween`, `flex1`, `gap4`, …), color (`bgNeutralLighterLight`, `colorInfoDark`, …), borders/shadows, dimensions, position, typography (`h1`, `b1Regular`, `b1Bold`, `underline`), and component-specific groups for `Button`, `ButtonIcon`, `Chip`, `FormControl`, and `Input`.

Two flavours of classes:

- **Static** – just a name: `"flex1"`, `"alignItemsCenter"`, `"bgNeutralLighterLight"`.
- **Dynamic** – a name plus a value in curly braces: `"p-{12}"`, `"mb-{4}"`, `"h-{50}"`, `"w-{60}"`, `"bgColor-{#FF6600}"`, `"color-{white}"`, `"flex-{0.33}"`, `"br-{6}"` (border radius), `"bw-{2}"` (border width).

Supported dynamic prefixes: `p`, `pt`, `pr`, `pl`, `pb`, `ph`, `pv`, `m`, `mt`, `mr`, `ml`, `mb`, `mh`, `mv`, `color`, `bgColor`, `h`, `w`, `maxW`, `maxH`, `minW`, `minH`, `flex`, `grow`, `shrink`, `gap`, `rowGap`, `br`, `bw`, `opacity`, `top`, `right`, `left`, `bottom`.

```tsx
import { Div, Paragraph, Button } from "reactive-core";

<Div classNames={["dFlex", "flexRow", "alignItemsCenter", "gap4", "p-{12}"]}>
  <Paragraph classNames={["b1Bold", "color-{#333}"]}>Hello</Paragraph>
  <Button title="OK" classNames={["btnPrimary", "btnSmall"]} />
</Div>;
```

### Custom class groups

Pass your own classes through `Bootstrap`'s `classes` prop. Static objects or theme-aware functions are both supported:

```tsx
<Bootstrap
  classes={{
    cardShadow: { shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
    brandBg: (theme) => ({ backgroundColor: theme.colors.primary.main }),
  }}
>
  ...
</Bootstrap>
```

Then `classNames={["cardShadow", "brandBg"]}` works on any component.

## Theming

```tsx
import { useTheme, ITheme } from "reactive-core";

const { theme, setTheme, setThemes } = useTheme();
// theme.colors.primary.main, theme.fonts.primary.bold, theme.grid.breakPoints.m
```

Provide themes at boot time:

```tsx
const dark: ITheme = {
  title: "Dark",
  key: "dark",
  fonts: { /* … */ },
  colors: { /* … */ },
  grid: { /* … */ },
};

<Bootstrap themes={{ initial: "dark", options: [dark, light] }}>…</Bootstrap>;
```

Switch at runtime with `setTheme("dark")`. The active theme is persisted via `redux-persist`, so it survives reloads.

## Components

### Basic primitives

`Div`, `Paragraph`, `H1`–`H6`, `Label`, `Input`, `Icon`, `Toggle`, `Touchable`, `KeyboardAwareArea`, `Loader`. All accept `classNames`. `Icon` ships with a curated set of Material Icon names and three variants (`outlined`, `rounded`, `sharp`).

### Common components

`Button`, `ButtonIcon`, `Chip`, `Form`, `FormInput`, `SearchInput`, `PasswordInput`, `Header`, `SafeArea` (+ `SafeAreaProvider`, `useSafeArea`), `ActionSheetModal`, `Accordion`.

```tsx
<Header
  left={<Icon name="arrow_back_ios" size={24} color="gray" />}
  center="Home Screen"
  right={<Button classNames={["btnXSmall", "btnNeutralLighter"]} title="Upload" />}
/>
```

### Complex components

- **`Alert`** via `useAlert()` – `success`, `warning`, `danger`, `info` toast helpers built on `react-native-toast-message`.
- **`DateTimePicker`** – cross-platform date/time/datetime input.
- **`Dropdown`** – typed `IOption<T>` list with field, list, and "no results" sub-views.
- **`Filter`** – multi-/single-select filter with optional date pickers per item.
- **`FormBuilder`** – declarative forms (see below).

### Form Builder

```tsx
import {
  FormBuilder,
  FormBuilderType,
  FormBuilderValidator,
} from "reactive-core";

interface SignUp {
  email: string;
  password: string;
  age: number | undefined;
}

const form: FormBuilderType<SignUp> = {
  email: {
    type: "input",
    name: "email",
    defaultValue: "",
    label: "Email",
    required: true,
    validators: [FormBuilderValidator.required(), FormBuilderValidator.email()],
  },
  password: {
    type: "password",
    name: "password",
    defaultValue: "",
    label: "Password",
    required: true,
    validators: [FormBuilderValidator.required(), FormBuilderValidator.minChar(8)],
  },
  age: {
    type: "input",
    name: "age",
    defaultValue: undefined,
    label: "Age",
    validators: [FormBuilderValidator.numericOnly()],
  },
};

export default function SignUpScreen() {
  return (
    <FormBuilder
      form={form}
      submitText="Create account"
      onSubmit={(values) => console.log(values)}
    />
  );
}
```

Built-in validators: `required`, `email`, `password`, `regex`, `minChar`, `maxChar`, `charLength`, `alphaOnly`, `numericOnly`, `customValidator`. Each control supports `disabledIf`, `visibleIf`, `parseOnSubmit`, and per-state class overrides (`validClassNames`, `invalidClassNames`).

## Hooks

### `useRequest`

A small request wrapper with loading/data/error state, optional polling, optional auto-fetch on mount.

```tsx
import { useRequest } from "reactive-core";

const fetchUser = async (id: string) => fetch(`/api/users/${id}`).then((r) => r.json());

function UserScreen({ id }: { id: string }) {
  const { loading, data, error, execute } = useRequest(fetchUser, {
    autoFetch: true,
    initialPayload: id,
    pollInterval: 30_000,
    onCompleted: (user) => console.log("loaded", user),
  });
  // …
}
```

### `useFilePicker`

```tsx
import { useFilePicker } from "reactive-core";

const { selectedFiles, pickDocument, removeFiles } = useFilePicker({
  type: "application/pdf",
  multiple: false,
  maxFileSizeInMB: 10,
});

<Button title="Pick a file" onPress={() => pickDocument((file) => upload(file))} />;
```

### `useAlert`

```tsx
const { success, danger, warning, info } = useAlert();
success({ title: "Saved", message: "Your changes are live." });
danger({ message: "Something went wrong." });
```

### State helpers

`useAppDispatch`, `useAppSelector`, `useSelector`, `Storage` (re-export of `AsyncStorage`), `createPersistReducer`, `initReducer` (re-export of `createSlice`), and types `AppState`, `AppDispatch`, `AppSelector`, `PersistConfig`, `PayloadAction`, `StoreReducer`. Define a slice the standard Redux Toolkit way and pass its reducer to `Bootstrap`:

```ts
import {
  PayloadAction,
  PersistConfig,
  Storage,
  createPersistReducer,
  initReducer,
} from "reactive-core";

interface AuthState {
  user: string | null;
}

const slice = initReducer({
  name: "auth",
  initialState: { user: null } as AuthState,
  reducers: {
    setUser: (state, action: PayloadAction<string | null>) => {
      state.user = action.payload;
    },
  },
});

export const authActions = slice.actions;

const persistConfig: PersistConfig<AuthState> = { key: "auth", storage: Storage };
export default createPersistReducer(persistConfig, slice.reducer);
```

## Project layout for components/modules

The library distinguishes two folder kinds:

- **`components/`** – project-aware shared UI that may compose other parts of the library.
- **`modules/`** – self-contained pieces that depend only on React/React Native (closer in spirit to npm packages).

A typical folder follows this convention (all parts optional except `index.ts`):

```
my-thing/
├── index.ts            # public exports (required)
├── MyThing.tsx         # main component (optional)
├── MyThing.web.tsx     # web override (optional)
├── MyThing.android.tsx # android override (optional)
├── MyThing.types.ts    # types (optional)
├── useMyThing.ts       # hook(s) (optional)
└── lib/                # helpers, classes, calculations (non-React allowed)
```

## Example app

A working Expo example lives in `example/`:

```bash
cd example
npm install
npm run ios      # or: npm run android | npm run web
```

The example aliases `@reactive-core` to `../src` (see `babel.config.js` and `tsconfig.json`) so changes to the library hot-reload directly.

## Releasing

```bash
# bump version in package.json + package-lock.json
npm run build
npm publish
```

`npm run build` is wired to `expo-module build`; `prepublishOnly` runs `expo-module prepublishOnly` automatically.

## License

MIT
