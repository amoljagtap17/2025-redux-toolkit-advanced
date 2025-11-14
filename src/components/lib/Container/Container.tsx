import type { ReactNode } from "react";
import styles from "./Container.module.css";

interface ContainerProps {
  children: ReactNode;
  size?: "small" | "medium" | "large" | "full";
  flex?: boolean;
  direction?: "row" | "column";
  justify?: "between";
  align?: "center";
  gap?: boolean;
  className?: string;
}

export function Container({
  children,
  size = "medium",
  flex = false,
  direction = "column",
  justify,
  align,
  gap = false,
  className = "",
}: ContainerProps) {
  const containerClass = [
    styles.container,
    styles[size],
    flex && styles.flex,
    flex && direction === "row" && styles.flexRow,
    flex && direction === "column" && styles.flexColumn,
    justify === "between" && styles.justifyBetween,
    align === "center" && styles.alignCenter,
    gap && styles.gap,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <div className={containerClass}>{children}</div>;
}
