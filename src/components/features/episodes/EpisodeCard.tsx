import { Episode } from "@/types/Episode";

interface EpisodeCardProps {
  episode: Episode;
  isSelected?: boolean;
  onSelect: (episode: Episode) => void;
}

export function EpisodeCard({
  episode,
  isSelected = false,
  onSelect,
}: EpisodeCardProps) {
  const titleText = `${episode.name} | ${episode.episode}`;

  return (
    <li
      onClick={() => onSelect(episode)}
      className={`group flex flex-col justify-between gap-4 rounded-xl bg-[#2D2D30] p-4 cursor-pointer transition-all hover:ring-1 hover:ring-[#11B0C8] ${
        isSelected ? "ring-2 ring-[#11B0C8]" : "ring-1 ring-transparent"
      }`}
    >
      <div className="flex items-center gap-2 min-w-0">
        <svg
          className="h-4 w-4 shrink-0 text-white"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="4" width="20" height="16" rx="3" />
          <path d="m10 9 5 3-5 3V9Z" />
        </svg>
        <h3
          title={titleText}
          className="truncate text-sm font-medium text-white"
        >
          {titleText}
        </h3>
      </div>

      <div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(episode);
          }}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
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
      </div>
    </li>
  );
}