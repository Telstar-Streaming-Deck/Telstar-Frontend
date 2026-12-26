"use client";
import type { ButtonHTMLAttributes } from "react";
import { useDebounce } from "@/hooks/useDebounce";

interface AuthButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isValid?: boolean;
  isLoading?: boolean;
}

export default function AuthButton({
  children,
  isValid = true,
  isLoading = false,
  disabled,
  onClick,
  className = "",
  ...props
}: AuthButtonProps) {
  const canClick = useDebounce();
  return (
    <button
      disabled={isLoading || disabled}
      onClick={(e) => {
        if (!canClick()) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
      }}
      className={`
        h-11 w-full rounded-xl text-base font-medium text-text-primary
        transition-all duration-150 ease-out
        cursor-pointer enabled:active:scale-[0.96] enabled:active:brightness-90
        motion-reduce:transition-none motion-reduce:enabled:active:scale-100
        disabled:cursor-not-allowed
        ${isValid ? "bg-btn-bg-fill" : "bg-btn-bg-empty"}
        ${className}
      `}
      {...props}
    >
      {isLoading ? (
        <span className="mx-auto block h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
      ) : (
        children
      )}
    </button>
  );
}
