"use client";

import type { InputHTMLAttributes, ReactNode } from "react";

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  label?: string;
  error?: string;
  invalid?: boolean;
  helperText?: string;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  className?: string;
  rightElement?: ReactNode;
};

export default function Input({
  label,
  error,
  invalid = false,
  helperText,
  size = "md",
  fullWidth = true,
  className = "",
  rightElement,
  disabled,
  ...props
}: InputProps) {
  const sizes = {
    sm: "h-9 px-3 text-xs sm:text-sm",
    md: "h-11 px-3 sm:px-4 text-sm",
    lg: "h-12 px-4 text-sm sm:text-base",
  };

  const hasError = invalid || !!error;

  return (
    <div className={`min-w-0 ${fullWidth ? "w-full" : "w-fit"}`}>
      {label && (
        <label className="mb-2 block text-sm font-medium text-text-primary sm:text-base">
          {label}
        </label>
      )}

      <div className="relative w-full">
        <input
          disabled={disabled}
          aria-invalid={hasError}
          className={`
            ${fullWidth ? "w-full" : "w-auto"}
            ${sizes[size]}
            rounded-xl border bg-input-bg
            text-text-primary placeholder:text-text-secondary
            outline-none
            disabled:cursor-not-allowed disabled:opacity-50
            ${
              hasError
                ? "border-error focus:border-error"
                : "border-input-border"
            }
            ${rightElement ? "pr-11" : ""}
            ${className}
          `}
          {...props}
        />

        {rightElement && (
          <div className="absolute inset-y-0 right-3 flex items-center">
            {rightElement}
          </div>
        )}
      </div>

      {error && <p className="mt-1.5 text-xs text-error sm:text-sm">{error}</p>}

      {!error && helperText && (
        <p className="mt-1.5 text-xs text-text-secondary">{helperText}</p>
      )}
    </div>
  );
}
