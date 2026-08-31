import { LucideIcon } from "lucide-react"

interface StatCardProps {
  title: string
  value: string
  icon: LucideIcon
  change: string
  isPositive: boolean
}

export default function StatCard({ title, value, icon: Icon, change, isPositive }: StatCardProps) {
  return (
    <div className="hover-lift animate-fade-in-up group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-15" />

      <div className="mb-4 flex items-start justify-between">
        <div className="rounded-xl bg-blue-50 p-3 text-blue-600 transition-transform duration-300 group-hover:scale-110">
          <Icon className="h-5 w-5" />
        </div>
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
          isPositive
            ? 'bg-emerald-50 text-emerald-600'
            : 'bg-rose-50 text-rose-600'
        }`}>
          {change}
        </span>
      </div>
      <div className="mb-1 text-sm text-slate-500">{title}</div>
      <div className="font-mono-nums text-2xl font-bold text-slate-900">{value}</div>
    </div>
  )
}
