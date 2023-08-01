import React from "react";

import { ButtonIconProps } from "./ButtonIcon.types";
import { isOutlined } from "./lib";
import { useClassNames } from "../../../structure";
import { adjustColor } from "../../../structure/layout/style/lib";
import Icon from "../../basic/icon/Icon.web";
import { Loader } from "../../basic/loader/Loader.web";

export default function ButtonIcon({
  classNames,
  icon,
  isLoading,
  onBlur,
  disabled,
  onFocus,
  onPress,
}: ButtonIconProps) {
  const style = useClassNames(
    classNames
      ? [
          "btnIcon",
          "btnIconPrimary",
          "btnIconSmall",
          ...classNames,
          disabled ? (isOutlined(classNames) ? "btnIconOutlineDisabled" : "btnIconDisabled") : "",
        ]
      : ["btnIcon", "btnIconPrimary", "btnIconMedium", disabled ? "btnIconDisabled" : ""],
  );
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <button
      onBlur={onBlur}
      disabled={disabled}
      onFocus={onFocus}
      onMouseOver={() => {
        setIsHovered(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
      }}
      onClick={onPress}
      style={{
        all: "unset",
        ...style,
        cursor: disabled ? "not-allowed" : "pointer",
        backgroundColor:
          isHovered && !disabled && !isLoading
            ? adjustColor({
                hexColor:
                  style?.backgroundColor && style.backgroundColor !== "transparent"
                    ? style?.backgroundColor
                    : style?.color || "transparent",
                shadeFactor: 0.9,
                tintFactor: style?.backgroundColor && style.backgroundColor !== "transparent" ? 1 : 0.05,
              })
            : style?.backgroundColor || style?.color || "transparent",
        position: "relative",
        color: isLoading ? "transparent" : style?.color,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: `50%`,
          width: "0px",
          height: "0px",
          top: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Loader color={style.color} size={style.fontSize as number} isLoading={!!isLoading} />
      </div>
      <Icon color={isLoading ? "transparent" : style?.color} size={style.fontSize as number} {...icon} />
    </button>
  );
}
