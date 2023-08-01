type ReactNativeStyles = { [key: string]: any };

export interface ExtractStyleResult {
  text: ReactNativeStyles;
  container: ReactNativeStyles;
}

export function extractTextStyles(styles: ReactNativeStyles): ExtractStyleResult {
  const textStyles: ReactNativeStyles = {};
  const containerStyles: ReactNativeStyles = {};

  for (const key in styles) {
    // Check if the style property contains 'fontSize', 'color', or other criteria for text styles
    if (styles[key] && (key.toLowerCase().includes("font") || key.toLowerCase().includes("text") || key === "color")) {
      textStyles[key] = styles[key];
    } else {
      containerStyles[key] = styles[key];
    }
  }

  return { text: textStyles, container: containerStyles };
}
