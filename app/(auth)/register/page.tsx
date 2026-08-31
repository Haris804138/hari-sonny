"use client";

import { ArrowRight, Lock, Mail, Phone, ShieldCheck, Sparkles, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authApi, saveSession } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");

    // Validation
    if (!name.trim()) {
      setError("Name is required");
      return;
    }
    if (!email.trim()) {
      setError("Email is required");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const user = await authApi.register({
        userName: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
        role: "ADMIN",
      });
      if (user?.token) {
        saveSession(user);
        router.push("/dashboard");
      } else {
        // Some backends register without returning a token — send to login.
        router.push("/login");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create account");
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
              Join our premium admin platform.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-300 sm:text-base">
              Create your account to access powerful store management tools designed for modern commerce.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-[#3C87E9]/25 p-2 text-[#7EC8FF]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium">Secure registration</p>
                <p className="text-sm text-slate-300">Your account is protected with encrypted access and role-based controls.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 p-8 sm:p-10 lg:p-12">
          <div className="mx-auto max-w-md">
            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#3C87E9]">Get started</p>
              <h2 className="mt-2 text-2xl font-semibold text-[#161A21]">Create your account</h2>
              <p className="mt-2 text-sm text-[#697586]">Fill in your details to set up your admin dashboard.</p>
            </div>

            {error && (
              <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <form className="space-y-4" onSubmit={handleSubmit}>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-[#161A21]">Username</span>
                <div className="flex items-center rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-3">
                  <User className="mr-2 h-4 w-4 text-[#697586]" />
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="w-full bg-transparent text-sm outline-none"
                    placeholder="johndoe"
                    required
                  />
                </div>
              </label>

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
                <span className="mb-2 block text-sm font-medium text-[#161A21]">Phone number</span>
                <div className="flex items-center rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-3">
                  <Phone className="mr-2 h-4 w-4 text-[#697586]" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    className="w-full bg-transparent text-sm outline-none"
                    placeholder="+1 555 000 0000"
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

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-[#161A21]">Confirm password</span>
                <div className="flex items-center rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-3">
                  <Lock className="mr-2 h-4 w-4 text-[#697586]" />
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    className="w-full bg-transparent text-sm outline-none"
                    placeholder="Confirm your password"
                    required
                  />
                </div>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#3C87E9] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#2d72c7] disabled:cursor-not-allowed disabled:bg-[#9CBFE9]"
              >
                {loading ? "Creating account..." : "Create account"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-[#697586]">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-[#3C87E9] hover:text-[#2d72c7]">
                Sign in here
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
