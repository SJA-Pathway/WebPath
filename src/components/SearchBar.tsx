"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";

interface SearchBarProps {
  placeholder?: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ placeholder = "Search…", onChange }: SearchBarProps) {
  const [value, setValue] = useState("");

  const update = (v: string) => {
    setValue(v);
    onChange(v);
  };

  return (
    <div className="group relative">
      <label htmlFor="search" className="sr-only">
        Search paths
      </label>
      <Search size={20} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-ink-3 transition-colors group-focus-within:text-accent" />
      <input
        id="search"
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={(e) => update(e.target.value)}
        className="h-16 w-full rounded-full border border-line bg-card pl-14 pr-14 text-base text-ink shadow-soft outline-none transition-all placeholder:text-ink-3 focus:border-accent focus:ring-4 focus:ring-accent/15 [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => update("")}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full text-ink-3 transition-colors hover:bg-paper-2 hover:text-ink"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
}
