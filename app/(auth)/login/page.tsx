"use client";

import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  BarChart3,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { authApi, isAuthenticated, saveSession } from "@/lib/api";

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (options: {
            client_id: string;
            callback: (response: { credential: string }) => void;
          }) => void;
          renderButton: (
            element: HTMLElement,
            options?: { theme?: string; size?: string; text?: string; shape?: string; width?: string }
          ) => void;
          prompt: () => void;
        };
      };
    };
  }
}

const highlights = [
  {
    icon: ShieldCheck,
    title: "Bank-grade security",
    desc: "Encrypted sessions with role-based access controls.",
  },
  {
    icon: BarChart3,
    title: "Real-time insights",
    desc: "Live revenue, orders, and inventory analytics.",
  },
  {
    icon: Zap,
    title: "Lightning fast",
    desc: "A snappy console built for modern commerce teams.",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const googleButtonRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isAuthenticated()) {
      router.replace("/dashboard");
    }
  }, [router]);

  useEffect(() => {
    const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!googleClientId) {
      setError("Google sign-in is not configured. Add NEXT_PUBLIC_GOOGLE_CLIENT_ID to your environment.");
      return;
    }

    const initializeGoogle = () => {
      if (!googleButtonRef.current || !window.google?.accounts?.id) {
        return;
      }

      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: async (response) => {
          setLoading(true);
          setError("");

          try {
            const result = await fetch("/api/auth/google", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ credential: response.credential }),
            });

            const payload = await result.json();
            if (!result.ok) {
              throw new Error(payload?.message || "Google sign-in failed.");
            }

            const user = payload.user;
            if (!user?.token) {
              throw new Error("Google sign-in succeeded, but no verified account details were returned.");
            }

            saveSession(user);
            router.push("/dashboard");
          } catch (err) {
            setError(err instanceof Error ? err.message : "Unable to sign in with Google");
            setLoading(false);
          }
        },
      });

      const button = googleButtonRef.current;
      button.innerHTML = "";
      window.google.accounts.id.renderButton(button, {
        theme: "outline",
        size: "large",
        text: "continue_with",
        shape: "pill",
        width: "100%",
      });

      window.google.accounts.id.prompt();
    };

    if (window.google?.accounts?.id) {
      initializeGoogle();
      return;
    }

    const script = document.getElementById("google-gsi-script");
    if (script) {
      script.addEventListener("load", initializeGoogle, { once: true });
      return;
    }

    const tag = document.createElement("script");
    tag.id = "google-gsi-script";
    tag.src = "https://accounts.google.com/gsi/client";
    tag.async = true;
    tag.defer = true;
    tag.onload = initializeGoogle;
    tag.onerror = () => {
      setError("Google sign-in script failed to load. Check the Google OAuth client setup.");
    };
    document.body.appendChild(tag);
  }, [router]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const user = await authApi.login(email.trim(), password);

      // The whole app authenticates with `Authorization: Bearer <token>`, so a
      // response without a token cannot produce a working session — fail here
      // instead of letting every later request come back "Unauthorized".
      if (!user?.token) {
        throw new Error(
          "Signed in, but the server did not return an access token. Please contact support."
        );
      }

      saveSession(user);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in");
      setLoading(false);
    }
  };

  return (
    <div className="bg-animated-gradient flex min-h-screen items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="animate-scale-in mx-auto flex w-full max-w-5xl flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_30px_90px_-20px_rgba(15,23,42,0.25)] lg:flex-row">
        {/* ===== LEFT — brand panel ===== */}
        <div className="relative flex flex-1 flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#152242] to-[#1E293B] p-8 text-white sm:p-10 lg:p-12">
          {/* decorative blobs */}
          <div className="animate-float pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-500/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl" />

          <div className="relative">
            <div className="animate-fade-in-down inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-sm text-slate-200 backdrop-blur">
              <Sparkles className="h-4 w-4 text-[#7EC8FF]" />
              Sonny Admin Console
            </div>
            <h1 className="animate-fade-in-up mt-6 text-3xl font-bold leading-tight sm:text-4xl">
              Manage your store with a{" "}
              <span className="bg-gradient-to-r from-sky-300 to-indigo-300 bg-clip-text text-transparent">
                premium
              </span>{" "}
              admin experience.
            </h1>
            <p className="animate-fade-in-up stagger-2 mt-4 max-w-md text-sm leading-6 text-slate-300 sm:text-base">
              Track orders, payments, inventory, and team access from one clean
              control center designed for modern commerce.
            </p>
          </div>

          <div className="relative mt-10 space-y-3">
            {highlights.map((h, i) => {
              const Icon = h.icon;
              return (
                <div
                  key={h.title}
                  className="animate-fade-in-left flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur transition-colors hover:bg-white/10"
                  style={{ animationDelay: `${0.2 + i * 0.1}s` }}
                >
                  <div className="rounded-xl bg-[#3C87E9]/25 p-2 text-[#7EC8FF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{h.title}</p>
                    <p className="text-xs text-slate-300">{h.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ===== RIGHT — form ===== */}
        <div className="flex-1 p-8 sm:p-10 lg:p-12">
          <div className="mx-auto max-w-md">
            <div className="animate-fade-in-up mb-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#3C87E9]">
                Welcome back
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#161A21]">
                Sign in to your dashboard
              </h2>
              <p className="mt-2 text-sm text-[#697586]">
                Enter your credentials to continue managing your store.
              </p>
            </div>

            {error && (
              <div className="animate-fade-in-down mb-4 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <form className="animate-fade-in-up stagger-2 space-y-4" onSubmit={handleSubmit}>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-[#161A21]">
                  Email address
                </span>
                <div className="group flex items-center rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-3 transition-all focus-within:border-[#3C87E9] focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100">
                  <Mail className="mr-2 h-4 w-4 text-[#697586] transition-colors group-focus-within:text-[#3C87E9]" />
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
                <span className="mb-2 block text-sm font-medium text-[#161A21]">
                  Password
                </span>
                <div className="group flex items-center rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-3 transition-all focus-within:border-[#3C87E9] focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100">
                  <Lock className="mr-2 h-4 w-4 text-[#697586] transition-colors group-focus-within:text-[#3C87E9]" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="w-full bg-transparent text-sm outline-none"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="ml-2 text-[#697586] transition-colors hover:text-[#3C87E9]"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </label>

              <div className="flex items-center justify-between text-sm">
                <label className="flex cursor-pointer items-center gap-2 text-[#697586]">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-slate-300 accent-[#3C87E9]"
                  />
                  Remember me
                </label>
                <Link
                  href="#"
                  className="font-medium text-[#3C87E9] transition-colors hover:text-[#2d72c7]"
                >
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="press group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3C87E9] to-[#2563eb] px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.6)] transition-all hover:shadow-[0_14px_30px_-8px_rgba(37,99,235,0.7)] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <span className="spinner h-4 w-4" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>

              <div className="relative my-3">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400">
                  <span className="bg-white px-2">Or continue with</span>
                </div>
              </div>

              <div ref={googleButtonRef} className="w-full" />
            </form>

            <div className="mt-6 text-center text-sm text-[#697586]">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-semibold text-[#3C87E9] transition-colors hover:text-[#2d72c7]"
              >
                Sign up here
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
