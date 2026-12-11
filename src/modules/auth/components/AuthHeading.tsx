type AuthHeadingProps = {
  children: React.ReactNode;
  className?: string;
};

export default function AuthHeading({
  children,
  className = "",
}: AuthHeadingProps) {
  return (
    <h1
      className={`
        bg-gradient-to-b
        from-[#E0CBFF]
        to-[#8800FF]
        bg-clip-text
        text-center
        font-stick
        text-[40px]
        font-normal
        text-transparent
        [-webkit-text-stroke:1px_#8800FF]
        ${className}
      `}
    >
      {children}
    </h1>
  );
}
