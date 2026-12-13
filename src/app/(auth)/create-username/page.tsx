"use client";

import { useEffect, useState } from "react";
import type { SubmitEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAppSelector } from "@/redux/hooks";

import AuthCard from "@/modules/auth/components/AuthCard";
import AuthHeading from "@/modules/auth/components/AuthHeading";
import AuthButton from "@/modules/auth/components/AuthButton";
import Input from "@/components/Input";
import BackButton from "@/components/BackButton";

import {
  checkUsernameAvailability,
  createUsername,
} from "@/modules/auth/api/auth.api";

export default function CreateUsernamePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isOAuth = searchParams.get("from") === "oauth";
  const accessToken = useAppSelector((state) => state.auth.accessToken);

  const [username, setUsername] = useState("");
  const [shake, setShake] = useState(false);
  const [isCheckingUsername, setIsCheckingUsername] = useState(false);
  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(
    null,
  );
  const [availabilityMessage, setAvailabilityMessage] = useState("");
  const [isCreatingUsername, setIsCreatingUsername] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validateUsername = (value: string) => {
    if (!value) return "";
    if (value.length < 3) {
      return "Username must be at least 3 characters.";
    }
    if (value.length > 30) {
      return "Username cannot exceed 30 characters.";
    }
    if (!/^[a-zA-Z0-9_]+$/.test(value)) {
      return "Only letters, numbers and underscores are allowed.";
    }
    return "";
  };

  const usernameError = validateUsername(username);
  const usernameValid = username.length > 0 && !usernameError;

  useEffect(() => {
    if (!username || !usernameValid) {
      setUsernameAvailable(null);
      setAvailabilityMessage("");
      setIsCheckingUsername(false);
      return;
    }
    if (!accessToken) {
      setUsernameAvailable(null);
      setAvailabilityMessage(
        "Session expired. Please verify your email again.",
      );
      return;
    }
    let cancelled = false;
    setIsCheckingUsername(true);
    setUsernameAvailable(null);
    setAvailabilityMessage("");

    const timer = setTimeout(async () => {
      try {
        const result = await checkUsernameAvailability(username, accessToken);
        if (cancelled) return;
        setUsernameAvailable(result.available);
        setAvailabilityMessage(
          result.available
            ? "Username is available."
            : "This username is already taken.",
        );
      } catch (error) {
        if (cancelled) return;
        setUsernameAvailable(null);
        setAvailabilityMessage(
          error instanceof Error
            ? error.message
            : "Unable to check username. Please try again.",
        );
      } finally {
        if (!cancelled) {
          setIsCheckingUsername(false);
        }
      }
    }, 500);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [username, usernameValid, accessToken]);

  const triggerShake = () => {
    setShake(false);
    requestAnimationFrame(() => {
      setShake(true);
    });
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      !usernameValid ||
      usernameAvailable !== true ||
      isCheckingUsername ||
      isCreatingUsername
    ) {
      triggerShake();
      return;
    }
    if (!accessToken) {
      setSubmitError("Session expired. Please verify your email again.");
      return;
    }
    setSubmitError("");
    try {
      setIsCreatingUsername(true);
      const availability = await checkUsernameAvailability(
        username,
        accessToken,
      );
      if (!availability.available) {
        setUsernameAvailable(false);
        setAvailabilityMessage("This username is already taken.");
        return;
      }
      await createUsername({ username }, accessToken);
      if (isOAuth) {
        router.replace("/");
      } else {
        router.replace("/login");
      }
    } catch (error) {
      const message = error instanceof Error ? error.message.toLowerCase() : "";
      if (message.includes("network") || message.includes("fetch")) {
        setSubmitError(
          "Unable to connect. Please check your internet and try again.",
        );
      } else {
        setSubmitError(
          error instanceof Error
            ? error.message
            : "Unable to create username. Please try again.",
        );
      }
    } finally {
      setIsCreatingUsername(false);
    }
  };

  return (
    <div className="flex w-full flex-col items-center gap-5">
      <AuthHeading className="text-3xl sm:text-3xl md:text-4xl">
        Create a username
      </AuthHeading>

      <AuthCard className="max-w-[370px] rounded-xl border border-border px-5 py-5 sm:px-6 sm:py-6">
        <div className="-ml-5 -mt-5 mb-2 flex justify-start">
          <BackButton href="/verify-otp" />
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="Username"
            placeholder="Create your username"
            maxLength={30}
            value={username}
            disabled={isCreatingUsername}
            onChange={(e) => {
              setUsername(e.target.value);
              setShake(false);
              setSubmitError("");
            }}
            error={usernameError}
            invalid={Boolean(usernameError) || usernameAvailable === false}
            helperText={
              isCheckingUsername
                ? "Checking username..."
                : availabilityMessage ||
                  (usernameValid ? "Checking username..." : undefined)
            }
            className={`
              ${usernameAvailable === true ? "!border-green-500" : ""}
              ${shake ? "shake" : ""}
            `}
          />
          {submitError && (
            <p role="alert" className="text-center text-xs text-error">
              {submitError}
            </p>
          )}
          <AuthButton
            type="submit"
            isValid={
              usernameValid && usernameAvailable === true && !isCheckingUsername
            }
            isLoading={isCreatingUsername}
            disabled={
              !usernameValid ||
              usernameAvailable !== true ||
              isCheckingUsername ||
              isCreatingUsername
            }
          >
            Continue
          </AuthButton>
        </form>
      </AuthCard>
    </div>
  );
}
