import { Search } from "lucide-react";

export default function SearchBar({ value, onChange }) {
  return (
    <div
      className="
        flex
        items-center
        gap-4
        w-full
        bg-card
        border
        border-line
        rounded-full
        px-5
        py-3
        shadow-sm
        hover:border-primary/25
        focus-within:border-primary
        focus-within:ring-2
        focus-within:ring-primary/15
        transition-all
      "
    >
      <Search
        size={18}
        className="text-muted"
      />

      <input
        value={value}
        onChange={onChange}
        type="text"
        placeholder="Search photos, photographers..."
          className="
    search-input      
    flex-1
    bg-transparent
    border-none
    outline-none
    ring-0
    shadow-none
    appearance-none
    focus:outline-none
    focus:ring-0
    focus:shadow-none
    text-sm
    text-ink
    placeholder:text-muted
        "
      />
    </div>
  );
}