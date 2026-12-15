import type { ReactNode } from "react";

type AuthCardProps = {
  children: ReactNode;
  className?: string;
};

export default function AuthCard({ children, className = "" }: AuthCardProps) {
  return (
    <div
      className={`
        relative z-10 w-full max-w-[680px] rounded-2xl border border-border bg-card-bg backdrop-blur-2xl px-6 py-10 sm:px-[52px] sm:py-[52px]
        ${className}
      `}
    >
      {children}
    </div>
  );
}
