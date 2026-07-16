import React from "react";

interface FilterDropdownProps {
    value: string;
    options: string[];
    onChange: (value: string) => void;
}

const FilterDropdown = ({
    value,
    options,
    onChange,
}: FilterDropdownProps) => {
    return (
        <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500 text-[#161A21]"
        >
            {options.map((option) => (
                <option key={option}>{option}</option>
            ))}
        </select>
    );
};

export default FilterDropdown;