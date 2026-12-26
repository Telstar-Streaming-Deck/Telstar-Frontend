"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useStore } from "react-redux";

import { useAppSelector } from "@/redux/hooks";
import type { RootState } from "@/redux/store";

const PUBLIC_ROUTES = ["/", "/privacy", "/auth/callback"];
const GUEST_ROUTES = ["/login", "/register", "/forgot-password"];
const HOME = "/user";

function getRedirect(pathname: string, auth: RootState["auth"]) {
  if (PUBLIC_ROUTES.includes(pathname)) return null;
  if (pathname === "/verify-otp") {
    return auth.registeredEmail ? null : "/register";
  }
  if (pathname === "/forgot-password/reset-password") {
    return auth.resetToken ? null : "/forgot-password";
  }

  const isGuestRoute =
    GUEST_ROUTES.includes(pathname) ||
    pathname === "/forgot-password/verify-otp";
  if (isGuestRoute) return auth.isAuthenticated ? HOME : null;
  return auth.isAuthenticated ? null : "/login";
}

export default function RouteGuard({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const store = useStore<RootState>();
  const auth = useAppSelector((state) => state.auth);
  const isReady = auth.isAuthInitialized;

  useEffect(() => {
    if (!isReady) return;
    const target = getRedirect(pathname, store.getState().auth);
    if (target) router.replace(target);
  }, [isReady, pathname, auth.isAuthenticated, router, store]);

  const isBlocked =
    !PUBLIC_ROUTES.includes(pathname) &&
    (!isReady || getRedirect(pathname, auth) !== null);
  return (
    <>
      <div className={isBlocked ? "hidden" : "contents"}>{children}</div>
    </>
  );
}
