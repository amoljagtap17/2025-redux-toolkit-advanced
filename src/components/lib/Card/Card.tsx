import type { ReactNode } from "react";
import styles from "./Card.module.css";

interface CardProps {
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  size?: "small" | "medium" | "large";
  className?: string;
}

export function Card({
  children,
  header,
  footer,
  size = "medium",
  className = "",
}: CardProps) {
  const cardClass = `${styles.card} ${className}`.trim();
  const bodyClass = `${styles.body} ${styles[size]}`.trim();

  return (
    <div className={cardClass}>
      {header && <div className={styles.header}>{header}</div>}
      <div className={bodyClass}>{children}</div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </div>
  );
}
