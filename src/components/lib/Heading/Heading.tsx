import type { ReactNode } from "react";
import styles from "./Heading.module.css";

interface HeadingProps {
  children: ReactNode;
  level: 1 | 2 | 3 | 4 | 5 | 6;
  color?: "primary" | "dark" | "secondary";
  className?: string;
}

export function Heading({
  children,
  level,
  color = "dark",
  className = "",
}: HeadingProps) {
  const headingClass = `${styles.heading} ${styles[`h${level}`]} ${
    styles[color]
  } ${className}`.trim();

  switch (level) {
    case 1:
      return <h1 className={headingClass}>{children}</h1>;
    case 2:
      return <h2 className={headingClass}>{children}</h2>;
    case 3:
      return <h3 className={headingClass}>{children}</h3>;
    case 4:
      return <h4 className={headingClass}>{children}</h4>;
    case 5:
      return <h5 className={headingClass}>{children}</h5>;
    case 6:
      return <h6 className={headingClass}>{children}</h6>;
    default:
      return <h1 className={headingClass}>{children}</h1>;
  }
}
