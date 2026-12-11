"use client";

import { useState } from "react";
import type { SubmitEvent } from "react";
import Link from "next/link";

import AuthCard from "@/modules/auth/components/AuthCard";
import AuthHeading from "@/modules/auth/components/AuthHeading";
import AuthButton from "@/modules/auth/components/AuthButton";
import OAuthButton from "@/modules/auth/components/OAuthButton";
import Input from "@/components/Input";
import PasswordInput from "@/components/PasswordInput";

const SHAKE = "shake";
const SHAKE_MS = 450;

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [shakePassword, setShakePassword] = useState(false);
  const [shakeEmail, setShakeEmail] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const isValid = email.trim().length > 0 && password.trim().length > 0;

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;
    if (!isValid) {
      if (!email.trim()) {
        setShakeEmail(true);
        setTimeout(() => setShakeEmail(false), SHAKE_MS);
      }
      if (!password.trim()) {
        setShakePassword(true);
        setTimeout(() => setShakePassword(false), SHAKE_MS);
      }
      return;
    }

    setIsLoading(true);
    try {
      console.log({ email, password, rememberMe });
    } catch (error) {
      console.error("Login failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <AuthHeading>Welcome to Telstar</AuthHeading>

      <AuthCard>
        <form onSubmit={handleSubmit} className="flex w-full flex-col gap-6">
          <Input
            label="Email / Username"
            type="text"
            placeholder="Enter your email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={shakeEmail ? SHAKE : ""}
          />

          <PasswordInput
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={shakePassword ? SHAKE : ""}
          />

          <div className="flex items-center justify-between gap-3">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-text-primary">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-3.5 w-3.5 cursor-pointer accent-btn-bg-fill"
              />
              Remember me
            </label>

            <Link
              href="/forgot-password"
              className="text-sm text-text-primary underline underline-offset-2"
            >
              Forgot Password ?
            </Link>
          </div>

          <AuthButton type="submit" isValid={isValid} isLoading={isLoading}>
            Login
          </AuthButton>
        </form>

        <p className="my-5 text-center text-sm text-text-secondary">or</p>

        <div className="flex flex-col gap-2">
          <OAuthButton
            provider="google"
            onClick={() => console.log("google")}
          />
          <OAuthButton provider="kick" onClick={() => console.log("kick")} />
          <OAuthButton
            provider="twitch"
            onClick={() => console.log("twitch")}
          />
        </div>

        <p className="mt-6 text-center text-sm text-text-secondary">
          Didn&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-text-primary hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </AuthCard>
    </div>
  );
}
