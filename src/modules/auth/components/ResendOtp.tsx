type ResendOtpProps = {
  secondsLeft: number;
  onResend: () => void;
  isSending?: boolean;
  disabled?: boolean;
};

export default function ResendOtp({
  secondsLeft,
  onResend,
  isSending = false,
  disabled = false,
}: ResendOtpProps) {
  return (
    <p className="text-center text-xs text-text-secondary sm:text-sm">
      Didn&apos;t receive the code yet?{" "}
      {secondsLeft > 0 ? (
        <span className="font-semibold text-text-primary">
          Resend code in {secondsLeft}s
        </span>
      ) : (
        <button
          type="button"
          onClick={onResend}
          disabled={isSending || disabled}
          className="cursor-pointer font-semibold text-text-primary hover:underline disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSending ? "Sending..." : "Resend now"}
        </button>
      )}
    </p>
  );
}
