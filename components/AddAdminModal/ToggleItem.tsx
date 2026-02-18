import { useState } from "react";

export default function ToggleItem({ label }: { label: string }) {
  const [on, setOn] = useState(label === "Active");

  return (
    <div
      onClick={() => setOn(!on)}
      className="flex items-center gap-2 bg-[#e9eff7] px-3 py-2 rounded-lg cursor-pointer"
    >
      <span className="text-sm font-medium">{label}</span>

      {/* toggle */}
      <div
        className={`w-9 h-5 rounded-full flex items-center px-1 transition ${
          on ? "bg-blue-500" : "bg-gray-300"
        }`}
      >
        <div
          className={`w-4 h-4 bg-white rounded-full transition ${
            on ? "ml-auto" : ""
          }`}
        />
      </div>
    </div>
  );
}
