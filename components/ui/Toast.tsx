"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  CheckCircle2,
  XCircle,
  Info,
  AlertTriangle,
  X,
} from "lucide-react";

type ToastType = "success" | "error" | "info" | "warning";

type Toast = {
  id: number;
  message: string;
  type: ToastType;
};

type ToastContextValue = {
  toast: (message: string, type?: ToastType) => void;
  success: (message: string) => void;
  error: (message: string) => void;
  info: (message: string) => void;
  warning: (message: string) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

const config: Record<
  ToastType,
  { icon: typeof CheckCircle2; ring: string; iconColor: string; bar: string }
> = {
  success: {
    icon: CheckCircle2,
    ring: "border-emerald-100",
    iconColor: "text-emerald-500",
    bar: "bg-emerald-500",
  },
  error: {
    icon: XCircle,
    ring: "border-rose-100",
    iconColor: "text-rose-500",
    bar: "bg-rose-500",
  },
  info: {
    icon: Info,
    ring: "border-blue-100",
    iconColor: "text-blue-500",
    bar: "bg-blue-500",
  },
  warning: {
    icon: AlertTriangle,
    ring: "border-amber-100",
    iconColor: "text-amber-500",
    bar: "bg-amber-500",
  },
};

function ToastItem({
  toast,
  onDismiss,
}: {
  toast: Toast;
  onDismiss: (id: number) => void;
}) {
  const { icon: Icon, ring, iconColor, bar } = config[toast.type];

  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), 3200);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  return (
    <div
      className={`animate-fade-in-left pointer-events-auto relative flex w-80 items-start gap-3 overflow-hidden rounded-xl border bg-white px-4 py-3 shadow-lg ${ring}`}
      role="status"
    >
      <span className={`absolute inset-y-0 left-0 w-1 ${bar}`} />
      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${iconColor}`} />
      <p className="flex-1 text-sm font-medium text-slate-700">{toast.message}</p>
      <button
        onClick={() => onDismiss(toast.id)}
        className="press rounded-md p-0.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
        aria-label="Dismiss"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback((message: string, type: ToastType = "info") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
  }, []);

  const value: ToastContextValue = {
    toast,
    success: (m) => toast(m, "success"),
    error: (m) => toast(m, "error"),
    info: (m) => toast(m, "info"),
    warning: (m) => toast(m, "warning"),
  };

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed right-5 top-5 z-[100] flex flex-col gap-2">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    // Graceful fallback so components never crash outside the provider.
    const noop = (message: string) => {
      if (typeof window !== "undefined") console.info("[toast]", message);
    };
    return {
      toast: noop,
      success: noop,
      error: noop,
      info: noop,
      warning: noop,
    };
  }
  return ctx;
}
