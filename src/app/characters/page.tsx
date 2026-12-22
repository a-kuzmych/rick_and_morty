'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { SearchBar } from '@/components/ui/SearchBar';
import { FilterDropdown } from '@/components/ui/FilterDropdown';
import { CharactersGrid } from '@/components/features/characters/CharactersGrid';
import { FavoriteButton } from '@/components/ui/FavoriteButton';
import PaginationRounded from '@/components/ui/Pagination';
import { Character } from '@/types/Character';

function getStatusColor(status: string) {
  const normalized = status.toLowerCase();
  if (normalized === 'alive') return 'text-[#44C765]';
  if (normalized === 'dead') return 'text-red-400';
  return 'text-gray-400';
}

function extractLocationId(url: string): number | null {
  const id = Number(url.split('/').filter(Boolean).pop());
  return Number.isFinite(id) && id > 0 ? id : null;
}

function CharactersContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [characters, setCharacters] = useState<Character[]>([]);
  const [featuredCharacter, setFeaturedCharacter] = useState<Character | null>(
    null,
  );
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get('name') || '',
  );
  const [selectedStatus, setSelectedStatus] = useState<string[]>(
    searchParams.get('status')?.split(',').filter(Boolean) || [],
  );
  const [selectedSpecies, setSelectedSpecies] = useState<string[]>(
    searchParams.get('species')?.split(',').filter(Boolean) || [],
  );
  const [selectedGender, setSelectedGender] = useState<string[]>(
    searchParams.get('gender')?.split(',').filter(Boolean) || [],
  );
  const [currentPage, setCurrentPage] = useState(
    Number(searchParams.get('page')) || 1,
  );
  const [totalPages, setTotalPages] = useState(1);

  const updateURL = () => {
    const queryParams = new URLSearchParams();

    if (searchQuery) queryParams.set('name', searchQuery);
    if (selectedStatus.length > 0)
      queryParams.set('status', selectedStatus.join(','));
    if (selectedSpecies.length > 0)
      queryParams.set('species', selectedSpecies.join(','));
    if (selectedGender.length > 0)
      queryParams.set('gender', selectedGender.join(','));
    queryParams.set('page', currentPage.toString());

    router.push(`?${queryParams.toString()}`);
  };

  const handleFilterChange = (
    value: string,
    selectedValues: string[],
    setFilter: React.Dispatch<React.SetStateAction<string[]>>,
  ) => {
    setFilter(selectedValues.includes(value) ? [] : [value]);
    setCurrentPage(1);
  };

  const handleSelectCharacter = (character: Character) => {
    setFeaturedCharacter(character);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const fetchCharacters = async () => {
      const queryParams = new URLSearchParams();
      queryParams.set('page', currentPage.toString());
      if (searchQuery) queryParams.set('name', searchQuery);
      if (selectedStatus.length > 0)
        queryParams.set('status', selectedStatus.join(','));
      if (selectedSpecies.length > 0)
        queryParams.set('species', selectedSpecies.join(','));
      if (selectedGender.length > 0)
        queryParams.set('gender', selectedGender.join(','));

      const url = `https://rickandmortyapi.com/api/character?${queryParams.toString()}`;
      const response = await fetch(url);
      const data = await response.json();

      const results: Character[] = data.results || [];
      setCharacters(results);
      setTotalPages(data.info?.pages || 1);
      setFeaturedCharacter(prev => prev ?? results[0] ?? null);
    };

    fetchCharacters();
    updateURL();
  }, [
    searchQuery,
    selectedStatus,
    selectedSpecies,
    selectedGender,
    currentPage,
  ]);

  const originId = featuredCharacter
    ? extractLocationId(featuredCharacter.origin.url)
    : null;
  const locationId = featuredCharacter
    ? extractLocationId(featuredCharacter.location.url)
    : null;

  return (
    <div className="min-h-screen bg-[#1E1E20] text-white">
      {/* Featured character */}
      <section className="mx-auto max-w-[1280px] px-6 pb-14 pt-8 md:px-10">
        {featuredCharacter && (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[320px_minmax(0,1fr)_auto] lg:items-end lg:gap-10">
            {/* Character Portrait */}
            <div className="aspect-[4/4.5] w-full max-w-[320px] overflow-hidden rounded-2xl bg-[#2D2D30]">
              <img
                src={featuredCharacter.image}
                alt={featuredCharacter.name}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Character Info */}
            <div className="flex flex-col gap-5 lg:self-center">
              <div className="flex items-center gap-3">
                <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
                  {featuredCharacter.name}
                </h1>
                <FavoriteButton
                  type="character"
                  size="lg"
                  item={{
                    id: featuredCharacter.id,
                    name: featuredCharacter.name,
                    image: featuredCharacter.image,
                    status: featuredCharacter.status,
                    species: featuredCharacter.species,
                  }}
                />
              </div>

              <div className="flex items-center gap-2.5 text-base text-[#E5E5E5] md:text-lg">
                <svg
                  className="h-5 w-5 shrink-0 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m10 9 5 3-5 3V9Z" />
                </svg>
                <span>
                  Appeared in {featuredCharacter.episode.length}{' '}
                  {featuredCharacter.episode.length === 1
                    ? 'episode'
                    : 'episodes'}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-base text-[#E5E5E5]">
                <span className="inline-flex items-center gap-2">
                  <svg
                    className={`h-5 w-5 shrink-0 ${getStatusColor(
                      featuredCharacter.status,
                    )}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                  {featuredCharacter.status}
                </span>

                <span className="inline-flex items-center gap-2">
                  <svg
                    className="h-5 w-5 shrink-0 text-white"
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
                  {featuredCharacter.species}
                </span>

                <span className="inline-flex items-center gap-2">
                  <svg
                    className="h-5 w-5 shrink-0 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 8V3M12 3l-2.5 2.5M12 3l2.5 2.5M12 16v5" />
                  </svg>
                  {featuredCharacter.gender}
                </span>
              </div>

              <div className="pt-2">
                <Link
                  href={`/characters/${featuredCharacter.id}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#11B0C8] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0e96ab]"
                >
                  <svg
                    className="h-4 w-4"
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
            </div>

            {/* Origin & Location Cards */}
            <div className="grid grid-cols-2 gap-4 lg:w-[360px]">
              <div className="flex flex-col items-center justify-between gap-3 rounded-2xl bg-[#2D2D30] p-5 text-center">
                <svg
                  className="h-9 w-9 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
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

                <div className="w-full min-w-0 space-y-1">
                  <p className="text-xs text-[#9CA3AF]">Origin</p>
                  <p className="line-clamp-2 text-sm font-medium text-[#11B0C8]">
                    {featuredCharacter.origin.name}
                  </p>
                </div>

                <Link
                  href="/locations"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#11B0C8] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#0e96ab]"
                >
                  <svg
                    className="h-3.5 w-3.5"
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

                {originId !== null && (
                  <FavoriteButton
                    type="location"
                    size="md"
                    item={{
                      id: originId,
                      name: featuredCharacter.origin.name,
                    }}
                  />
                )}
              </div>

              <div className="flex flex-col items-center justify-between gap-3 rounded-2xl bg-[#2D2D30] p-5 text-center">
                <svg
                  className="h-9 w-9 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>

                <div className="w-full min-w-0 space-y-1">
                  <p className="text-xs text-[#9CA3AF]">Location</p>
                  <p className="line-clamp-2 text-sm font-medium text-white">
                    {featuredCharacter.location.name}
                  </p>
                </div>

                <Link
                  href="/locations"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#11B0C8] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#0e96ab]"
                >
                  <svg
                    className="h-3.5 w-3.5"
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

                {locationId !== null && (
                  <FavoriteButton
                    type="location"
                    size="md"
                    item={{
                      id: locationId,
                      name: featuredCharacter.location.name,
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Cyan Divider */}
      <div className="h-[2px] w-full bg-[#11B0C8]" />

      {/* More characters section */}
      <section className="mx-auto max-w-[1280px] px-6 py-12 md:px-10">
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex shrink-0 items-center gap-3">
            <svg
              className="h-8 w-8 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M9 10h.01M15 10h.01M8.5 14.5c1.5 1.5 5.5 1.5 7 0" />
            </svg>
            <h2 className="text-xl font-bold leading-tight text-white">
              More
              <br />
              characters
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:flex-nowrap">
            <div className="w-full sm:w-64 lg:w-72">
              <SearchBar
                placeholder="Search characters..."
                value={searchQuery}
                onChange={setSearchQuery}
              />
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:flex sm:gap-2.5">
              <FilterDropdown
                title="Status"
                options={['Alive', 'Dead', 'Unknown']}
                selectedValues={selectedStatus}
                onFilterChange={value =>
                  handleFilterChange(value, selectedStatus, setSelectedStatus)
                }
              />
              <FilterDropdown
                title="Species"
                options={['Human', 'Alien']}
                selectedValues={selectedSpecies}
                onFilterChange={value =>
                  handleFilterChange(value, selectedSpecies, setSelectedSpecies)
                }
              />
              <FilterDropdown
                title="Gender"
                options={['Male', 'Female', 'Genderless', 'Unknown']}
                selectedValues={selectedGender}
                onFilterChange={value =>
                  handleFilterChange(value, selectedGender, setSelectedGender)
                }
              />
            </div>
          </div>
        </div>

        {characters.length > 0 ? (
          <CharactersGrid
            characters={characters}
            selectedCharacterId={featuredCharacter?.id}
            onSelectCharacter={handleSelectCharacter}
          />
        ) : (
          <div className="rounded-2xl bg-[#2D2D30] py-16 text-center text-[#9CA3AF]">
            No characters found.
          </div>
        )}

        <PaginationRounded
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </section>
    </div>
  );
}

export default function CharactersPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#1E1E20] p-10 text-center text-[#9CA3AF]">
          Loading...
        </div>
      }
    >
      <CharactersContent />
    </Suspense>
  );
}
