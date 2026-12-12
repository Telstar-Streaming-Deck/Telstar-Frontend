"use client";

import { useEffect, useRef } from "react";
import type { ChangeEvent, ClipboardEvent, KeyboardEvent } from "react";
import { OTP_LENGTH, extractOtp } from "../utils/otp";

type OtpInputProps = {
  value: string[];
  onChange: (digits: string[]) => void;
  invalid?: boolean;
  disabled?: boolean;
  shake?: boolean;
  autoFocus?: boolean;
};

export default function OtpInput({
  value,
  onChange,
  invalid = false,
  disabled = false,
  shake = false,
  autoFocus = false,
}: OtpInputProps) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (autoFocus) refs.current[0]?.focus();
  }, [autoFocus]);

  const focusAt = (index: number) => {
    const el = refs.current[Math.min(Math.max(index, 0), OTP_LENGTH - 1)];
    el?.focus();
    el?.select();
  };

  const fillFrom = (start: number, digits: string) => {
    const next = [...value];
    let index = start;
    for (const digit of digits) {
      if (index >= OTP_LENGTH) break;
      next[index] = digit;
      index += 1;
    }
    onChange(next);
    focusAt(index);
  };

  const setAt = (index: number, digit: string) => {
    const next = [...value];
    next[index] = digit;
    onChange(next);
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return; // keep copy / paste / select-all working

    if (/^\d$/.test(e.key)) {
      e.preventDefault();
      setAt(index, e.key);
      if (index < OTP_LENGTH - 1) focusAt(index + 1);
      return;
    }

    switch (e.key) {
      case "Backspace":
        e.preventDefault();
        if (value[index]) {
          setAt(index, "");
        } else if (index > 0) {
          setAt(index - 1, "");
          focusAt(index - 1);
        }
        return;
      case "Delete":
        e.preventDefault();
        setAt(index, "");
        return;
      case "ArrowLeft":
        e.preventDefault();
        focusAt(index - 1);
        return;
      case "ArrowRight":
        e.preventDefault();
        focusAt(index + 1);
        return;
      case "Home":
        e.preventDefault();
        focusAt(0);
        return;
      case "End":
        e.preventDefault();
        focusAt(OTP_LENGTH - 1);
        return;
      default:
        if (e.key.length === 1) e.preventDefault();
    }
  };

  const handleChange = (index: number, e: ChangeEvent<HTMLInputElement>) => {
    const digits = extractOtp(e.target.value);
    if (digits.length === 0) {
      setAt(index, "");
      return;
    }
    if (digits.length === 1) {
      setAt(index, digits);
      if (index < OTP_LENGTH - 1) focusAt(index + 1);
      return;
    }
    fillFrom(digits.length >= OTP_LENGTH ? 0 : index, digits);
  };

  const handlePaste = (index: number, e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const digits = extractOtp(e.clipboardData.getData("text"));
    if (!digits) return;
    fillFrom(digits.length >= OTP_LENGTH ? 0 : index, digits);
  };

  const handleCopy = (e: ClipboardEvent<HTMLInputElement>) => {
    const code = value.join("");
    if (!code) return;
    e.preventDefault();
    e.clipboardData.setData("text/plain", code);
  };

  return (
    <div
      role="group"
      aria-label="One-time password"
      className={`flex w-full justify-center gap-2 sm:gap-3 ${shake ? "shake" : ""}`}
    >
      {Array.from({ length: OTP_LENGTH }, (_, index) => (
        <input
          key={index}
          ref={(el) => {
            refs.current[index] = el;
          }}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          aria-label={`Digit ${index + 1} of ${OTP_LENGTH}`}
          aria-invalid={invalid}
          disabled={disabled}
          value={value[index] ?? ""}
          onChange={(e) => handleChange(index, e)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={(e) => handlePaste(index, e)}
          onCopy={handleCopy}
          onFocus={(e) => e.target.select()}
          className={`
            h-12 min-w-0 max-w-14 flex-1 rounded-xl border text-center
            text-lg font-medium outline-none transition-colors duration-150
            disabled:cursor-not-allowed disabled:opacity-50 sm:h-14 sm:text-xl
            ${
              invalid
                ? "border-error text-error focus:ring-error"
                : "border-input-border bg-input-bg text-text-primary focus:border-accent"
            }
          `}
        />
      ))}
    </div>
  );
}
