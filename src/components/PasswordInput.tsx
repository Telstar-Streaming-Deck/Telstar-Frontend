"use client";

import { useState } from "react";
import type { ComponentProps } from "react";
import { LuEye, LuEyeClosed } from "react-icons/lu";
import Input from "./Input";

type PasswordInputProps = Omit<
  ComponentProps<typeof Input>,
  "type" | "rightElement"
>;

export default function PasswordInput(props: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Input
      {...props}
      type={showPassword ? "text" : "password"}
      autoComplete={props.autoComplete ?? "current-password"}
      className={`${props.className ?? ""} !pr-11`}
      rightElement={
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="flex items-center justify-center text-text-secondary"
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? <LuEye size={15} /> : <LuEyeClosed size={15} />}
        </button>
      }
    />
  );
}
