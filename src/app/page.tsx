import Image from "next/image";
import Link from "next/link";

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
};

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

          <div className="space-y-6 max-w-[539px]">
            <h1 className="text-4xl sm:text-5xl xl:text-[72px] font-bold leading-tight xl:leading-[87px]">
              {heroContent.titleStart}
              <span className="text-[#11B0C8]">{heroContent.titleAccent}</span>
            </h1>

            <p className="text-xl xl:text-[24px] leading-[29px] text-[#44C765]">
              {heroContent.tagline}
            </p>

            <nav>
              <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm md:text-base font-medium uppercase tracking-widest text-[#11B0C8]">
                <li>
                  <Link href="/characters" className="hover:text-white transition-colors">
                    Characters
                  </Link>
                </li>
                <li>
                  <Link href="/locations" className="hover:text-white transition-colors">
                    Locations
                  </Link>
                </li>
                <li>
                  <Link href="/episodes" className="hover:text-white transition-colors">
                    Episodes
                  </Link>
                </li>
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