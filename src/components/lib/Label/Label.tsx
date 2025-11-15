import type { ReactNode } from "react";
import styles from "./Label.module.css";

interface LabelProps {
  children: ReactNode;
  htmlFor: string;
  size?: "small" | "medium" | "large";
  color?: "primary" | "secondary" | "dark";
  className?: string;
}

export function Label({
  children,
  htmlFor,
  size = "medium",
  color = "dark",
  className = "",
}: LabelProps) {
  const labelClass =
    `${styles.label} ${styles[size]} ${styles[color]} ${className}`.trim();

  return (
    <label htmlFor={htmlFor} className={labelClass}>
      {children}
    </label>
  );
}
