import { useState } from "react";
import { Search } from "lucide-react";

interface Props {
  onSearch: (city: string) => void;
}

export const SearchBar = ({ onSearch }: Props) => {
  const [value, setValue] = useState("Bogotá");

  return (
    <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3">
      <Search size={18} className="text-white/60" />
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch(value)}
        placeholder="Search city"
        className="w-full bg-transparent text-white outline-none placeholder:text-white/40"
      />
    </div>
  );
};