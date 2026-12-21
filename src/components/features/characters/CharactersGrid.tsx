import { Character } from "@/types/Character";
import { CharacterCard } from "@/components/features/characters/CharacterCard";

interface CharactersGridProps {
  characters: Character[];
  selectedCharacterId?: number;
  onSelectCharacter: (character: Character) => void;
}

export function CharactersGrid({
  characters,
  selectedCharacterId,
  onSelectCharacter,
}: CharactersGridProps) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      {characters.map((character) => (
        <CharacterCard
          key={character.id}
          character={character}
          isSelected={character.id === selectedCharacterId}
          onSelect={onSelectCharacter}
        />
      ))}
    </ul>
  );
}