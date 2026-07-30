"use client";

import { ArrowRight, LogOut, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      router.push("/");
    }, 1200);

    return () => window.clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 dark:bg-slate-950 dark:text-slate-100">
      <div className="w-full max-w-md rounded-2xl border border-[#D9E2EC] bg-white p-6 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF4FF] text-[#3C87E9]">
          <LogOut className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-xl font-semibold text-[#161A21] dark:text-slate-100">You have been logged out</h1>
        <p className="mt-2 text-sm text-[#697586] dark:text-slate-400">
          Your session has ended securely. You will be redirected back to the sign-in view shortly.
        </p>

        <div className="mt-4 rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] p-3 text-sm text-[#697586] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#3C87E9]" />
            Security notice: local session data was cleared.
          </div>
        </div>

        <Link
          href="/"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#3C87E9] px-3 py-2 text-sm font-medium text-white transition hover:bg-[#2d72c7]"
        >
          Go to login
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
