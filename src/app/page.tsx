import Image from "next/image";
import Link from "next/link";

type NavItem = {
  href: string;
  label: string;
  icon: "characters" | "locations" | "episodes";
  primary?: boolean;
};

const heroContent = {
  logo: {
    alt: "Rick and Morty",
    src: "/logo.svg",
  },
  titleStart: "Welcome to the Rick & Morty ",
  titleAccent: "Universe!",
  tagline: "Wubba Lubba Dub Dub!",
  caption: "Characters, locations, episodes and much more.",
  image: {
    alt: "Highlight image",
    src: "/HighlightImage.png",
  },
  navLinks: [
    {
      href: "/characters",
      label: "Characters",
      icon: "characters",
      primary: true,
    },
    {
      href: "/locations",
      label: "Locations",
      icon: "locations",
    },
    {
      href: "/episodes",
      label: "Episodes",
      icon: "episodes",
    },
  ] satisfies NavItem[],
};

function NavIcon({ type }: { type: NavItem["icon"] }) {
  if (type === "characters") {
    return (
      <svg
        className="h-5 w-5 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M9 10h.01M15 10h.01M8.5 14.5c1.5 1.5 5.5 1.5 7 0" />
      </svg>
    );
  }

  if (type === "locations") {
    return (
      <svg
        className="h-5 w-5 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="6" />
        <ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(-22 12 12)" />
      </svg>
    );
  }

  return (
    <svg
      className="h-5 w-5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="m10 9 5 3-5 3V9Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <section className="bg-black text-white min-h-screen flex items-stretch overflow-hidden">
      <div className="mx-auto w-full max-w-[1920px] px-6 md:px-12 lg:px-[7%] xl:px-[10.9%] grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-stretch gap-10 lg:gap-12">
        <div className="flex flex-col justify-between gap-12 pt-12 pb-6 lg:py-[112px] z-10">
          <div className="relative w-full max-w-[397px] aspect-[397/116]">
            <Image
              src={heroContent.logo.src}
              alt={heroContent.logo.alt}
              fill
              className="object-contain object-left"
              priority
            />
          </div>

          <div className="space-y-6 max-w-[600px]">
            <h1 className="max-w-[539px] text-4xl sm:text-5xl xl:text-[72px] font-bold leading-tight xl:leading-[87px]">
              {heroContent.titleStart}
              <span className="text-[#11B0C8]">{heroContent.titleAccent}</span>
            </h1>

            <p className="text-xl xl:text-[24px] leading-[29px] text-[#44C765]">
              {heroContent.tagline}
            </p>

            <nav aria-label="Main sections" className="pt-2">
              <ul className="flex flex-wrap gap-3">
                {heroContent.navLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border px-5 py-3 text-sm sm:text-base font-semibold transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11B0C8] focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
                        item.primary
                          ? "border-[#11B0C8] bg-[#11B0C8] text-white shadow-[0_0_20px_rgba(17,176,200,0.28)] hover:border-[#0e96ab] hover:bg-[#0e96ab] hover:shadow-[0_0_28px_rgba(17,176,200,0.5)]"
                          : "border-[#11B0C8]/50 bg-[#1E1E20] text-white hover:border-[#11B0C8] hover:bg-[#11B0C8]/15 hover:shadow-[0_0_20px_rgba(17,176,200,0.25)]"
                      }`}
                    >
                      <span
                        className={
                          item.primary
                            ? "text-white"
                            : "text-[#11B0C8] transition-colors duration-200 group-hover:text-white"
                        }
                      >
                        <NavIcon type={item.icon} />
                      </span>
                      <span>{item.label}</span>
                      <svg
                        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <p className="text-xl xl:text-[24px] leading-[29px] text-white max-w-[397px]">
            {heroContent.caption}
          </p>
        </div>

        <div className="relative w-full max-w-[773px] min-h-[420px] lg:min-h-full lg:justify-self-end">
          <Image
            src={heroContent.image.src}
            alt={heroContent.image.alt}
            fill
            className="object-cover opacity-80"
            priority
          />
        </div>
      </div>
    </section>
  );
}