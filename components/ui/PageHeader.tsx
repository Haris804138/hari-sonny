import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export default function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[#D9E2EC] bg-white/90 px-5 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-xl font-semibold text-[#161A21]">{title}</h1>
        <p className="text-sm text-[#697586]">{description}</p>
      </div>

      {action ? <div className="flex items-center gap-2">{action}</div> : null}
    </div>
  );
}
