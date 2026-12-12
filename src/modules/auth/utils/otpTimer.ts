import { OTP_RESEND_COOLDOWN_SECONDS } from "./otp";

const OTP_TIMER_KEY = "otp_resend_expiry";
export function startOtpTimer() {
  const expiry = Date.now() + OTP_RESEND_COOLDOWN_SECONDS * 1000;
  localStorage.setItem(OTP_TIMER_KEY, String(expiry));
  return OTP_RESEND_COOLDOWN_SECONDS;
}

export function getOtpTimeLeft() {
  const expiry = Number(localStorage.getItem(OTP_TIMER_KEY));
  if (!expiry) return 0;
  const remaining = Math.ceil((expiry - Date.now()) / 1000);
  return Math.max(0, remaining);
}
