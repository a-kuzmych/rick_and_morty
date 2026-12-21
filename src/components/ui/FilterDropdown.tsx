interface FilterDropdownProps {
  title: string;
  options: string[];
  selectedValues: string[];
  onFilterChange: (value: string) => void;
}

export function FilterDropdown({
  title,
  options,
  selectedValues,
  onFilterChange,
}: FilterDropdownProps) {
  const hasSelection = selectedValues.length > 0;

  return (
    <details className="group relative">
      <summary
        className={`flex cursor-pointer list-none items-center justify-between gap-2 rounded-full border px-4 py-2 text-sm transition-colors whitespace-nowrap ${
          hasSelection
            ? "border-[#11B0C8] bg-[#11B0C8]/15 text-[#11B0C8]"
            : "border-[#454549] bg-[#2D2D30] text-[#E5E5E5] hover:border-[#11B0C8]"
        }`}
      >
        <span>{title}</span>
        <svg
          className="h-3.5 w-3.5 shrink-0 transition-transform group-open:rotate-180"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>

      <div className="absolute right-0 z-20 mt-2 min-w-[150px] max-h-60 overflow-auto rounded-xl border border-[#454549] bg-[#252528] p-1.5 shadow-xl">
        {options.map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#E5E5E5] transition-colors hover:bg-[#343438]"
          >
            <input
              type="checkbox"
              checked={selectedValues.includes(option)}
              onChange={() => onFilterChange(option)}
              className="accent-[#11B0C8]"
            />
            {option}
          </label>
        ))}
      </div>
    </details>
  );
}