import type { ReactNode } from "react";

type AuthHeadingProps = {
  children: ReactNode;
  className?: string;
};

export default function AuthHeading({
  children,
  className = "",
}: AuthHeadingProps) {
  return (
    <h1
      className={`
        bg-gradient-to-b from-[#E0CBFF] to-[#8800FF]
        bg-clip-text text-center font-stick font-normal
        text-3xl text-transparent sm:text-4xl md:text-[40px]
        [-webkit-text-stroke:1px_#8800FF]
        ${className}
      `}
    >
      {children}
    </h1>
  );
}
