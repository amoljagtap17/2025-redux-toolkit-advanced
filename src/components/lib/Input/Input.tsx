import type { ChangeEvent } from "react";
import styles from "./Input.module.css";

interface InputProps {
  value: string;
  id: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  size?: "small" | "medium" | "large";
  error?: boolean;
  className?: string;
  type?: "text" | "email" | "password";
}

export function Input({
  value,
  id,
  onChange,
  placeholder,
  disabled = false,
  size = "medium",
  error = false,
  className = "",
  type = "text",
}: InputProps) {
  const inputClass = [
    styles.input,
    styles[size],
    error && styles.error,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={handleChange}
      placeholder={placeholder}
      disabled={disabled}
      className={inputClass}
    />
  );
}
