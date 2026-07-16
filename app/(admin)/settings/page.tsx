"use client";

import { useEffect, useMemo, useState } from "react";
import { BellRing, CheckCircle2, Lock, RefreshCw, Save, ShieldCheck, UserRound } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";

type SettingsForm = {
  fullName: string;
  email: string;
  phone: string;
  timezone: string;
  language: string;
  role: string;
  weeklyDigest: boolean;
  productAlerts: boolean;
  securityAlerts: boolean;
  twoFactor: boolean;
  darkMode: boolean;
  newPassword: string;
  confirmPassword: string;
};

const initialSettings: SettingsForm = {
  fullName: "Avery Carter",
  email: "avery@sonnyadmin.com",
  phone: "+1 (555) 014-2234",
  timezone: "UTC-5 (New York)",
  language: "English",
  role: "Operations Manager",
  weeklyDigest: true,
  productAlerts: true,
  securityAlerts: true,
  twoFactor: true,
  darkMode: false,
  newPassword: "",
  confirmPassword: "",
};

export default function SettingsPage() {
  const [form, setForm] = useState<SettingsForm>(() => ({
    ...initialSettings,
    darkMode: typeof window !== "undefined" && window.localStorage.getItem("sonny-admin-dark-mode") === "true",
  }));
  const [initialValues, setInitialValues] = useState<SettingsForm>(() => ({
    ...initialSettings,
    darkMode: typeof window !== "undefined" && window.localStorage.getItem("sonny-admin-dark-mode") === "true",
  }));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadSettings = async () => {
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      await new Promise((resolve) => setTimeout(resolve, 700));
      const nextSettings = {
        ...initialSettings,
        darkMode: typeof window !== "undefined" && window.localStorage.getItem("sonny-admin-dark-mode") === "true",
      };
      setForm(nextSettings);
      setInitialValues(nextSettings);
    } catch {
      setError("We could not load your settings. Please retry in a moment.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadSettings();
  }, []);

  useEffect(() => {
    const root = document.documentElement;

    root.classList.toggle("dark", form.darkMode);
    root.style.colorScheme = form.darkMode ? "dark" : "light";

    if (typeof window !== "undefined") {
      window.localStorage.setItem("sonny-admin-dark-mode", String(form.darkMode));
    }
  }, [form.darkMode]);

  const hasChanges = useMemo(() => JSON.stringify(form) !== JSON.stringify(initialValues), [form, initialValues]);
  const enabledNotifications = [form.weeklyDigest, form.productAlerts, form.securityAlerts].filter(Boolean).length;

  const handleFieldChange = (key: keyof SettingsForm, value: string | boolean) => {
    setForm((current) => ({ ...current, [key]: value as never }));
    setSuccess("");
    setError("");
  };

  const validateForm = () => {
    if (!form.fullName.trim()) return "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return "Please enter a valid email address.";
    if (form.newPassword || form.confirmPassword) {
      if (form.newPassword.length < 8) return "New password should be at least 8 characters.";
      if (form.newPassword !== form.confirmPassword) return "Passwords do not match.";
    }
    return "";
  };

  const handleSave = async () => {
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSaving(true);
    setError("");
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setInitialValues(form);
      setSuccess("Changes saved successfully.");
    } catch {
      setError("We could not save your settings. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setForm(initialValues);
    setError("");
    setSuccess("");
  };

  const timezoneOptions = [
    "UTC-12:00 (Baker Island)",
    "UTC-11:00 (Niue)",
    "UTC-10:00 (Hawaii)",
    "UTC-9:00 (Alaska)",
    "UTC-8:00 (Pacific Time)",
    "UTC-7:00 (Mountain Time)",
    "UTC-6:00 (Central Time)",
    "UTC-5:00 (New York)",
    "UTC-4:00 (Santiago)",
    "UTC-3:00 (Buenos Aires)",
    "UTC-2:00 (South Georgia)",
    "UTC-1:00 (Azores)",
    "UTC+0:00 (London)",
    "UTC+1:00 (Berlin)",
    "UTC+2:00 (Athens)",
    "UTC+3:00 (Nairobi)",
    "UTC+4:00 (Dubai)",
    "UTC+5:00 (Karachi)",
    "UTC+5:30 (Mumbai)",
    "UTC+6:00 (Dhaka)",
    "UTC+7:00 (Bangkok)",
    "UTC+8:00 (Singapore)",
    "UTC+9:00 (Tokyo)",
    "UTC+10:00 (Sydney)",
    "UTC+11:00 (Solomon Is.)",
    "UTC+12:00 (Auckland)",
  ];

  const isDarkMode = form.darkMode;
  const pageShellClass = isDarkMode
    ? "space-y-5 bg-slate-950 p-1 text-slate-100"
    : "space-y-5 bg-transparent text-[#161A21]";
  const cardClass = isDarkMode
    ? "rounded-2xl border border-slate-700 bg-slate-900/95 p-5 shadow-sm"
    : "rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow-sm";
  const mutedTextClass = isDarkMode ? "text-slate-400" : "text-[#697586]";
  const headingTextClass = isDarkMode ? "font-semibold text-slate-100" : "font-semibold text-[#161A21]";
  const fieldClass = isDarkMode
    ? "w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-[#3C87E9]"
    : "w-full rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2.5 text-sm outline-none focus:border-[#3C87E9]";
  const rowClass = isDarkMode
    ? "rounded-xl border border-slate-700 bg-slate-800/80 p-3"
    : "rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] p-3";

  return (
    <div className={pageShellClass}>
      <PageHeader
        title="Settings"
        description="Manage your profile, security, and preferences from one polished workspace."
        action={
          <div className="flex items-center gap-2">
            <button onClick={() => void loadSettings()} className="flex items-center gap-2 rounded-lg border border-[#D9E2EC] bg-white px-3 py-2 text-sm font-medium text-[#161A21] transition hover:bg-[#F5F8FC]">
              <RefreshCw className="h-4 w-4" />
              Reset
            </button>
            <button onClick={() => void handleSave()} disabled={saving || !hasChanges} className="flex items-center gap-2 rounded-lg bg-[#3C87E9] px-3 py-2 text-sm font-medium text-white transition hover:bg-[#2d72c7] disabled:cursor-not-allowed disabled:bg-[#9CBFE9]">
              <Save className="h-4 w-4" />
              {saving ? "Saving..." : "Save changes"}
            </button>
          </div>
        }
      />

      {loading ? (
        <div className={isDarkMode ? "rounded-2xl border border-slate-700 bg-slate-900/95 p-6 shadow-sm" : "rounded-2xl border border-[#D9E2EC] bg-white p-6 shadow-sm"}>
          <div className="animate-pulse space-y-4">
            <div className="h-4 w-40 rounded bg-gray-200" />
            <div className="h-10 rounded-lg bg-gray-200" />
            <div className="h-10 rounded-lg bg-gray-200" />
            <div className="h-10 rounded-lg bg-gray-200" />
          </div>
        </div>
      ) : (
        <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-[#EAF4FF] p-2.5 text-[#3C87E9]">
                  <UserRound className="h-5 w-5" />
                </div>
                <div>
                  <p className={headingTextClass}>Profile settings</p>
                  <p className={mutedTextClass}>Keep your account information current.</p>
                </div>
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <label className={mutedTextClass}>
                  <span className={`mb-1.5 block font-medium ${isDarkMode ? "text-slate-100" : "text-[#161A21]"}`}>Full name</span>
                  <input value={form.fullName} onChange={(event) => handleFieldChange("fullName", event.target.value)} className={fieldClass} />
                </label>
                <label className={mutedTextClass}>
                  <span className={`mb-1.5 block font-medium ${isDarkMode ? "text-slate-100" : "text-[#161A21]"}`}>Email</span>
                  <input value={form.email} onChange={(event) => handleFieldChange("email", event.target.value)} className={fieldClass} />
                </label>
                <label className={mutedTextClass}>
                  <span className={`mb-1.5 block font-medium ${isDarkMode ? "text-slate-100" : "text-[#161A21]"}`}>Phone</span>
                  <input value={form.phone} onChange={(event) => handleFieldChange("phone", event.target.value)} className={fieldClass} />
                </label>
                <label className={mutedTextClass}>
                  <span className={`mb-1.5 block font-medium ${isDarkMode ? "text-slate-100" : "text-[#161A21]"}`}>Timezone</span>
                  <select value={form.timezone} onChange={(event) => handleFieldChange("timezone", event.target.value)} className={fieldClass}>
                    {timezoneOptions.map((timezone) => (
                      <option key={timezone} value={timezone}>
                        {timezone}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <div className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-[#EAF4FF] p-2.5 text-[#3C87E9]">
                  <BellRing className="h-5 w-5" />
                </div>
                <div>
                  <p className={headingTextClass}>Notifications</p>
                  <p className={mutedTextClass}>Choose what matters most to your team.</p>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {[
                  { key: "weeklyDigest" as const, label: "Weekly digest", checked: form.weeklyDigest, description: "Receive a concise summary every Monday" },
                  { key: "productAlerts" as const, label: "Product updates", checked: form.productAlerts, description: "Stay alerted about inventory or pricing changes" },
                  { key: "securityAlerts" as const, label: "Security alerts", checked: form.securityAlerts, description: "Get instant updates about account activity" },
                ].map((item) => (
                  <label key={item.key} className={rowClass + " flex items-start justify-between gap-3"}>
                    <div>
                      <p className={isDarkMode ? "font-medium text-slate-100" : "font-medium text-[#161A21]"}>{item.label}</p>
                      <p className={`mt-1 text-sm ${mutedTextClass}`}>{item.description}</p>
                    </div>
                    <input type="checkbox" checked={item.checked} onChange={(event) => handleFieldChange(item.key, event.target.checked)} className="mt-1 h-4 w-4 rounded border-[#D9E2EC] text-[#3C87E9] focus:ring-[#3C87E9]" />
                  </label>
                ))}
              </div>

              {enabledNotifications === 0 ? <div className={`mt-3 rounded-xl border border-dashed p-3 text-sm ${isDarkMode ? "border-slate-700 bg-slate-800/70 text-slate-400" : "border-[#D9E2EC] bg-[#F7FAFD] text-[#697586]"}`}>No notification channels are enabled yet.</div> : null}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-[#EAF4FF] p-2.5 text-[#3C87E9]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className={headingTextClass}>Security & preferences</p>
                  <p className={mutedTextClass}>Protect access and personalize the workspace.</p>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <label className={mutedTextClass}>
                  <span className={`mb-1.5 block font-medium ${isDarkMode ? "text-slate-100" : "text-[#161A21]"}`}>Role</span>
                  <input value={form.role} onChange={(event) => handleFieldChange("role", event.target.value)} className={fieldClass} />
                </label>
                <label className={mutedTextClass}>
                  <span className={`mb-1.5 block font-medium ${isDarkMode ? "text-slate-100" : "text-[#161A21]"}`}>Preferred language</span>
                  <select value={form.language} onChange={(event) => handleFieldChange("language", event.target.value)} className={fieldClass}>
                    <option value="English">English</option>
                    <option value="Spanish">Spanish</option>
                    <option value="German">German</option>
                  </select>
                </label>
                <label className={mutedTextClass}>
                  <span className={`mb-1.5 block font-medium ${isDarkMode ? "text-slate-100" : "text-[#161A21]"}`}>New password</span>
                  <input type="password" value={form.newPassword} onChange={(event) => handleFieldChange("newPassword", event.target.value)} className={fieldClass} placeholder="Leave blank to keep current" />
                </label>
                <label className={mutedTextClass}>
                  <span className={`mb-1.5 block font-medium ${isDarkMode ? "text-slate-100" : "text-[#161A21]"}`}>Confirm password</span>
                  <input type="password" value={form.confirmPassword} onChange={(event) => handleFieldChange("confirmPassword", event.target.value)} className={fieldClass} />
                </label>
              </div>
            </div>

            <div className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-[#EAF4FF] p-2.5 text-[#3C87E9]">
                  <Lock className="h-5 w-5" />
                </div>
                <div>
                  <p className={headingTextClass}>Account controls</p>
                  <p className={mutedTextClass}>Enable security features and personalize the interface.</p>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <label className={`${rowClass} flex items-center justify-between`}>
                  <div>
                    <p className={isDarkMode ? "font-medium text-slate-100" : "font-medium text-[#161A21]"}>Two-factor authentication</p>
                    <p className={`mt-1 text-sm ${mutedTextClass}`}>Require a second sign-in step for extra protection.</p>
                  </div>
                  <input type="checkbox" checked={form.twoFactor} onChange={(event) => handleFieldChange("twoFactor", event.target.checked)} className="h-4 w-4 rounded border-[#D9E2EC] text-[#3C87E9] focus:ring-[#3C87E9]" />
                </label>
                <label className={`${rowClass} flex items-center justify-between`}>
                  <div>
                    <p className={isDarkMode ? "font-medium text-slate-100" : "font-medium text-[#161A21]"}>Dark mode</p>
                    <p className={`mt-1 text-sm ${mutedTextClass}`}>Switch the interface to a calmer nighttime palette.</p>
                  </div>
                  <input type="checkbox" checked={form.darkMode} onChange={(event) => handleFieldChange("darkMode", event.target.checked)} className="h-4 w-4 rounded border-[#D9E2EC] text-[#3C87E9] focus:ring-[#3C87E9]" />
                </label>
              </div>
            </div>

            {(error || success) ? (
              <div className={`rounded-2xl border p-4 ${error ? "border-rose-200 bg-rose-50" : "border-emerald-200 bg-emerald-50"}`}>
                <div className="flex items-start gap-2">
                  {error ? <ShieldCheck className="mt-0.5 h-4 w-4 text-rose-600" /> : <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />}
                  <div>
                    <p className={`text-sm font-medium ${error ? "text-rose-700" : "text-emerald-700"}`}>{error || success}</p>
                    <p className="mt-1 text-sm text-[#697586]">{error ? "Please adjust the highlighted values and try again." : "Your preferences are now updated across the workspace."}</p>
                  </div>
                </div>
              </div>
            ) : null}

            <div className="flex items-center justify-end gap-2">
              <button onClick={handleCancel} disabled={!hasChanges} className="rounded-lg border border-[#D9E2EC] bg-white px-3 py-2 text-sm font-medium text-[#161A21] transition hover:bg-[#F5F8FC] disabled:cursor-not-allowed disabled:opacity-60">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
