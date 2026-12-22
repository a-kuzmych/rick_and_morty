'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { SearchBar } from '@/components/ui/SearchBar';
import { EpisodesGrid } from '@/components/features/episodes/EpisodesGrid';
import PaginationRounded from '@/components/ui/Pagination';
import { Episode } from '@/types/Episode';

function EpisodesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [featuredEpisode, setFeaturedEpisode] = useState<Episode | null>(null);
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get('name') || '',
  );
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(
    Number(searchParams.get('page')) || 1,
  );
  const [totalPages, setTotalPages] = useState(1);

  const updateURL = () => {
    const queryParams = new URLSearchParams();

    if (searchQuery) queryParams.set('name', searchQuery);
    queryParams.set('page', currentPage.toString());

    router.push(`?${queryParams.toString()}`);
  };

  const handleSelectEpisode = (episode: Episode) => {
    setFeaturedEpisode(episode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const fetchEpisodes = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(
          `https://rickandmortyapi.com/api/episode?name=${searchQuery}&page=${currentPage}`,
        );
        const data = await response.json();
        if (data.results) {
          const results: Episode[] = data.results;
          setEpisodes(results);
          setTotalPages(data.info?.pages || 1);
          setFeaturedEpisode(prev => prev ?? results[0] ?? null);
        } else {
          setEpisodes([]);
          setTotalPages(1);
        }
      } catch (error) {
        console.error('Error fetching episodes:', error);
        setEpisodes([]);
        setTotalPages(1);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEpisodes();
    updateURL();
  }, [searchQuery, currentPage]);

  return (
    <div className="min-h-screen bg-[#1E1E20] text-white">
      {/* Top logo bar + Featured episode */}
      <section className="mx-auto max-w-[1280px] px-6 pb-14 pt-8 md:px-10">
        <div className="mb-10 flex items-center justify-between">
          <Link href="/" className="relative block h-[50px] w-[170px]">
            <Image
              src="/logo.svg"
              alt="Rick and Morty"
              fill
              className="object-contain object-left"
              priority
            />
          </Link>
        </div>

        {featuredEpisode && (
          <div className="flex flex-col gap-5 py-4">
            <svg
              className="h-11 w-11 text-white"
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

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              {featuredEpisode.name}
            </h1>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-base text-[#E5E5E5] md:text-lg">
              <span className="inline-flex items-center gap-2.5">
                <svg
                  className="h-5 w-5 shrink-0 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                {featuredEpisode.air_date}
              </span>

              <span className="inline-flex items-center gap-2.5">
                <svg
                  className="h-5 w-5 shrink-0 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 6h14M3 12h10M3 18h10" />
                  <path d="m16 12 5 3-5 3v-6Z" />
                </svg>
                {featuredEpisode.episode}
              </span>
            </div>

            <div className="pt-4">
              <p className="inline-flex items-center gap-2.5 text-sm text-[#E5E5E5] md:text-base">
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
                  <path d="M9 10h.01M15 10h.01M8.5 14.5c1.5 1.5 5.5 1.5 7 0" />
                </svg>
                <span>
                  {featuredEpisode.characters.length}{' '}
                  {featuredEpisode.characters.length === 1
                    ? 'character'
                    : 'characters'}{' '}
                  appeared in this episode
                </span>
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Cyan Divider */}
      <div className="h-[2px] w-full bg-[#11B0C8]" />

      {/* More episodes section */}
      <section className="mx-auto max-w-[1280px] px-6 py-12 md:px-10">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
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
              <rect x="2" y="4" width="20" height="16" rx="3" />
              <path d="m10 9 5 3-5 3V9Z" />
            </svg>
            <h2 className="text-xl font-bold leading-tight text-white">
              More
              <br />
              episodes
            </h2>
          </div>

          <div className="w-full sm:w-72">
            <SearchBar
              placeholder="Search episodes..."
              value={searchQuery}
              onChange={setSearchQuery}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="rounded-2xl bg-[#2D2D30] py-16 text-center text-[#9CA3AF]">
            Loading...
          </div>
        ) : episodes.length > 0 ? (
          <>
            <EpisodesGrid
              episodes={episodes}
              selectedEpisodeId={featuredEpisode?.id}
              onSelectEpisode={handleSelectEpisode}
            />
            <PaginationRounded
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        ) : (
          <div className="rounded-2xl bg-[#2D2D30] py-16 text-center text-[#9CA3AF]">
            No episodes found.
          </div>
        )}
      </section>
    </div>
  );
}

export default function EpisodesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#1E1E20] p-10 text-center text-[#9CA3AF]">
          Loading...
        </div>
      }
    >
      <EpisodesContent />
    </Suspense>
  );
}
