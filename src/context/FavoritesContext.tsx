"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export interface FavoriteCharacter {
  id: number;
  name: string;
  image: string;
  status: string;
  species: string;
}

export interface FavoriteEpisode {
  id: number;
  name: string;
  episode: string;
  air_date: string;
}

export interface FavoriteLocation {
  id: number;
  name: string;
  type?: string;
  dimension?: string;
}

interface FavoritesState {
  characters: FavoriteCharacter[];
  episodes: FavoriteEpisode[];
  locations: FavoriteLocation[];
}

interface FavoritesContextValue {
  favorites: FavoritesState;
  totalCount: number;
  isCharacterFavorite: (id: number) => boolean;
  isEpisodeFavorite: (id: number) => boolean;
  isLocationFavorite: (id: number) => boolean;
  toggleCharacter: (character: FavoriteCharacter) => void;
  toggleEpisode: (episode: FavoriteEpisode) => void;
  toggleLocation: (location: FavoriteLocation) => void;
}

const STORAGE_KEY = "rick_and_morty_favorites";

const EMPTY_STATE: FavoritesState = {
  characters: [],
  episodes: [],
  locations: [],
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<FavoritesState>(EMPTY_STATE);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<FavoritesState>;
        setFavorites({
          characters: Array.isArray(parsed.characters) ? parsed.characters : [],
          episodes: Array.isArray(parsed.episodes) ? parsed.episodes : [],
          locations: Array.isArray(parsed.locations) ? parsed.locations : [],
        });
      }
    } catch {
      // ignore corrupted storage
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // ignore storage quota errors
    }
  }, [favorites, isHydrated]);

  const toggleCharacter = useCallback((character: FavoriteCharacter) => {
    setFavorites((prev) => {
      const exists = prev.characters.some((item) => item.id === character.id);
      return {
        ...prev,
        characters: exists
          ? prev.characters.filter((item) => item.id !== character.id)
          : [...prev.characters, character],
      };
    });
  }, []);

  const toggleEpisode = useCallback((episode: FavoriteEpisode) => {
    setFavorites((prev) => {
      const exists = prev.episodes.some((item) => item.id === episode.id);
      return {
        ...prev,
        episodes: exists
          ? prev.episodes.filter((item) => item.id !== episode.id)
          : [...prev.episodes, episode],
      };
    });
  }, []);

  const toggleLocation = useCallback((location: FavoriteLocation) => {
    setFavorites((prev) => {
      const exists = prev.locations.some((item) => item.id === location.id);
      return {
        ...prev,
        locations: exists
          ? prev.locations.filter((item) => item.id !== location.id)
          : [...prev.locations, location],
      };
    });
  }, []);

  const isCharacterFavorite = useCallback(
    (id: number) => favorites.characters.some((item) => item.id === id),
    [favorites.characters]
  );

  const isEpisodeFavorite = useCallback(
    (id: number) => favorites.episodes.some((item) => item.id === id),
    [favorites.episodes]
  );

  const isLocationFavorite = useCallback(
    (id: number) => favorites.locations.some((item) => item.id === id),
    [favorites.locations]
  );

  const totalCount =
    favorites.characters.length +
    favorites.episodes.length +
    favorites.locations.length;

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        totalCount,
        isCharacterFavorite,
        isEpisodeFavorite,
        isLocationFavorite,
        toggleCharacter,
        toggleEpisode,
        toggleLocation,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
}