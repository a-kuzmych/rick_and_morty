import { Location } from "@/types/Location";

interface LocationCardProps {
  location: Location;
  isSelected?: boolean;
  onSelect: (location: Location) => void;
}

export function LocationCard({
  location,
  isSelected = false,
  onSelect,
}: LocationCardProps) {
  return (
    <li
      onClick={() => onSelect(location)}
      className={`group flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#2D2D30] p-5 text-center cursor-pointer transition-all hover:ring-1 hover:ring-[#11B0C8] ${
        isSelected ? "ring-2 ring-[#11B0C8]" : "ring-1 ring-transparent"
      }`}
    >
      <svg
        className="h-9 w-9 shrink-0 text-white"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <circle cx="12" cy="12" r="6" />
        <ellipse
          cx="12"
          cy="12"
          rx="11"
          ry="4"
          transform="rotate(-22 12 12)"
        />
      </svg>

      <div className="min-w-0 w-full space-y-1">
        <p className="truncate text-xs text-[#E5E5E5]" title={location.type}>
          {location.type}
        </p>
        <h3
          className="line-clamp-2 text-sm font-medium leading-snug text-[#11B0C8]"
          title={location.name}
        >
          {location.name}
        </h3>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSelect(location);
        }}
        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
          isSelected
            ? "bg-[#11B0C8] text-white hover:bg-[#0e96ab]"
            : "bg-[#3A3A3E] text-white hover:bg-[#11B0C8]"
        }`}
      >
        <svg
          className="h-3.5 w-3.5 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 16v-4M12 8h.01" strokeLinecap="round" />
        </svg>
        Learn more
      </button>
    </li>
  );
}