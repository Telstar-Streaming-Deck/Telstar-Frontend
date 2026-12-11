"use client";

import Image from "next/image";

type OAuthProvider = "google" | "kick" | "twitch";

type OAuthButtonProps = {
  provider: OAuthProvider;
  onClick?: () => void | Promise<void>;
  disabled?: boolean;
};

const providerDetails = {
  google: { label: "Continue with Google", icon: "/assets/auth/google.svg" },
  kick: { label: "Continue with Kick", icon: "/assets/auth/kick.svg" },
  twitch: { label: "Continue with Twitch", icon: "/assets/auth/twitch.svg" },
};

export default function OAuthButton({
  provider,
  onClick,
  disabled = false,
}: OAuthButtonProps) {
  const details = providerDetails[provider];

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="
        flex h-11 w-full items-center justify-center gap-2.5
        rounded-lg border border-transparent
        bg-oauth-btn-bg px-4 cursor-pointer
        text-sm font-medium text-text-primary
        active:scale-[0.98]
        disabled:cursor-not-allowed disabled:opacity-50
      "
    >
      <Image
        src={details.icon}
        alt="oauth"
        width={15}
        height={15}
        className="h-[16px] w-[16px] object-contain"
      />
      {details.label}
    </button>
  );
}
