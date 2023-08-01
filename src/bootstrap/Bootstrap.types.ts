import React from "react";
import { ClassGroupType, ITheme, StoreReducer, LoadThemeProps } from "../structure";
import { IFontLoad } from "../structure/layout/font/Font.types";
import { LoadDateFormatsProps } from "../components";

export interface BootstrapProps extends React.PropsWithChildren, BootstrapConfig {
  classes?: ClassGroupType<any>;
}

export interface UseBootstrapProps extends BootstrapConfig {}

interface BootstrapConfig {
  onLoad?: () => void;
  reducers?: { [key: string]: StoreReducer };
  fonts?: IFontLoad;
  dateTime?: LoadDateFormatsProps;
  themes?: LoadThemeProps;
}
