"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { UNAUTHORIZED_EVENT, isAuthenticated } from "@/lib/api";

// Routes inside the (admin) group that must still render without a session.
// HeaderActions clears the session *before* navigating to /logout, so guarding
// that page would bounce straight past the "you have been signed out" screen.
const PUBLIC_ADMIN_PATHS = ["/logout"];

// The session lives in localStorage, which is not available while rendering on
// the server. Reading it through useSyncExternalStore keeps the server and
// hydration passes in agreement (no session) and re-reads once mounted.
function subscribeToSession(onStoreChange: () => void) {
  // "storage" covers sign-out in another tab; UNAUTHORIZED_EVENT is fired by
  // lib/api.ts in this tab when the backend rejects the token with a 401.
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(UNAUTHORIZED_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(UNAUTHORIZED_EVENT, onStoreChange);
  };
}

const noSessionOnServer = () => false;
const neverChanges = () => () => {};
const hydratedOnClient = () => true;
const notHydratedOnServer = () => false;

// Client-side gate for the admin area. Redirects to /login when there is no
// JWT in storage. Kept lightweight so it can wrap the whole (admin) layout.
export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const hydrated = useSyncExternalStore(
    neverChanges,
    hydratedOnClient,
    notHydratedOnServer
  );
  const hasSession = useSyncExternalStore(
    subscribeToSession,
    isAuthenticated,
    noSessionOnServer
  );

  const allowed = PUBLIC_ADMIN_PATHS.includes(pathname) || hasSession;

  useEffect(() => {
    // Wait for hydration before deciding: pre-hydration `hasSession` is always
    // false because storage cannot be read on the server.
    if (hydrated && !allowed) {
      router.replace("/login");
    }
  }, [hydrated, allowed, router]);

  if (!hydrated || !allowed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 text-sm text-gray-500">
        Loading…
      </div>
    );
  }

  return <>{children}</>;
}
