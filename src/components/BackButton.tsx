import Link from "next/link";
import { BsArrowLeft } from "react-icons/bs";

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
      className="inline-flex h-9 w-9 items-center justify-center rounded-full text-text-primary transition-colors hover:bg-input-bg"
    >
      <BsArrowLeft size={25} />
    </Link>
  );
}
