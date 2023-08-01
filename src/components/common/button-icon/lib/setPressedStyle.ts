import { adjustColor } from "../../../../structure/layout/style/lib";

export const setPressedStyle = (defaultStyle) => ({
  ...defaultStyle,
  container: {
    ...defaultStyle.container,
    backgroundColor: adjustColor({
      hexColor:
        !defaultStyle.container.backgroundColor || defaultStyle.container.backgroundColor === "transparent"
          ? defaultStyle.text.color
          : defaultStyle.container.backgroundColor,
      shadeFactor: 0.9,
      tintFactor:
        !defaultStyle.container.backgroundColor || defaultStyle.container.backgroundColor === "transparent" ? 0.05 : 1,
    }),
    borderColor: adjustColor({
      hexColor:
        !defaultStyle.container.borderColor || defaultStyle.container.borderColor === "transparent"
          ? defaultStyle.text.color
          : defaultStyle.container.borderColor,
      shadeFactor: 0.9,
      tintFactor:
        !defaultStyle.container.borderColor || defaultStyle.container.borderColor === "transparent" ? 0.05 : 1,
    }),
  },
});
