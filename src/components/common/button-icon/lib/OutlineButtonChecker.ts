export const isOutlined = (classNames: string[]) =>
  (classNames.includes("btnOutlinePrimary") ||
    classNames.includes("btnOutlineSecondary") ||
    classNames.includes("btnOutlineNeutralLighter") ||
    classNames.includes("btnOutlineNeutralDarker") ||
    classNames.includes("btnOutlineSuccess") ||
    classNames.includes("btnOutlineWarning") ||
    classNames.includes("btnOutlineDanger") ||
    classNames.includes("btnOutlineInfo")) as boolean;
