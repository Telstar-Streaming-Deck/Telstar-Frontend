"use client";

import { useState } from "react";
import type { SubmitEvent } from "react";

import AuthCard from "@/modules/auth/components/AuthCard";
import AuthHeading from "@/modules/auth/components/AuthHeading";
import AuthButton from "@/modules/auth/components/AuthButton";
import PasswordInput from "@/components/PasswordInput";
import BackButton from "@/components/BackButton";
import PasswordRequirements from "@/modules/auth/components/PasswordRequirements";

import {
  MAX_LENGTH,
  getPasswordChecks,
  isPasswordStrong,
  sanitizePassword,
} from "@/modules/auth/utils/validation";

export default function CreatePasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordFocused, setPasswordFocused] = useState(false);
  const passwordValid = isPasswordStrong(password);
  const passwordsMatch =
    confirmPassword.length > 0 && password === confirmPassword;
  const confirmError =
    confirmPassword.length > 0 && !passwordsMatch
      ? "Passwords don't match."
      : "";
  const formValid = passwordValid && passwordsMatch;

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formValid) return;
    // sign up api
    console.log("Password form is valid");
  };

  return (
    <div className="flex w-full flex-col items-center gap-5">
      <AuthHeading className="text-3xl sm:text-3xl md:text-4xl">
        Create Password
      </AuthHeading>

      <AuthCard className="relative w-full max-w-[390px] rounded-xl border border-border px-5 py-5 sm:px-6 sm:py-6 xl:mr-[130px]">
        <div className="-ml-5 -mt-5 mb-3 flex justify-start">
          <BackButton href="/create-username" />
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="relative">
            <PasswordInput
              label="Create Password"
              placeholder="Create your password"
              autoComplete="new-password"
              maxLength={MAX_LENGTH.password}
              value={password}
              onChange={(e) => setPassword(sanitizePassword(e.target.value))}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
              invalid={password.length > 0 && !passwordValid}
            />

            {(passwordFocused || (password.length > 0 && !passwordValid)) && (
              <PasswordRequirements
                checks={getPasswordChecks(password)}
                className="mt-3 xl:absolute xl:left-full xl:top-8 xl:mt-0 xl:ml-4 xl:w-[250px]"
              />
            )}
          </div>

          <PasswordInput
            label="Confirm password"
            placeholder="Confirm your password"
            autoComplete="new-password"
            maxLength={MAX_LENGTH.password}
            value={confirmPassword}
            onChange={(e) =>
              setConfirmPassword(sanitizePassword(e.target.value))
            }
            error={confirmError}
            invalid={Boolean(confirmError)}
          />

          <AuthButton type="submit" isValid={formValid} disabled={!formValid}>
            Sign Up
          </AuthButton>
        </form>
      </AuthCard>
    </div>
  );
}
