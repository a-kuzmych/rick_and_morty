import Link from "next/link";
import { Character } from "@/types/Character";
import { FavoriteButton } from "@/components/ui/FavoriteButton";

interface CharacterCardProps {
  character: Character;
  isSelected?: boolean;
  onSelect: (character: Character) => void;
}

function getStatusColor(status: string) {
  const normalized = status.toLowerCase();
  if (normalized === "alive") return "text-[#44C765]";
  if (normalized === "dead") return "text-red-400";
  return "text-gray-400";
}

export function CharacterCard({
  character,
  isSelected = false,
  onSelect,
}: CharacterCardProps) {
  return (
    <li
      onClick={() => onSelect(character)}
      className={`group flex flex-col justify-between rounded-2xl bg-[#2D2D30] p-4 cursor-pointer transition-all hover:ring-1 hover:ring-[#11B0C8] ${
        isSelected ? "ring-2 ring-[#11B0C8]" : "ring-1 ring-transparent"
      }`}
    >
      <div>
        <div className="mb-4 w-full aspect-square overflow-hidden rounded-xl bg-[#1E1E20]">
          <img
            src={character.image}
            alt={`Image of ${character.name}`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <div className="mb-2.5 flex items-center justify-between gap-2">
          <h3 className="min-w-0 text-base font-bold text-white truncate">
            {character.name}
          </h3>
          <FavoriteButton
            type="character"
            size="sm"
            item={{
              id: character.id,
              name: character.name,
              image: character.image,
              status: character.status,
              species: character.species,
            }}
          />
        </div>

        <div className="space-y-1.5 text-xs text-[#E5E5E5]">
          <p className="flex items-center gap-2">
            <svg
              className={`w-3.5 h-3.5 shrink-0 ${getStatusColor(character.status)}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
            <span className="truncate">{character.status}</span>
          </p>

          <p className="flex items-center gap-2">
            <svg
              className="w-3.5 h-3.5 shrink-0 text-[#9CA3AF]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M9 10h.01M15 10h.01M9 15c1.5 1.2 4.5 1.2 6 0" />
            </svg>
            <span className="truncate">{character.species}</span>
          </p>

          <p className="flex items-center gap-2">
            <svg
              className="w-3.5 h-3.5 shrink-0 text-[#9CA3AF]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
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
            <span className="truncate">{character.location.name}</span>
          </p>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <Link
          href={`/characters/${character.id}`}
          onClick={(e) => e.stopPropagation()}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
            isSelected
              ? "bg-[#11B0C8] text-white hover:bg-[#0e96ab]"
              : "bg-[#3A3A3E] text-white hover:bg-[#11B0C8]"
          }`}
        >
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 16v-4M12 8h.01" strokeLinecap="round" />
          </svg>
          Learn more
        </Link>
      </div>
    </li>
  );
}