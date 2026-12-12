"use client";

import { useEffect, useState } from "react";
import type { SubmitEvent } from "react";
// import Link from "next/link";

import AuthCard from "@/modules/auth/components/AuthCard";
import AuthHeading from "@/modules/auth/components/AuthHeading";
import AuthButton from "@/modules/auth/components/AuthButton";
import OtpInput from "@/modules/auth/components/OtpInput";
import ResendOtp from "@/modules/auth/components/ResendOtp";
import BackButton from "@/components/BackButton";

import { useAppSelector } from "@/redux/hooks";

import { emptyOtp, isOtpComplete } from "@/modules/auth/utils/otp";
import { getOtpTimeLeft, startOtpTimer } from "@/modules/auth/utils/otpTimer";

export default function VerifyOtpPage() {
  const [otp, setOtp] = useState<string[]>(emptyOtp());
  const [secondsLeft, setSecondsLeft] = useState(() => {
    if (typeof window === "undefined") return 0;
    return getOtpTimeLeft();
  });

  const email = useAppSelector((state) => state.auth.registeredEmail);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => {
      setSecondsLeft(getOtpTimeLeft());
    }, 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const otpValid = isOtpComplete(otp);

  const handleVerify = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!otpValid) return;
    // OTP verification API
    console.log("Entered OTP:", otp.join(""));
  };

  const handleResend = () => {
    setOtp(emptyOtp());
    startOtpTimer();
    setSecondsLeft(getOtpTimeLeft());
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
            {email && (
              <p className="mt-1 max-w-full break-all text-xs font-medium text-accent">
                {email}
              </p>
            )}
          </div>
          <OtpInput value={otp} onChange={setOtp} autoFocus />
          <ResendOtp secondsLeft={secondsLeft} onResend={handleResend} />
          <AuthButton type="submit" isValid={otpValid} disabled={!otpValid}>
            Verify OTP
          </AuthButton>
        </form>
      </AuthCard>
    </div>
  );
}
