"use client";

// DEMO MODE: the login redirect is disabled so every admin page renders with
// hardcoded dummy data even when no JWT is present. To restore real auth,
// re-add the isAuthenticated() check that redirected to /login when missing.
export default function AuthGuard({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
