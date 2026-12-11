
import type { ReactNode } from "react";

type AuthCardProps = {
  children: ReactNode;
  className?: string;
};

export default function AuthCard({
  children,
  className = "",
}: AuthCardProps) {
  return (
    <section
      className={`
        w-full
        max-w-md
        rounded-2xl
        border
        border-border
        bg-modal-bg
        p-5
        shadow-2xl
        sm:p-7
        md:p-8
        ${className}
      `}
    >
      {children}
    </section>
  );
}
