"use client";

import { Suspense } from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import AuthInitializer from "@/modules/auth/components/AuthInitializer";
import RouteGuard from "@/modules/auth/components/RouteGuard";

export default function ReduxProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Provider store={store}>
      <AuthInitializer />
      <Suspense fallback={<div className="hidden">{children}</div>}>
        <RouteGuard>{children}</RouteGuard>
      </Suspense>
    </Provider>
  );
}
