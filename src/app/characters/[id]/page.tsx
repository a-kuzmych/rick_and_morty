import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Character } from "@/types/Character";

interface EpisodeItem {
  id: number;
  name: string;
  air_date: string;
  episode: string;
}

interface CharacterPageProps {
  params: Promise<{
    id: string;
  }>;
}

function getStatusColor(status: string) {
  const normalized = status.toLowerCase();
  if (normalized === "alive") return "text-[#44C765]";
  if (normalized === "dead") return "text-red-400";
  return "text-gray-400";
}

async function getCharacter(id: string): Promise<Character | null> {
  const response = await fetch(
    `https://rickandmortyapi.com/api/character/${id}`
  );

  if (!response.ok) return null;
  return response.json();
}

async function getEpisodes(episodeUrls: string[]): Promise<EpisodeItem[]> {
  const episodeIds = episodeUrls
    .map((url) => url.split("/").pop())
    .filter((epId): epId is string => Boolean(epId));

  if (episodeIds.length === 0) return [];

  const response = await fetch(
    `https://rickandmortyapi.com/api/episode/${episodeIds.join(",")}`
  );

  if (!response.ok) return [];

  const data: EpisodeItem | EpisodeItem[] = await response.json();
  return Array.isArray(data) ? data : [data];
}

export async function generateMetadata({
  params,
}: CharacterPageProps): Promise<Metadata> {
  const { id } = await params;
  const character = await getCharacter(id);

  if (!character) {
    return {
      title: "Character not found | Rick and Morty App",
    };
  }

  return {
    title: `${character.name} | Rick and Morty App`,
    description: `${character.name} — ${character.status}, ${character.species}, ${character.gender}`,
  };
}

export default async function CharacterPage({ params }: CharacterPageProps) {
  const { id } = await params;
  const character = await getCharacter(id);

  if (!character) {
    return (
      <div className="min-h-screen bg-[#1E1E20] text-white">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 pt-8 pb-20">
          <div className="mb-16 flex items-center justify-between gap-4">
            <Link href="/" className="relative block w-[170px] h-[50px]">
              <Image
                src="/logo.svg"
                alt="Rick and Morty"
                fill
                className="object-contain object-left"
                priority
              />
            </Link>
          </div>

          <div className="mx-auto max-w-md rounded-2xl bg-[#2D2D30] p-10 text-center">
            <p className="mb-2 text-2xl font-bold text-white">
              Character not found
            </p>
            <p className="mb-6 text-sm text-[#9CA3AF]">
              We couldn&apos;t find a character with ID {id}.
            </p>
            <Link
              href="/characters"
              className="inline-flex items-center gap-2 rounded-full bg-[#11B0C8] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0e96ab]"
            >
              Back to characters
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const { name, image, status, species, gender, origin, location, episode } =
    character;
  const episodes = await getEpisodes(episode);

  return (
    <div className="min-h-screen bg-[#1E1E20] text-white">
      {/* Top Bar + Character Details */}
      <section className="mx-auto max-w-[1280px] px-6 md:px-10 pt-8 pb-14">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="relative block w-[170px] h-[50px]">
            <Image
              src="/logo.svg"
              alt="Rick and Morty"
              fill
              className="object-contain object-left"
              priority
            />
          </Link>

          <Link
            href="/characters"
            className="inline-flex items-center gap-2 rounded-full border border-[#454549] bg-[#2D2D30] px-4 py-2 text-sm font-medium text-[#E5E5E5] transition-colors hover:border-[#11B0C8] hover:text-[#11B0C8]"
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
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to characters
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[340px_minmax(0,1fr)_auto] gap-8 lg:gap-10 items-start lg:items-end">
          {/* Portrait */}
          <div className="w-full max-w-[340px] aspect-[4/4.4] rounded-2xl overflow-hidden bg-[#2D2D30]">
            <img
              src={image}
              alt={`Image of ${name}`}
              className="w-full h-full object-cover"
              width={340}
              height={374}
              decoding="async"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col gap-5 lg:self-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
              {name}
            </h1>

            <div className="flex items-center gap-2.5 text-base md:text-lg text-[#E5E5E5]">
              <svg
                className="w-5 h-5 shrink-0 text-white"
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
                Appeared in {episode.length}{" "}
                {episode.length === 1 ? "episode" : "episodes"}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-base text-[#E5E5E5]">
              <span className="inline-flex items-center gap-2">
                <svg
                  className={`w-5 h-5 shrink-0 ${getStatusColor(status)}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
                {status}
              </span>

              <span className="inline-flex items-center gap-2">
                <svg
                  className="w-5 h-5 shrink-0 text-white"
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
                {species}
              </span>

              <span className="inline-flex items-center gap-2">
                <svg
                  className="w-5 h-5 shrink-0 text-white"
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
                {gender}
              </span>
            </div>
          </div>

          {/* Origin & Location Cards */}
          <div className="grid grid-cols-2 gap-4 lg:w-[360px]">
            <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#2D2D30] p-5 text-center">
              <svg
                className="w-9 h-9 text-white"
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

              <div className="space-y-1 min-w-0 w-full">
                <p className="text-xs text-[#9CA3AF]">Origin</p>
                <p className="text-sm font-medium text-[#11B0C8] line-clamp-2">
                  {origin.name}
                </p>
              </div>

              <Link
                href="/locations"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#11B0C8] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#0e96ab]"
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

            <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#2D2D30] p-5 text-center">
              <svg
                className="w-9 h-9 text-white"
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

              <div className="space-y-1 min-w-0 w-full">
                <p className="text-xs text-[#9CA3AF]">Location</p>
                <p className="text-sm font-medium text-white line-clamp-2">
                  {location.name}
                </p>
              </div>

              <Link
                href="/locations"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#11B0C8] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#0e96ab]"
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
          </div>
        </div>
      </section>

      {/* Cyan Divider */}
      <div className="h-[2px] w-full bg-[#11B0C8]" />

      {/* Episodes Section */}
      <section className="mx-auto max-w-[1280px] px-6 md:px-10 py-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <svg
              className="w-8 h-8 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m10 9 5 3-5 3V9Z" />
            </svg>
            <h2 className="text-xl font-bold leading-tight text-white">
              Episodes
              <span className="ml-2 text-sm font-normal text-[#9CA3AF]">
                ({episodes.length})
              </span>
            </h2>
          </div>

          <Link
            href="/episodes"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#454549] bg-[#2D2D30] px-4 py-2 text-xs font-medium text-[#E5E5E5] transition-colors hover:border-[#11B0C8] hover:text-[#11B0C8]"
          >
            View all episodes
          </Link>
        </div>

        {episodes.length > 0 ? (
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {episodes.map((ep) => (
              <li
                key={ep.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-transparent bg-[#2D2D30] p-5 transition-colors hover:border-[#11B0C8]"
              >
                <div className="space-y-3">
                  <span className="inline-block rounded-full bg-[#11B0C8]/15 px-3 py-1 text-xs font-semibold tracking-wide text-[#11B0C8]">
                    {ep.episode}
                  </span>
                  <h3 className="text-base font-bold leading-snug text-white line-clamp-2">
                    {ep.name}
                  </h3>
                </div>

                <p className="flex items-center gap-2 text-xs text-[#9CA3AF]">
                  <svg
                    className="h-4 w-4 shrink-0"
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
                  <span>{ep.air_date}</span>
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl bg-[#2D2D30] py-12 text-center text-[#9CA3AF]">
            No episodes found for this character.
          </div>
        )}
      </section>
    </div>
  );
}