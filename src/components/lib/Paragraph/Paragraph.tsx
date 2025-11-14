import type { ReactNode } from "react";
import styles from "./Paragraph.module.css";

interface ParagraphProps {
  children: ReactNode;
  size?: "small" | "medium" | "large";
  weight?: "normal" | "bold" | "italic";
  color?: "primary" | "secondary" | "muted";
  className?: string;
}

export function Paragraph({
  children,
  size = "medium",
  weight = "normal",
  color = "primary",
  className = "",
}: ParagraphProps) {
  const paragraphClass =
    `${styles.paragraph} ${styles[size]} ${styles[weight]} ${styles[color]} ${className}`.trim();

  return <p className={paragraphClass}>{children}</p>;
}
