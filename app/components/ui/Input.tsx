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
