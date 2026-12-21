import { Episode } from "@/types/Episode";
import { EpisodeCard } from "@/components/features/episodes/EpisodeCard";

interface EpisodesGridProps {
  episodes: Episode[];
  selectedEpisodeId?: number;
  onSelectEpisode: (episode: Episode) => void;
}

export function EpisodesGrid({
  episodes,
  selectedEpisodeId,
  onSelectEpisode,
}: EpisodesGridProps) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {episodes.map((episode) => (
        <EpisodeCard
          key={episode.id}
          episode={episode}
          isSelected={episode.id === selectedEpisodeId}
          onSelect={onSelectEpisode}
        />
      ))}
    </ul>
  );
}