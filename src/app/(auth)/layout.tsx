import type { ReactNode } from "react";
import AuthBackground from "@/modules/auth/components/AuthBackground";

type AuthLayoutProps = {
  children: ReactNode;
};

export default function AuthLayout({ children }: AuthLayoutProps) {
  return <AuthBackground>{children}</AuthBackground>;
}
