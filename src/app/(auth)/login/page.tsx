"use client";

import { useState } from "react";
import type { SubmitEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/redux/hooks";
import { API_BASE_URL } from "@/modules/auth/api/client";
import { setAccessToken, setCsrfToken } from "@/modules/auth/redux/authslice";
import { loginUser } from "@/modules/auth/api/auth.api";

import AuthCard from "@/modules/auth/components/AuthCard";
import AuthHeading from "@/modules/auth/components/AuthHeading";
import AuthButton from "@/modules/auth/components/AuthButton";
import OAuthButton from "@/modules/auth/components/OAuthButton";
import {
  MAX_LENGTH,
  sanitizeIdentifier,
  sanitizePassword,
} from "@/modules/auth/utils/validation";
import Input from "@/components/Input";
import PasswordInput from "@/components/PasswordInput";

const SHAKE = "shake";
const SHAKE_MS = 450;

const LOGIN_ERROR = "Invalid username or password";

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [shake, setShake] = useState(false);

  const isValid = identifier.trim().length > 0 && password.length > 0;

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), SHAKE_MS);
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;
    if (!isValid) {
      setFormError(LOGIN_ERROR);
      triggerShake();
      return;
    }
    setFormError("");
    setIsLoading(true);
    try {
      const result = await loginUser({
        identifier,
        password,
      });
      dispatch(setAccessToken(result.access));
      dispatch(setCsrfToken(result.csrf_token));
      console.log("CSRF token received:", !!result.csrf_token);
      router.push("/user");
    } catch (error) {
      console.error("Login failed:", error);
      setFormError(
        error instanceof Error ? error.message : "Invalid username or password",
      );
      triggerShake();
    } finally {
      setIsLoading(false);
    }
  };

  const handleTwitchLogin = () => {
    window.open(`${API_BASE_URL}/auth/twitch/login`, "_self");
  };

  const handleGoogleLogin = () => {
    window.open(`${API_BASE_URL}/auth/google/login`, "_self");
  };

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <AuthHeading>Welcome to Telstar</AuthHeading>

      <AuthCard>
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex w-full flex-col gap-6"
        >
          <Input
            label="Email / Username"
            type="text"
            placeholder="Enter your email or username"
            autoComplete="username"
            maxLength={MAX_LENGTH.identifier}
            value={identifier}
            onChange={(e) => {
              setIdentifier(sanitizeIdentifier(e.target.value));
              setFormError("");
            }}
            invalid={!!formError}
            className={shake ? SHAKE : ""}
          />

          <PasswordInput
            label="Password"
            placeholder="Enter your password"
            autoComplete="current-password"
            maxLength={MAX_LENGTH.password}
            value={password}
            onChange={(e) => {
              setPassword(sanitizePassword(e.target.value));
              setFormError("");
            }}
            invalid={!!formError}
            className={shake ? SHAKE : ""}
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
              className="text-sm text-text-primary underline underline-offset-2 hover:text-accent"
            >
              Forgot Password ?
            </Link>
          </div>
          <div className="relative mt-8">
            {formError && (
              <p
                role="alert"
                className="absolute bottom-full w-full text-center mb-4 text-sm text-error"
              >
                {formError}
              </p>
            )}
            <AuthButton type="submit" isValid={isValid} isLoading={isLoading}>
              Login
            </AuthButton>
          </div>
        </form>
        <p className="my-5 text-center text-sm text-text-secondary">or</p>
        <div className="flex flex-col gap-3">
          <OAuthButton provider="google" onClick={handleGoogleLogin} />
          <OAuthButton provider="kick" onClick={() => console.log("kick")} />
          <OAuthButton provider="twitch" onClick={handleTwitchLogin} />
        </div>
        <p className="mt-6 text-center text-[13px] text-text-secondary">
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
