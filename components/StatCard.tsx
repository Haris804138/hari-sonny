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
    <div className="bg-white rounded-lg p-6 border hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 bg-green-100 rounded-lg">
          <Icon className="w-5 h-5 text-green-600" />
        </div>
        <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
          isPositive 
            ? 'bg-green-100 text-green-600' 
            : 'bg-red-100 text-red-600'
        }`}>
          {change}
        </span>
      </div>
      <div className="text-sm text-gray-500 mb-1">{title}</div>
      <div className="text-2xl font-bold text-gray-900">{value}</div>
    </div>
  )
}