'use client';

import {
  FavoriteCharacter,
  FavoriteEpisode,
  FavoriteLocation,
  useFavorites,
} from '@/context/FavoritesContext';

type FavoriteButtonProps = (
  | { type: 'character'; item: FavoriteCharacter }
  | { type: 'episode'; item: FavoriteEpisode }
  | { type: 'location'; item: FavoriteLocation }
) & {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

const ICON_SIZES = {
  sm: 'h-5 w-5',
  md: 'h-6 w-6',
  lg: 'h-8 w-8',
};

export function FavoriteButton(props: FavoriteButtonProps) {
  const { size = 'md', className = '' } = props;
  const {
    isCharacterFavorite,
    isEpisodeFavorite,
    isLocationFavorite,
    toggleCharacter,
    toggleEpisode,
    toggleLocation,
  } = useFavorites();

  const isActive =
    props.type === 'character'
      ? isCharacterFavorite(props.item.id)
      : props.type === 'episode'
        ? isEpisodeFavorite(props.item.id)
        : isLocationFavorite(props.item.id);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (props.type === 'character') {
      toggleCharacter(props.item);
    } else if (props.type === 'episode') {
      toggleEpisode(props.item);
    } else {
      toggleLocation(props.item);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isActive}
      aria-label={
        isActive
          ? `Remove ${props.item.name} from favorites`
          : `Add ${props.item.name} to favorites`
      }
      title={isActive ? 'Remove from favorites' : 'Add to favorites'}
      className={`inline-flex shrink-0 items-center justify-center rounded-full p-1 text-[#11B0C8] transition-transform duration-150 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11B0C8] active:scale-95 ${className}`}
    >
      <svg
        className={ICON_SIZES[size]}
        viewBox="0 0 24 24"
        fill={isActive ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 20.4s-7.2-4.6-9.5-9.1C.8 7.9 2.7 4 6.7 4c2.1 0 3.7 1.1 5.3 2.9C13.6 5.1 15.2 4 17.3 4c4 0 5.9 3.9 4.2 7.3-2.3 4.5-9.5 9.1-9.5 9.1Z" />
      </svg>
    </button>
  );
}
