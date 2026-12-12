"use client";

import { useState } from "react";
import type { SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import AuthCard from "@/modules/auth/components/AuthCard";
import AuthHeading from "@/modules/auth/components/AuthHeading";
import AuthButton from "@/modules/auth/components/AuthButton";
import Input from "@/components/Input";
import BackButton from "@/components/BackButton";

import { sendOtp } from "@/modules/auth/api/auth.api";
import {
  MAX_LENGTH,
  isValidIdentifier,
  sanitizeIdentifier,
} from "@/modules/auth/utils/validation";

const SHAKE = "shake";
const SHAKE_MS = 450;

export default function ForgotPasswordPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);

  const isValid = isValidIdentifier(email);

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), SHAKE_MS);
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isLoading) return;

    if (!isValid) {
      setError("Please enter a valid email address.");
      triggerShake();
      return;
    }

    setError("");

    try {
      setIsLoading(true);

      await sendOtp({
        identifier: email,
        purpose: "password_reset",
      });

      router.push(
        `/forgot-password/verify-otp?email=${encodeURIComponent(email)}`,
      );
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to send OTP. Please try again.",
      );
      triggerShake();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <AuthHeading>Forgot Password?</AuthHeading>

      <AuthCard>
        <div className="mb-3 flex justify-start">
          <BackButton href="/login" />
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex w-full flex-col gap-5"
        >
          <Input
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            autoComplete="email"
            maxLength={MAX_LENGTH.identifier}
            value={email}
            onChange={(e) => {
              setEmail(sanitizeIdentifier(e.target.value));
              setError("");
            }}
            invalid={Boolean(error)}
            className={shake ? SHAKE : ""}
          />

          {error && (
            <p role="alert" className="-mt-2 text-center text-sm text-error">
              {error}
            </p>
          )}

          <AuthButton
            type="submit"
            isValid={isValid}
            isLoading={isLoading}
          >
            Send OTP
          </AuthButton>
        </form>
      </AuthCard>
    </div>
  );
}
