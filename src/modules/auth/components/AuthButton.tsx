import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  isValid?: boolean;
  isLoading?: boolean;
  fullWidth?: boolean;
};

export default function Button({
  children,
  isValid = false,
  isLoading = false,
  fullWidth = false,
  disabled,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const isDisabled = disabled || !isValid || isLoading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading}
      className={`
        flex items-center justify-center gap-2
        rounded-xl px-5 py-3
        font-inter text-sm font-semibold
        transition-all duration-200 ease-out
        active:translate-y-[2px]
        active:scale-[0.98]
        disabled:cursor-not-allowed
        disabled:active:translate-y-0
        disabled:active:scale-100
        ${
          isValid && !isLoading
            ? "bg-btn-bg-fill text-text-primary"
            : "bg-btn-bg-empty text-text-secondary"
        }
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      {...props}
    >
      {isLoading ? (
        <>
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        </>
      ) : (
        children
      )}
    </button>
  );
}
