import React from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar = ({ value, onChange }: SearchBarProps) => {
  return (

    <div>
      <input
        type="text"
        placeholder="Search by Product Name or SKU..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none text-[#161A21] focus:border-blue-500 placeholder:text-gray-400"
      />
    </div>
  );
};

export default SearchBar;