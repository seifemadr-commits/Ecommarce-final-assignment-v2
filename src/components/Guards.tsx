"use client";

import { Navigate, useLocation } from "@/lib/router";
import { useAuth } from "../context/AuthContext";

export function Protected({ children }: any) {
  const { isLoggedIn } = useAuth();
  const location = useLocation();
  if (!isLoggedIn) return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname)}`} replace />;
  return children;
}

export function GuestOnly({ children }: any) {
  const { isLoggedIn } = useAuth();
  const location = useLocation();
  const redirect = new URLSearchParams(location.search).get("redirect");
  if (isLoggedIn) return <Navigate to={redirect || "/"} replace />;
  return children;
}
