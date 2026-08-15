"use client";

import { ArrowRight, Lock, Mail, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { authApi, isAuthenticated, saveSession } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAuthenticated()) {
      router.replace("/dashboard");
    }
  }, [router]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const user = await authApi.login(email, password);
      if (!user?.token) {
        throw new Error("Login failed: no token returned");
      }
      saveSession(user);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#eef6ff,_#f8fbff_48%,_#f3f7fc)] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col overflow-hidden rounded-[28px] border border-[#D9E2EC] bg-white shadow-[0_24px_80px_rgba(22,26,33,0.08)] lg:flex-row">
        <div className="flex flex-1 flex-col justify-between bg-[#0F172A] p-8 text-white sm:p-10 lg:p-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm text-slate-200">
              <Sparkles className="h-4 w-4 text-[#7EC8FF]" />
              Sonny Admin Console
            </div>
            <h1 className="mt-6 text-3xl font-semibold sm:text-4xl">
              Manage your store with a premium admin experience.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-300 sm:text-base">
              Track orders, payments, inventory, and team access from one clean control center designed for modern commerce.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-[#3C87E9]/25 p-2 text-[#7EC8FF]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium">Secure login</p>
                <p className="text-sm text-slate-300">Protected sessions with encrypted access and role-based controls.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 p-8 sm:p-10 lg:p-12">
          <div className="mx-auto max-w-md">
            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#3C87E9]">Welcome back</p>
              <h2 className="mt-2 text-2xl font-semibold text-[#161A21]">Sign in to your dashboard</h2>
              <p className="mt-2 text-sm text-[#697586]">Enter your credentials to continue managing your store.</p>
            </div>

            {error && (
              <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <form className="space-y-4" onSubmit={handleSubmit}>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-[#161A21]">Email address</span>
                <div className="flex items-center rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-3">
                  <Mail className="mr-2 h-4 w-4 text-[#697586]" />
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="w-full bg-transparent text-sm outline-none"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-[#161A21]">Password</span>
                <div className="flex items-center rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-3">
                  <Lock className="mr-2 h-4 w-4 text-[#697586]" />
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="w-full bg-transparent text-sm outline-none"
                    placeholder="Enter your password"
                    required
                  />
                </div>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#3C87E9] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#2d72c7] disabled:cursor-not-allowed disabled:bg-[#9CBFE9]"
              >
                {loading ? "Signing in..." : "Sign in"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-[#697586]">
              Don't have an account?{" "}
              <Link href="/register" className="font-semibold text-[#3C87E9] hover:text-[#2d72c7]">
                Sign up here
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
