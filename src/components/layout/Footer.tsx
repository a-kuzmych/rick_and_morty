'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#1E1E20] text-white">
      <div className="mx-auto max-w-[1280px] px-6 py-10 md:px-10">
        <div className="flex items-center justify-between gap-4 pb-8">
          <Link href="/" className="relative block h-[44px] w-[150px]">
            <Image
              src="/logo.svg"
              alt="Rick and Morty"
              fill
              className="object-contain object-left"
            />
          </Link>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-3 text-sm text-[#E5E5E5] transition-colors hover:text-[#11B0C8]"
          >
            <span>Back to top</span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E5] transition-colors hover:border-[#11B0C8]">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-[#9CA3AF] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Rick and Morty App</p>
          <p>
            Powered by{' '}
            <a
              href="https://rickandmortyapi.com/"
              target="_blank"
              rel="noreferrer"
              className="text-[#11B0C8] hover:underline"
            >
              Rick and Morty API
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
