import { type HTMLAttributes } from "react";

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  size?: "default" | "wide" | "narrow";
};

const sizes = {
  default: "max-w-6xl",
  wide: "max-w-7xl",
  narrow: "max-w-4xl",
};

export function Container({
  className = "",
  size = "default",
  ...props
}: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full ${sizes[size]} px-6 sm:px-8 lg:px-10 ${className}`}
      {...props}
    />
  );
}
