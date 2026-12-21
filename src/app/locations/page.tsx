"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SearchBar } from "@/components/ui/SearchBar";
import { LocationsGrid } from "@/components/features/locations/LocationsGrid";
import PaginationRounded from "@/components/ui/Pagination";
import { Location } from "@/types/Location";

function LocationsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [locations, setLocations] = useState<Location[]>([]);
  const [searchQuery, setSearchQuery] = useState(searchParams.get("name") || "");
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(Number(searchParams.get("page")) || 1);
  const [totalPages, setTotalPages] = useState(1);

  const updateURL = () => {
    const queryParams = new URLSearchParams();

    if (searchQuery) queryParams.set("name", searchQuery);
    queryParams.set("page", currentPage.toString());

    router.push(`?${queryParams.toString()}`);
  };

  useEffect(() => {
    const fetchLocations = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(
          `https://rickandmortyapi.com/api/location?name=${searchQuery}&page=${currentPage}`
        );
        const data = await response.json();
        if (data.results) {
          setLocations(data.results);
          setTotalPages(data.info?.pages || 1);
        } else {
          setLocations([]);
          setTotalPages(1);
        }
      } catch (error) {
        console.error("Error fetching locations:", error);
        setLocations([]);
        setTotalPages(1);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLocations();
    updateURL();
  }, [searchQuery, currentPage]);

  return (
    <div className="p-6">
      <SearchBar
        placeholder="Search locations..."
        value={searchQuery}
        onChange={(value) => {
          setSearchQuery(value);
        }}
      />

      {isLoading ? (
        <p className="text-center">Loading...</p>
      ) : (
        <>
          <LocationsGrid locations={locations} />
          <PaginationRounded
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
}

export default function LocationsPage() {
  return (
    <Suspense fallback={<p className="p-6 text-center">Loading...</p>}>
      <LocationsContent />
    </Suspense>
  );
}
