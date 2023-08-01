import React from "react";
import { ViewProps } from "react-native";

import { PropsWithClassNames } from "../../../structure";

export interface DivProps extends React.PropsWithChildren<Omit<ViewProps, "style">>, PropsWithClassNames {}
