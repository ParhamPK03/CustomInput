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

  return <div></div>;
}

export default Input;
