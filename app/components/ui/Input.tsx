"use client";

import React from "react";

/* ---------------------------------- Types --------------------------------- */

export type InputSize = "sm" | "md" | "lg";

export interface InputClassNames {
  root?: string;
  label?: string;
  inputWrapper?: string;
  input?: string;
  beforeIcon?: string;
  afterIcon?: string;
  errorMessage?: string;
  helperText?: string;
}

export interface InputStyles {
  root?: React.CSSProperties;
  label?: React.CSSProperties;
  inputWrapper?: React.CSSProperties;
  input?: React.CSSProperties;
  beforeIcon?: React.CSSProperties;
  afterIcon?: React.CSSProperties;
  errorMessage?: React.CSSProperties;
  helperText?: React.CSSProperties;
}

export interface InputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size" | "className" | "style"
> {
  label?: string;
  error?: string;
  helperText?: string;
  beforeIcon?: React.ReactNode;
  afterIcon?: React.ReactNode;
  size?: InputSize;
  isRequired?: boolean;
  classNames?: InputClassNames;
  styles?: InputStyles;
  ref?: React.Ref<HTMLInputElement>;
}

/* -------------------------------- Component ------------------------------- */
const sizeClasses: Record<InputSize, string> = {
  sm: "h-8 px-2.5 text-sm",
  md: "h-10 px-3.5 text-sm",
  lg: "h-12 px-4 text-base",
};

const baseInputClasses =
  "w-full rounded-lg border bg-white text-gray-900 placeholder:text-gray-400 " +
  "transition-colors duration-200 outline-none " +
  "disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400 " +
  "focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500";

const errorInputClasses =
  "border-red-500 focus:border-red-500 focus:ring-red-500/20";

const normalInputClasses = "border-gray-300 hover:border-gray-400";

export function Input({
  label,
  error,
  helperText,
  beforeIcon,
  afterIcon,
  size = "md",
  isRequired = false,
  classNames = {},
  styles = {},
  ref,
  id,
  disabled,
  ...restProps
}: InputProps) {
  const inputId = id || restProps.name || undefined;

  const hasError = Boolean(error);

  return (
    <div
      className={`flex flex-col gap-1.5 ${classNames.root ?? ""}`}
      style={styles.root}
    >
      {/* Label */}
      {label && (
        <label
          htmlFor={inputId}
          className={`text-sm font-medium text-gray-700 ${classNames.label ?? ""}`}
          style={styles.label}
        >
          {label}
          {isRequired && <span className="ml-0.5 text-red-500">*</span>}
        </label>
      )}

      {/* Input Wrapper */}
      <div
        className={`relative flex items-center ${classNames.inputWrapper ?? ""}`}
        style={styles.inputWrapper}
      >
        {/* Before Icon */}
        {beforeIcon && (
          <span
            className={`pointer-events-none absolute left-3 flex items-center text-gray-400 ${classNames.beforeIcon ?? ""}`}
            style={styles.beforeIcon}
          >
            {beforeIcon}
          </span>
        )}

        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          aria-invalid={hasError}
          aria-required={isRequired}
          className={[
            baseInputClasses,
            sizeClasses[size],
            hasError ? errorInputClasses : normalInputClasses,
            beforeIcon ? "pl-9" : "",
            afterIcon ? "pr-9" : "",
            classNames.input ?? "",
          ]
            .filter(Boolean)
            .join(" ")}
          style={styles.input}
          {...restProps}
        />

        {/* After Icon */}
        {afterIcon && (
          <span
            className={`pointer-events-none absolute right-3 flex items-center text-gray-400 ${classNames.afterIcon ?? ""}`}
            style={styles.afterIcon}
          >
            {afterIcon}
          </span>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <p
          className={`text-xs text-red-500 ${classNames.errorMessage ?? ""}`}
          style={styles.errorMessage}
          role="alert"
        >
          {error}
        </p>
      )}

      {/* Helper Text (only when no error) */}
      {!error && helperText && (
        <p
          className={`text-xs text-gray-500 ${classNames.helperText ?? ""}`}
          style={styles.helperText}
        >
          {helperText}
        </p>
      )}
    </div>
  );
}

export default Input;
