import { FaCircleCheck } from "react-icons/fa6";
import type { PasswordChecks } from "../utils/validation";

type PasswordRequirementsProps = {
  checks: PasswordChecks;
  className?: string;
};

const requirements: { key: keyof PasswordChecks; label: string }[] = [
  { key: "length", label: "Min. 8 chars and max. 128 chars" },
  { key: "symbol", label: "Contain one symbol" },
  { key: "capital", label: "Contain one capital letter" },
  { key: "number", label: "Contain one number" },
];

export default function PasswordRequirements({
  checks,
  className = "",
}: PasswordRequirementsProps) {
  return (
    <div
      role="status"
      className={`
        rounded-xl rounded-bl-none border border-border bg-card-bg
        px-4 py-3
        ${className}
      `}
    >
      <ul className="flex flex-col gap-2">
        {requirements.map(({ key, label }) => (
          <li
            key={key}
            className="flex items-start gap-2 text-[13px] md:text-[11px] lg:text-[12px] text-text-primary"
          >
            <FaCircleCheck
              className={`h-4 w-4 shrink-0 transition-colors duration-200 ${
                checks[key] ? "text-success" : "text-input-border"
              }`}
            />
            <span className="sr-only">
              {checks[key] ? "Met: " : "Not met: "}
            </span>
            <span className="min-w-0 whitespace-normal break-words">
              {label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
