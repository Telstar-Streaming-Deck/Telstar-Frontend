"use client";

import { useEffect } from "react";
import { useAppDispatch } from "@/redux/hooks";
import { initializeAuth } from "@/modules/auth/redux/authslice";

export default function AuthInitializer() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(initializeAuth());
  }, [dispatch]);
  return null;
}
