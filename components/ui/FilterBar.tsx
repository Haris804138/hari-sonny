import type { ChangeEvent } from "react";

interface FilterValues {
  status: string;
  from: string;
  to: string;
}

interface FilterBarProps {
  /** List of status options shown in the dropdown. */
  statusOptions: string[];
  /** Current filter values controlled by the parent page. */
  values: FilterValues;
  /** Fired whenever any filter input changes. */
  onChange: (values: FilterValues) => void;
}

export default function FilterBar({ statusOptions, values, onChange }: FilterBarProps) {
  const handleFieldChange = (field: keyof FilterValues, value: string) => {
    onChange({ ...values, [field]: value });
  };

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[#D3DCE3] bg-white p-3">
      <select
        value={values.status}
        onChange={(event: ChangeEvent<HTMLSelectElement>) =>
          handleFieldChange("status", event.target.value)
        }
        className="rounded-lg border border-[#D3DCE3] bg-white px-3 py-2 text-sm text-[#161A21] outline-none"
      >
        {statusOptions.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <div className="flex items-center gap-2">
        <input
          type="date"
          value={values.from}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            handleFieldChange("from", event.target.value)
          }
          className="rounded-lg border border-[#D3DCE3] bg-white px-3 py-2 text-sm text-[#161A21] outline-none"
        />
        <span className="text-sm text-[#697586]">to</span>
        <input
          type="date"
          value={values.to}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            handleFieldChange("to", event.target.value)
          }
          className="rounded-lg border border-[#D3DCE3] bg-white px-3 py-2 text-sm text-[#161A21] outline-none"
        />
      </div>
    </div>
  );
}
