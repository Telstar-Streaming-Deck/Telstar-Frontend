"use client";

import { Suspense, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { clearAuth } from "@/modules/auth/redux/authslice";
import { logoutUser } from "@/modules/auth/api/auth.api";

import AuthLayout from "@/app/(auth)/layout";
import AuthButton from "@/modules/auth/components/AuthButton";

function DashboardContent() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { username } = useParams();

  const accessToken = useAppSelector((state) => state.auth.accessToken);
  const csrfToken = useAppSelector((state) => state.auth.csrfToken);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogout = async () => {
    if (isLoading) return;
    if (!accessToken || !csrfToken) {
      setError("Authentication tokens are missing log in again.");
      return;
    }
    setIsLoading(true);
    setError("");
    try {
      await logoutUser(accessToken, csrfToken);
      dispatch(clearAuth());
      router.replace("/login");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Logout failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="flex w-full flex-col items-center gap-6 px-4">
        <h1 className="text-3xl font-bold text-text-primary sm:text-4xl">
          Welcome, {username}!
        </h1>

        {error && (
          <p role="alert" className="text-sm text-error">
            {error}
          </p>
        )}

        <div className="mt-8">
          <AuthButton
            type="button"
            isValid={true}
            isLoading={isLoading}
            onClick={handleLogout}
          >
            Logout
          </AuthButton>
        </div>
      </div>
    </AuthLayout>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div>Loading dashboard...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
