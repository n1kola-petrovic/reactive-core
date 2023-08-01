import { ActivityIndicator } from "react-native";

import { LoaderProps } from "./Loader.types";
export const Loader = ({ isLoading, color, size }: LoaderProps) => {
  return <ActivityIndicator animating={isLoading} color={color} size={size} />;
};
