import { redirect } from "next/navigation";

// Restored redirect("/login") to re-enable auth and fix the logout loop.
export default function HomePage() {
  redirect("/login");
}
