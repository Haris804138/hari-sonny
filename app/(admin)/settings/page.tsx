"use client";

import { useEffect, useMemo, useState } from "react";
import { BellRing, CheckCircle2, Lock, RefreshCw, Save, ShieldCheck, UserRound } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { useToast } from "@/components/ui/Toast";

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
  const toast = useToast();
  const [form, setForm] = useState<SettingsForm>(initialSettings);
  const [initialValues, setInitialValues] = useState<SettingsForm>(initialSettings);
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
      setForm(initialSettings);
      setInitialValues(initialSettings);
    } catch {
      setError("We could not load your settings. Please retry in a moment.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadSettings();
  }, []);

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
      toast.error(validationError);
      return;
    }

    setSaving(true);
    setError("");
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setInitialValues(form);
      setSuccess("Changes saved successfully.");
      toast.success("Settings saved successfully");
    } catch {
      setError("We could not save your settings. Please try again.");
      toast.error("Could not save settings");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setForm(initialValues);
    setError("");
    setSuccess("");
    toast.info("Changes discarded");
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Settings"
        description="Manage your profile, security, and preferences from one polished workspace."
        action={
          <div className="flex items-center gap-2">
            <button onClick={() => { void loadSettings(); toast.info("Settings reset to last saved"); }} className="press flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-[#161A21] transition hover:bg-slate-50">
              <RefreshCw className="h-4 w-4" />
              Reset
            </button>
            <button onClick={() => void handleSave()} disabled={saving || !hasChanges} className="press flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] transition-all hover:shadow-[0_10px_26px_-6px_rgba(37,99,235,0.65)] disabled:cursor-not-allowed disabled:opacity-60">
              <Save className="h-4 w-4" />
              {saving ? "Saving..." : "Save changes"}
            </button>
          </div>
        }
      />

      {loading ? (
        <div className="rounded-2xl border border-[#D9E2EC] bg-white p-6 shadow-sm">
          <div className="space-y-4">
            <div className="h-4 w-40 rounded shimmer" />
            <div className="h-10 rounded-lg shimmer" />
            <div className="h-10 rounded-lg shimmer" />
            <div className="h-10 rounded-lg shimmer" />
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
                  <p className="font-semibold text-[#161A21]">Profile settings</p>
                  <p className="text-sm text-[#697586]">Keep your account information current.</p>
                </div>
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <label className="text-sm text-[#697586]">
                  <span className="mb-1.5 block font-medium text-[#161A21]">Full name</span>
                  <input value={form.fullName} onChange={(event) => handleFieldChange("fullName", event.target.value)} className="w-full rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2.5 text-sm outline-none focus:border-[#3C87E9]" />
                </label>
                <label className="text-sm text-[#697586]">
                  <span className="mb-1.5 block font-medium text-[#161A21]">Email</span>
                  <input value={form.email} onChange={(event) => handleFieldChange("email", event.target.value)} className="w-full rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2.5 text-sm outline-none focus:border-[#3C87E9]" />
                </label>
                <label className="text-sm text-[#697586]">
                  <span className="mb-1.5 block font-medium text-[#161A21]">Phone</span>
                  <input value={form.phone} onChange={(event) => handleFieldChange("phone", event.target.value)} className="w-full rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2.5 text-sm outline-none focus:border-[#3C87E9]" />
                </label>
                <label className="text-sm text-[#697586]">
                  <span className="mb-1.5 block font-medium text-[#161A21]">Timezone</span>
                  <input value={form.timezone} onChange={(event) => handleFieldChange("timezone", event.target.value)} className="w-full rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2.5 text-sm outline-none focus:border-[#3C87E9]" />
                </label>
              </div>
            </div>

            <div className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-[#EAF4FF] p-2.5 text-[#3C87E9]">
                  <BellRing className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-[#161A21]">Notifications</p>
                  <p className="text-sm text-[#697586]">Choose what matters most to your team.</p>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {[
                  { key: "weeklyDigest" as const, label: "Weekly digest", checked: form.weeklyDigest, description: "Receive a concise summary every Monday" },
                  { key: "productAlerts" as const, label: "Product updates", checked: form.productAlerts, description: "Stay alerted about inventory or pricing changes" },
                  { key: "securityAlerts" as const, label: "Security alerts", checked: form.securityAlerts, description: "Get instant updates about account activity" },
                ].map((item) => (
                  <label key={item.key} className="flex items-start justify-between gap-3 rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] p-3">
                    <div>
                      <p className="font-medium text-[#161A21]">{item.label}</p>
                      <p className="mt-1 text-sm text-[#697586]">{item.description}</p>
                    </div>
                    <input type="checkbox" checked={item.checked} onChange={(event) => handleFieldChange(item.key, event.target.checked)} className="mt-1 h-4 w-4 rounded border-[#D9E2EC] text-[#3C87E9] focus:ring-[#3C87E9]" />
                  </label>
                ))}
              </div>

              {enabledNotifications === 0 ? <div className="mt-3 rounded-xl border border-dashed border-[#D9E2EC] bg-[#F7FAFD] p-3 text-sm text-[#697586]">No notification channels are enabled yet.</div> : null}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-[#EAF4FF] p-2.5 text-[#3C87E9]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-[#161A21]">Security & preferences</p>
                  <p className="text-sm text-[#697586]">Protect access and personalize the workspace.</p>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <label className="text-sm text-[#697586]">
                  <span className="mb-1.5 block font-medium text-[#161A21]">Role</span>
                  <input value={form.role} onChange={(event) => handleFieldChange("role", event.target.value)} className="w-full rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2.5 text-sm outline-none focus:border-[#3C87E9]" />
                </label>
                <label className="text-sm text-[#697586]">
                  <span className="mb-1.5 block font-medium text-[#161A21]">Preferred language</span>
                  <select value={form.language} onChange={(event) => handleFieldChange("language", event.target.value)} className="w-full rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2.5 text-sm outline-none focus:border-[#3C87E9]">
                    <option value="English">English</option>
                    <option value="Spanish">Spanish</option>
                    <option value="German">German</option>
                  </select>
                </label>
                <label className="text-sm text-[#697586]">
                  <span className="mb-1.5 block font-medium text-[#161A21]">New password</span>
                  <input type="password" value={form.newPassword} onChange={(event) => handleFieldChange("newPassword", event.target.value)} className="w-full rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2.5 text-sm outline-none focus:border-[#3C87E9]" placeholder="Leave blank to keep current" />
                </label>
                <label className="text-sm text-[#697586]">
                  <span className="mb-1.5 block font-medium text-[#161A21]">Confirm password</span>
                  <input type="password" value={form.confirmPassword} onChange={(event) => handleFieldChange("confirmPassword", event.target.value)} className="w-full rounded-lg border border-[#D9E2EC] bg-[#F7FAFD] px-3 py-2.5 text-sm outline-none focus:border-[#3C87E9]" />
                </label>
              </div>
            </div>

            <div className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-[#EAF4FF] p-2.5 text-[#3C87E9]">
                  <Lock className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-[#161A21]">Account controls</p>
                  <p className="text-sm text-[#697586]">Enable security features and personalize the interface.</p>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <label className="flex items-center justify-between rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] p-3">
                  <div>
                    <p className="font-medium text-[#161A21]">Two-factor authentication</p>
                    <p className="mt-1 text-sm text-[#697586]">Require a second sign-in step for extra protection.</p>
                  </div>
                  <input type="checkbox" checked={form.twoFactor} onChange={(event) => handleFieldChange("twoFactor", event.target.checked)} className="h-4 w-4 rounded border-[#D9E2EC] text-[#3C87E9] focus:ring-[#3C87E9]" />
                </label>
                <label className="flex items-center justify-between rounded-xl border border-[#D9E2EC] bg-[#F7FAFD] p-3">
                  <div>
                    <p className="font-medium text-[#161A21]">Dark mode</p>
                    <p className="mt-1 text-sm text-[#697586]">Switch the interface to a calmer nighttime palette.</p>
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
