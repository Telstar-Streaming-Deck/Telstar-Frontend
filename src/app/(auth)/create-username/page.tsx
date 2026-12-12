"use client";

import { useState } from "react";
import type { SubmitEvent } from "react";

import AuthCard from "@/modules/auth/components/AuthCard";
import AuthHeading from "@/modules/auth/components/AuthHeading";
import AuthButton from "@/modules/auth/components/AuthButton";
import Input from "@/components/Input";
import BackButton from "@/components/BackButton";

export default function CreateUsernamePage() {
  const [username, setUsername] = useState("");
  const [shake, setShake] = useState(false);

  const validateUsername = (value: string) => {
    if (!value) return "";
    if (value.length < 3) {
      return "Username must be at least 3 characters.";
    }
    if (value.length > 20) {
      return "Username cannot exceed 20 characters.";
    }
    if (!/^[a-zA-Z0-9_]+$/.test(value)) {
      return "Only letters, numbers and underscores are allowed.";
    }

    return "";
  };

  const usernameError = validateUsername(username);
  const usernameValid = username.length > 0 && !usernameError;

  const triggerShake = () => {
    setShake(false);
    requestAnimationFrame(() => {
      setShake(true);
    });
  };

  const handleUsernameBlur = () => {
    if (username && !usernameValid) {
      triggerShake();
    }
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!usernameValid) {
      triggerShake();
      return;
    }
    //username api
    console.log("Username:", username);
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
            maxLength={25}
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setShake(false);
            }}
            onBlur={handleUsernameBlur}
            error={usernameError}
            invalid={Boolean(usernameError)}
            helperText={usernameValid ? "Username looks valid." : undefined}
            className={`
              ${usernameValid ? "!border-green-500" : ""}
              ${shake ? "shake" : ""}
            `}
          />
          <AuthButton type="submit" isValid={usernameValid}>
            Continue
          </AuthButton>
        </form>
      </AuthCard>
    </div>
  );
}
