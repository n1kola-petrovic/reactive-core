import React from "react";

import { PropsWithClassNames } from "../../../structure";

export interface LabelProps extends React.PropsWithChildren, PropsWithClassNames {
  color?: string;
  type?: "l1Bold" | "l1Regular" | "l2Bold" | "l2Regular" | "l3Regular" | "l3Bold";
}
