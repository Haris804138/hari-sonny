import { redirect } from "next/navigation";

// DEMO MODE: land directly on the dashboard (no login needed) so the app can be
// presented without a backend. Restore redirect("/login") to re-enable auth.
export default function HomePage() {
  redirect("/dashboard");
}
