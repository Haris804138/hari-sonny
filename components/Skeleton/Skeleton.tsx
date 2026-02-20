export default function Skeleton() {
  return (
    <div className="grid grid-cols-4 gap-6">
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="bg-white border border-[#B8C4D4] rounded-2xl p-6 animate-pulse"
        >
          {/* top */}
          <div className="flex gap-3 items-center mb-6">
            <div className="w-10 h-10 bg-gray-200 rounded-full"></div>

            <div className="flex-1 space-y-2">
              <div className="h-3 bg-gray-200 rounded w-32"></div>
              <div className="h-3 bg-gray-200 rounded w-24"></div>
            </div>
          </div>

          {/* role */}
          <div className="border-b pb-6 mb-6">
            <div className="h-3 bg-gray-200 rounded w-20 mb-3"></div>
            <div className="h-3 bg-gray-200 rounded w-16"></div>
          </div>

          {/* buttons */}
          <div className="flex justify-end gap-3">
            <div className="w-8 h-8 bg-gray-200 rounded"></div>
            <div className="w-8 h-8 bg-gray-200 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
