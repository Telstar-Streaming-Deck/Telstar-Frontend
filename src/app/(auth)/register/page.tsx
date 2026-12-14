"use client";

import { useState } from "react";
import type { SubmitEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { registerUser, clearAuthError } from "@/modules/auth/redux/authslice";
import { startOtpTimer } from "@/modules/auth/utils/otpTimer";

import AuthCard from "@/modules/auth/components/AuthCard";
import { API_BASE_URL } from "@/modules/auth/api/client";
import AuthHeading from "@/modules/auth/components/AuthHeading";
import AuthButton from "@/modules/auth/components/AuthButton";
import OAuthButton from "@/modules/auth/components/OAuthButton";
import PasswordRequirements from "@/modules/auth/components/PasswordRequirements";
import {
  MAX_LENGTH,
  getPasswordChecks,
  isPasswordStrong,
  isValidEmail,
  sanitizeIdentifier,
  sanitizePassword,
} from "@/modules/auth/utils/validation";
import Input from "@/components/Input";
import PasswordInput from "@/components/PasswordInput";

const SHAKE = "shake";
const SHAKE_MS = 450;

type Fields = { email: boolean; password: boolean; confirm: boolean };
const NONE: Fields = { email: false, password: false, confirm: false };

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [touched, setTouched] = useState<Fields>(NONE);
  const [shake, setShake] = useState<Fields>(NONE);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const router = useRouter();
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector((state) => state.auth.isLoading);
  const apiError = useAppSelector((state) => state.auth.error);

  const emailValid = isValidEmail(email);
  const passwordValid = isPasswordStrong(password);
  const checks = getPasswordChecks(password);
  const confirmValid =
    confirmPassword.length > 0 && confirmPassword === password;
  const isValid = emailValid && passwordValid && confirmValid;
  const emailInvalid = touched.email && !emailValid;
  const emailError =
    emailInvalid && email.length > 0 ? "Invalid Email" : undefined;
  const passwordInvalid =
    touched.password && !passwordFocused && !passwordValid;
  const confirmInvalid = touched.confirm && !confirmValid;
  const confirmError =
    confirmInvalid && confirmPassword.length > 0
      ? "Passwords didn't match"
      : undefined;
  const showRequirements =
    passwordFocused || (password.length > 0 && !passwordValid);

  const markTouched = (field: keyof Fields) =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;
    if (!isValid) {
      setTouched({ email: true, password: true, confirm: true });
      setShake({
        email: !emailValid,
        password: !passwordValid,
        confirm: !confirmValid,
      });
      setTimeout(() => setShake(NONE), SHAKE_MS);
      return;
    }
    try {
      await dispatch(
        registerUser({
          email,
          password,
        }),
      ).unwrap();
      startOtpTimer();
      router.push("/verify-otp");
    } catch (error) {
      console.error("Sign up failed:", error);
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
      <AuthHeading>Create your Account</AuthHeading>

      <AuthCard>
        <form
          onSubmit={handleSubmit}
          noValidate
          className="relative flex w-full flex-col gap-6"
        >
          <Input
            label="Email"
            type="text"
            inputMode="email"
            placeholder="Enter Email"
            maxLength={MAX_LENGTH.email}
            value={email}
            onChange={(e) => {
              dispatch(clearAuthError());
              setEmail(sanitizeIdentifier(e.target.value));
            }}
            onBlur={() => markTouched("email")}
            invalid={emailInvalid}
            error={emailError}
            className={shake.email ? SHAKE : ""}
          />

          <PasswordInput
            label="Create Password"
            placeholder="Create a password"
            autoComplete="new-password"
            maxLength={MAX_LENGTH.password}
            value={password}
            onChange={(e) => {
              dispatch(clearAuthError());
              setPassword(sanitizePassword(e.target.value));
            }}
            onFocus={() => setPasswordFocused(true)}
            onBlur={() => {
              setPasswordFocused(false);
              markTouched("password");
            }}
            invalid={passwordInvalid}
            className={shake.password ? SHAKE : ""}
          />
          {showRequirements && (
            <PasswordRequirements
              checks={checks}
              className="  min-w-0 min-[989px]:absolute min-[989px]:left-full min-[989px]:top-8 min-[989px]:ml-2 min-[989px]:w-[190px] xl:w-[250px]"
            />
          )}

          <PasswordInput
            label="Confirm password"
            placeholder="Re-enter your password"
            autoComplete="new-password"
            maxLength={MAX_LENGTH.password}
            value={confirmPassword}
            onChange={(e) => {
              dispatch(clearAuthError());
              setConfirmPassword(sanitizePassword(e.target.value));
            }}
            onBlur={() => markTouched("confirm")}
            invalid={confirmInvalid}
            error={confirmError}
            className={shake.confirm ? SHAKE : ""}
          />
          {apiError && (
            <p className="text-center text-sm text-error">{apiError}</p>
          )}
          <AuthButton type="submit" isValid={isValid} isLoading={isLoading}>
            Sign Up
          </AuthButton>
        </form>

        <p className="my-5 text-center text-sm text-text-secondary">or</p>

        <div className="flex flex-col gap-3">
          <OAuthButton provider="google" onClick={handleGoogleLogin} />
          <OAuthButton provider="kick" onClick={() => console.log("kick")} />
          <OAuthButton provider="twitch" onClick={handleTwitchLogin} />
        </div>

        <p className="mt-6 text-center text-[13px] text-text-secondary">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-text-primary hover:underline"
          >
            Login
          </Link>
        </p>
      </AuthCard>
    </div>
  );
}
