"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useFavorites } from "@/context/FavoritesContext";

type TabKey = "characters" | "episodes" | "locations";

const NAV_LINKS = [
  { href: "/characters", label: "Characters" },
  { href: "/episodes", label: "Episodes" },
  { href: "/locations", label: "Locations" },
];

export default function Header() {
  const pathname = usePathname();
  const {
    favorites,
    totalCount,
    toggleCharacter,
    toggleEpisode,
    toggleLocation,
  } = useFavorites();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>("characters");

  useEffect(() => {
    if (!isDrawerOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsDrawerOpen(false);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen]);

  const tabItems: { key: TabKey; label: string; count: number }[] = [
    {
      key: "characters",
      label: "Characters",
      count: favorites.characters.length,
    },
    { key: "episodes", label: "Episodes", count: favorites.episodes.length },
    {
      key: "locations",
      label: "Locations",
      count: favorites.locations.length,
    },
  ];

  return (
    <>
      <header className="bg-[#1E1E20] text-white">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 pt-8 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="relative block h-[46px] w-[160px] sm:h-[50px] sm:w-[175px] shrink-0"
            >
              <Image
                src="/logo.svg"
                alt="Rick and Morty"
                fill
                className="object-contain object-left"
                priority
              />
            </Link>

            <nav
              aria-label="Primary navigation"
              className="order-3 flex w-full items-center justify-center gap-6 border-t border-white/10 pt-3 md:order-2 md:w-auto md:border-none md:pt-0"
            >
              {NAV_LINKS.map((link) => {
                const isActive = pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-sm font-medium transition-colors ${
                      isActive
                        ? "text-[#11B0C8]"
                        : "text-[#E5E5E5] hover:text-[#11B0C8]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="order-2 md:order-3 inline-flex items-center gap-2 rounded-full bg-[#11B0C8] px-4 py-2 text-sm font-medium text-white shadow-[0_0_16px_rgba(17,176,200,0.22)] transition-colors hover:bg-[#0e96ab] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11B0C8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E1E20]"
            >
              <svg
                className="h-4 w-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 20.4s-7.2-4.6-9.5-9.1C.8 7.9 2.7 4 6.7 4c2.1 0 3.7 1.1 5.3 2.9C13.6 5.1 15.2 4 17.3 4c4 0 5.9 3.9 4.2 7.3-2.3 4.5-9.5 9.1-9.5 9.1Z" />
              </svg>
              <span>Favorites</span>
              {totalCount > 0 && (
                <span className="ml-0.5 inline-flex min-w-[20px] items-center justify-center rounded-full bg-white/20 px-1.5 py-0.5 text-xs font-semibold leading-none text-white">
                  {totalCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Favorites Drawer */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Favorites list"
        >
          <div
            className="absolute inset-0 bg-black/65 backdrop-blur-[2px]"
            onClick={() => setIsDrawerOpen(false)}
          />

          <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#1E1E20] text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <svg
                  className="h-5 w-5 text-[#11B0C8]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 20.4s-7.2-4.6-9.5-9.1C.8 7.9 2.7 4 6.7 4c2.1 0 3.7 1.1 5.3 2.9C13.6 5.1 15.2 4 17.3 4c4 0 5.9 3.9 4.2 7.3-2.3 4.5-9.5 9.1-9.5 9.1Z" />
                </svg>
                <h2 className="text-lg font-bold">
                  Favorites{" "}
                  <span className="text-sm font-normal text-[#9CA3AF]">
                    ({totalCount})
                  </span>
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                aria-label="Close favorites"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#454549] text-[#E5E5E5] transition-colors hover:border-[#11B0C8] hover:text-[#11B0C8]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-3 gap-2 border-b border-white/10 px-6 py-3">
              {tabItems.map((tab) => {
                const isSelected = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                      isSelected
                        ? "bg-[#11B0C8] text-white"
                        : "bg-[#2D2D30] text-[#E5E5E5] hover:bg-[#3A3A3E]"
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                );
              })}
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {activeTab === "characters" && (
                <>
                  {favorites.characters.length === 0 ? (
                    <p className="rounded-2xl bg-[#2D2D30] p-6 text-center text-sm text-[#9CA3AF]">
                      No favorite characters yet.
                    </p>
                  ) : (
                    <ul className="space-y-3">
                      {favorites.characters.map((char) => (
                        <li
                          key={char.id}
                          className="flex items-center gap-3 rounded-2xl bg-[#2D2D30] p-3"
                        >
                          <Link
                            href={`/characters/${char.id}`}
                            onClick={() => setIsDrawerOpen(false)}
                            className="flex min-w-0 flex-1 items-center gap-3"
                          >
                            <img
                              src={char.image}
                              alt={char.name}
                              className="h-14 w-14 shrink-0 rounded-xl object-cover"
                            />
                            <div className="min-w-0">
                              <p className="truncate text-sm font-bold text-white hover:text-[#11B0C8]">
                                {char.name}
                              </p>
                              <p className="truncate text-xs text-[#9CA3AF]">
                                {char.status} • {char.species}
                              </p>
                            </div>
                          </Link>

                          <button
                            type="button"
                            onClick={() => toggleCharacter(char)}
                            aria-label={`Remove ${char.name}`}
                            className="p-1.5 text-[#11B0C8] transition-transform hover:scale-110"
                          >
                            <svg
                              className="h-5 w-5"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                            >
                              <path d="M12 20.4s-7.2-4.6-9.5-9.1C.8 7.9 2.7 4 6.7 4c2.1 0 3.7 1.1 5.3 2.9C13.6 5.1 15.2 4 17.3 4c4 0 5.9 3.9 4.2 7.3-2.3 4.5-9.5 9.1-9.5 9.1Z" />
                            </svg>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}

              {activeTab === "episodes" && (
                <>
                  {favorites.episodes.length === 0 ? (
                    <p className="rounded-2xl bg-[#2D2D30] p-6 text-center text-sm text-[#9CA3AF]">
                      No favorite episodes yet.
                    </p>
                  ) : (
                    <ul className="space-y-3">
                      {favorites.episodes.map((ep) => (
                        <li
                          key={ep.id}
                          className="flex items-center justify-between gap-3 rounded-2xl bg-[#2D2D30] p-4"
                        >
                          <Link
                            href={`/episodes?name=${encodeURIComponent(ep.name)}`}
                            onClick={() => setIsDrawerOpen(false)}
                            className="min-w-0 flex-1"
                          >
                            <span className="inline-block rounded-full bg-[#11B0C8]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#11B0C8]">
                              {ep.episode}
                            </span>
                            <p className="mt-1.5 truncate text-sm font-bold text-white hover:text-[#11B0C8]">
                              {ep.name}
                            </p>
                            <p className="truncate text-xs text-[#9CA3AF]">
                              {ep.air_date}
                            </p>
                          </Link>

                          <button
                            type="button"
                            onClick={() => toggleEpisode(ep)}
                            aria-label={`Remove ${ep.name}`}
                            className="p-1.5 text-[#11B0C8] transition-transform hover:scale-110"
                          >
                            <svg
                              className="h-5 w-5"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                            >
                              <path d="M12 20.4s-7.2-4.6-9.5-9.1C.8 7.9 2.7 4 6.7 4c2.1 0 3.7 1.1 5.3 2.9C13.6 5.1 15.2 4 17.3 4c4 0 5.9 3.9 4.2 7.3-2.3 4.5-9.5 9.1-9.5 9.1Z" />
                            </svg>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}

              {activeTab === "locations" && (
                <>
                  {favorites.locations.length === 0 ? (
                    <p className="rounded-2xl bg-[#2D2D30] p-6 text-center text-sm text-[#9CA3AF]">
                      No favorite locations yet.
                    </p>
                  ) : (
                    <ul className="space-y-3">
                      {favorites.locations.map((loc) => (
                        <li
                          key={loc.id}
                          className="flex items-center justify-between gap-3 rounded-2xl bg-[#2D2D30] p-4"
                        >
                          <Link
                            href={`/locations?name=${encodeURIComponent(loc.name)}`}
                            onClick={() => setIsDrawerOpen(false)}
                            className="min-w-0 flex-1"
                          >
                            <p className="truncate text-sm font-bold text-[#11B0C8] hover:underline">
                              {loc.name}
                            </p>
                            {(loc.type || loc.dimension) && (
                              <p className="mt-1 truncate text-xs text-[#9CA3AF]">
                                {[loc.type, loc.dimension]
                                  .filter(Boolean)
                                  .join(" • ")}
                              </p>
                            )}
                          </Link>

                          <button
                            type="button"
                            onClick={() => toggleLocation(loc)}
                            aria-label={`Remove ${loc.name}`}
                            className="p-1.5 text-[#11B0C8] transition-transform hover:scale-110"
                          >
                            <svg
                              className="h-5 w-5"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                            >
                              <path d="M12 20.4s-7.2-4.6-9.5-9.1C.8 7.9 2.7 4 6.7 4c2.1 0 3.7 1.1 5.3 2.9C13.6 5.1 15.2 4 17.3 4c4 0 5.9 3.9 4.2 7.3-2.3 4.5-9.5 9.1-9.5 9.1Z" />
                            </svg>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}