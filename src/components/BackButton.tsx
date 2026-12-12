import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";

type BackButtonProps = {
  href: string;
  label?: string;
};

export default function BackButton({
  href,
  label = "Go back",
}: BackButtonProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="inline-flex h-7 w-7 items-center justify-center rounded-full text-text-primary transition-colors hover:bg-input-bg"
    >
      <FaArrowLeft size={18} />
    </Link>
  );
}
