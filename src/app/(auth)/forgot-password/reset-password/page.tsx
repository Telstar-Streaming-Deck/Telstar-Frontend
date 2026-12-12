"use client";

import { useState } from "react";
import type { SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { clearResetToken } from "@/modules/auth/redux/authslice";

import AuthCard from "@/modules/auth/components/AuthCard";
import AuthHeading from "@/modules/auth/components/AuthHeading";
import AuthButton from "@/modules/auth/components/AuthButton";
import PasswordInput from "@/components/PasswordInput";
import BackButton from "@/components/BackButton";
import PasswordRequirements from "@/modules/auth/components/PasswordRequirements";

import { resetPassword } from "@/modules/auth/api/auth.api";

import {
  MAX_LENGTH,
  getPasswordChecks,
  isPasswordStrong,
  sanitizePassword,
} from "@/modules/auth/utils/validation";

const SHAKE = "shake";
const SHAKE_MS = 450;

export default function ResetPasswordPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const resetToken = useAppSelector(
    (state) => state.auth.resetToken,
  );

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);

  const passwordValid = isPasswordStrong(password);

  const passwordsMatch =
    confirmPassword.length > 0 && password === confirmPassword;

  const confirmError =
    confirmPassword.length > 0 && !passwordsMatch
      ? "Passwords don't match."
      : "";

  const formValid = passwordValid && passwordsMatch;

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), SHAKE_MS);
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isLoading) return;

    if (!resetToken) {
      setError("Your reset session has expired. Please verify your OTP again.");
      return;
    }

    if (!formValid) {
      triggerShake();
      return;
    }

    setError("");

    try {
      setIsLoading(true);

      await resetPassword({
        reset_token: resetToken,
        new_password: password,
      });

      dispatch(clearResetToken());

      router.replace("/login");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to reset password. Please try again.",
      );

      triggerShake();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex w-full flex-col items-center gap-5">
      <AuthHeading className="text-3xl sm:text-3xl md:text-4xl">
        Create New Password
      </AuthHeading>

      <AuthCard className="relative w-full max-w-[390px] rounded-xl border border-border px-5 py-5 sm:px-6 sm:py-6 xl:mr-[130px]">
        <div className="-ml-5 -mt-5 mb-3 flex justify-start">
          <BackButton href="/login" />
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-4"
        >
          <div className="relative">
            <PasswordInput
              label="Create Password"
              placeholder="Create your new password"
              autoComplete="new-password"
              maxLength={MAX_LENGTH.password}
              value={password}
              onChange={(e) => {
                setPassword(sanitizePassword(e.target.value));
                setError("");
              }}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
              invalid={
                (password.length > 0 && !passwordValid) ||
                Boolean(error)
              }
              className={shake ? SHAKE : ""}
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
            placeholder="Confirm your new password"
            autoComplete="new-password"
            maxLength={MAX_LENGTH.password}
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(sanitizePassword(e.target.value));
              setError("");
            }}
            error={confirmError}
            invalid={Boolean(confirmError) || Boolean(error)}
            className={shake ? SHAKE : ""}
          />

          {error && (
            <p role="alert" className="text-center text-xs text-error">
              {error}
            </p>
          )}

          <AuthButton
            type="submit"
            isValid={formValid}
            isLoading={isLoading}
            disabled={!formValid || isLoading}
          >
            Reset Password
          </AuthButton>
        </form>
      </AuthCard>
    </div>
  );
}
