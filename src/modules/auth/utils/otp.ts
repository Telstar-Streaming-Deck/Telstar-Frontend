export const OTP_LENGTH = 6;
export const OTP_RESEND_COOLDOWN_SECONDS = 30;
export const OTP_MAX_ATTEMPTS = 5;
export const OTP_ATTEMPT_WINDOW_MS = 60_000;

export const POST_VERIFY_ROUTE = "/create-username";
export const REGISTER_ROUTE = "/register";

export const emptyOtp = (): string[] =>
  Array.from({ length: OTP_LENGTH }, () => "");

export function extractOtp(text: string): string {
  const standalone = text.match(
    new RegExp(`(?:^|\\D)(\\d{${OTP_LENGTH}})(?!\\d)`),
  );
  if (standalone) return standalone[1];
  return text.replace(/\D/g, "").slice(0, OTP_LENGTH);
}

export const isOtpComplete = (digits: string[]): boolean =>
  digits.length === OTP_LENGTH && digits.every((d) => /^\d$/.test(d));
