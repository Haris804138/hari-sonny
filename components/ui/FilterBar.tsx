import type { ChangeEvent } from "react";

interface FilterValues {
  status: string;
  from: string;
  to: string;
}

interface FilterBarProps<T extends FilterValues = FilterValues> {
  /** List of status options shown in the dropdown. */
  statusOptions: readonly string[];
  /** Current filter values controlled by the parent page. */
  values: T;
  /** Fired whenever any filter input changes. */
  onChange: (values: T) => void;
}

export default function FilterBar<T extends FilterValues = FilterValues>({
  statusOptions,
  values,
  onChange,
}: FilterBarProps<T>) {
  const handleFieldChange = (field: keyof T, value: string) => {
    onChange({ ...values, [field]: value } as T);
  };

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-[#D3DCE3] bg-white p-3 sm:flex-row sm:items-center">
      <select
        value={values.status}
        onChange={(event: ChangeEvent<HTMLSelectElement>) =>
          handleFieldChange("status", event.target.value)
        }
        className="w-full rounded-lg border border-[#D3DCE3] bg-white px-3 py-2 text-sm text-[#161A21] outline-none sm:w-auto"
      >
        {statusOptions.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <input
          type="date"
          value={values.from}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            handleFieldChange("from", event.target.value)
          }
          className="w-full rounded-lg border border-[#D3DCE3] bg-white px-3 py-2 text-sm text-[#161A21] outline-none sm:w-auto"
        />
        <span className="text-sm text-[#697586]">to</span>
        <input
          type="date"
          value={values.to}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            handleFieldChange("to", event.target.value)
          }
          className="w-full rounded-lg border border-[#D3DCE3] bg-white px-3 py-2 text-sm text-[#161A21] outline-none sm:w-auto"
        />
      </div>
    </div>
  );
}
