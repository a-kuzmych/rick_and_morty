'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { SearchBar } from '@/components/ui/SearchBar';
import { LocationsGrid } from '@/components/features/locations/LocationsGrid';
import PaginationRounded from '@/components/ui/Pagination';
import { Location } from '@/types/Location';

function LocationsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [locations, setLocations] = useState<Location[]>([]);
  const [featuredLocation, setFeaturedLocation] = useState<Location | null>(
    null,
  );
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

  const handleSelectLocation = (location: Location) => {
    setFeaturedLocation(location);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const fetchLocations = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(
          `https://rickandmortyapi.com/api/location?name=${searchQuery}&page=${currentPage}`,
        );
        const data = await response.json();
        if (data.results) {
          const results: Location[] = data.results;
          setLocations(results);
          setTotalPages(data.info?.pages || 1);
          setFeaturedLocation(prev => prev ?? results[0] ?? null);
        } else {
          setLocations([]);
          setTotalPages(1);
        }
      } catch (error) {
        console.error('Error fetching locations:', error);
        setLocations([]);
        setTotalPages(1);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLocations();
    updateURL();
  }, [searchQuery, currentPage]);

  const residentsCount = featuredLocation?.residents?.length ?? 0;

  return (
    <div className="min-h-screen bg-[#1E1E20] text-white">
      {/* Top logo bar + Featured location */}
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

        {featuredLocation && (
          <div className="flex flex-col gap-5 py-4">
            <svg
              className="h-12 w-12 text-white"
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

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              {featuredLocation.name}
            </h1>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-base text-[#E5E5E5] md:text-lg">
              <span className="inline-flex items-center gap-2.5">
                <svg
                  className="h-5 w-5 shrink-0 text-white"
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
                {featuredLocation.type}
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
                  <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                  <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
                </svg>
                {featuredLocation.dimension}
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
                  {residentsCount}{' '}
                  {residentsCount === 1 ? 'character' : 'characters'} located
                  here
                </span>
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Cyan Divider */}
      <div className="h-[2px] w-full bg-[#11B0C8]" />

      {/* Locations grid section */}
      <section className="mx-auto max-w-[1280px] px-6 py-12 md:px-10">
        <div className="mb-2 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex shrink-0 items-center gap-3">
            <svg
              className="h-8 w-8 text-white"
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
            <h2 className="text-xl font-bold leading-tight text-white">
              More
              <br />
              locations
            </h2>
          </div>

          <div className="w-full sm:w-72">
            <SearchBar
              placeholder="Search locations..."
              value={searchQuery}
              onChange={setSearchQuery}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="mt-8 rounded-2xl bg-[#2D2D30] py-16 text-center text-[#9CA3AF]">
            Loading...
          </div>
        ) : locations.length > 0 ? (
          <>
            <div className="mb-8">
              <PaginationRounded
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>

            <LocationsGrid
              locations={locations}
              selectedLocationId={featuredLocation?.id}
              onSelectLocation={handleSelectLocation}
            />

            <PaginationRounded
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        ) : (
          <div className="mt-8 rounded-2xl bg-[#2D2D30] py-16 text-center text-[#9CA3AF]">
            No locations found.
          </div>
        )}
      </section>
    </div>
  );
}

export default function LocationsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#1E1E20] p-10 text-center text-[#9CA3AF]">
          Loading...
        </div>
      }
    >
      <LocationsContent />
    </Suspense>
  );
}
