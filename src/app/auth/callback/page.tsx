"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/redux/hooks";
import { setAccessToken, setCsrfToken } from "@/modules/auth/redux/authslice";
import { exchangeTwitchCode } from "@/modules/auth/api/auth.api";

export default function AuthCallbackPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  useEffect(() => {
    let isMounted = true;
    async function handleCallback() {
      const params = new URLSearchParams(window.location.hash.substring(1));
      const provider = params.get("provider");
      const code = params.get("code");
      const error = params.get("error");
      window.history.replaceState(null, "", window.location.pathname);
      if (error || provider !== "twitch" || !code) {
        router.replace("/login");
        return;
      }
      try {
        const response = await exchangeTwitchCode({ code });
        if (!isMounted) return;
        dispatch(setAccessToken(response.data.access));
        dispatch(setCsrfToken(response.data.csrf_token));
        if (response.data.username_required) {
          router.replace("/create-username?from=oauth");
          return;
        }
        router.replace("/");
      } catch (error) {
        console.error("Twitch authentication failed:", error);
        if (isMounted) {
          router.replace("/login");
        }
      }
    }
    handleCallback();
    return () => {
      isMounted = false;
    };
  }, [dispatch, router]);

  return <p>Completing Twitch login...</p>;
}
