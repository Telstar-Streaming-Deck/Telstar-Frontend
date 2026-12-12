"use client";

import { useEffect, useState } from "react";
import type { SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setAccessToken } from "@/modules/auth/redux/authslice";

import AuthCard from "@/modules/auth/components/AuthCard";
import AuthHeading from "@/modules/auth/components/AuthHeading";
import AuthButton from "@/modules/auth/components/AuthButton";
import OtpInput from "@/modules/auth/components/OtpInput";
import ResendOtp from "@/modules/auth/components/ResendOtp";
import BackButton from "@/components/BackButton";
import { verifyOtp, sendOtp } from "@/modules/auth/api/auth.api";
import {
  emptyOtp,
  isOtpComplete,
  POST_VERIFY_ROUTE,
} from "@/modules/auth/utils/otp";

import { getOtpTimeLeft, startOtpTimer } from "@/modules/auth/utils/otpTimer";

const OTP_ERROR = "The OTP you entered is incorrect or has expired.";
const NETWORK_ERROR =
  "Unable to connect. Please check your internet and try again.";

function getFriendlyError(error: unknown, fallback: string) {
  if (!(error instanceof Error)) return fallback;
  const message = error.message.toLowerCase();
  if (
    message.includes("network") ||
    message.includes("fetch") ||
    message.includes("failed to fetch")
  ) {
    return NETWORK_ERROR;
  }
  if (
    message.includes("otp") ||
    message.includes("invalid") ||
    message.includes("expired")
  ) {
    return OTP_ERROR;
  }
  if (message.includes("too many") || message.includes("attempt")) {
    return "Too many attempts. Please try again later.";
  }
  return fallback;
}

export default function VerifyOtpPage() {
  const dispatch = useAppDispatch();
  const [otp, setOtp] = useState<string[]>(emptyOtp());
  const [secondsLeft, setSecondsLeft] = useState(() => {
    if (typeof window === "undefined") return 0;
    return getOtpTimeLeft();
  });
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");
  const email = useAppSelector((state) => state.auth.registeredEmail);
  const router = useRouter();
  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => {
      setSecondsLeft(getOtpTimeLeft());
    }, 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const otpValid = isOtpComplete(otp);
  const handleVerify = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!otpValid || isVerifying) return;
    if (!email) {
      setError("Registration details not found.Please register again.");
      return;
    }
    setError("");
    setIsVerifying(true);
    try {
      const result = await verifyOtp({
        identifier: email,
        purpose: "verify_email",
        otp: otp.join(""),
      });
      if (!result.verified) {
        setError(OTP_ERROR);
        setOtp(emptyOtp());
        return;
      }
      if (!result.access) {
        setError("Access token was not received. Please try again.");
        return;
      }
      dispatch(setAccessToken(result.access));
      router.push(POST_VERIFY_ROUTE);
    } catch (error) {
      setError(getFriendlyError(error, OTP_ERROR));
      setOtp(emptyOtp());
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    if (!email || isSending || secondsLeft > 0) return;
    setError("");
    setIsSending(true);
    try {
      await sendOtp({
        identifier: email,
        purpose: "verify_email",
      });
      startOtpTimer();
      setSecondsLeft(getOtpTimeLeft());
      setOtp(emptyOtp());
    } catch (error) {
      setError(
        getFriendlyError(error, "Unable to resend OTP. Please try again."),
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="flex w-full flex-col items-center gap-5">
      <AuthHeading className="text-3xl sm:text-3xl md:text-4xl">
        Verify OTP
      </AuthHeading>
      <AuthCard className="max-w-[370px] rounded-xl border border-border px-5 py-6 sm:px-8 sm:py-7">
        <div className="-ml-5 -mt-5 mb-2 flex justify-start">
          <BackButton href="/register" />
        </div>
        <form onSubmit={handleVerify} className="flex flex-col gap-4">
          <div className="flex flex-col items-center gap-1 text-center">
            <h2 className="text-base font-semibold text-text-primary">
              Check your email
            </h2>
            <p className="text-[11px] leading-relaxed text-text-secondary">
              Please enter the 6-digit code sent to your email
            </p>
          </div>
          <OtpInput
            value={otp}
            onChange={(digits) => {
              setOtp(digits);
              setError("");
            }}
            autoFocus
            invalid={Boolean(error)}
            disabled={isVerifying}
          />
          {error && (
            <p role="alert" className="text-center text-xs text-error">
              {error}
            </p>
          )}
          <ResendOtp
            secondsLeft={secondsLeft}
            onResend={handleResend}
            isSending={isSending}
            disabled={!email || isVerifying}
          />
          <AuthButton
            type="submit"
            isValid={otpValid}
            isLoading={isVerifying}
            disabled={!otpValid || isSending}
          >
            Verify OTP
          </AuthButton>
        </form>
      </AuthCard>
    </div>
  );
}
