import Image from "next/image";
import Link from "next/link";

const metadata = {
  logo: {
    alt: "Rick and Morty",
    src: "/logo.svg",
  },
  title: "Welcome to the Rick & Morty Universe!",
  description: "Explore the adventures of the genius scientist Rick Sanchez and his kind-hearted but easily influenced grandson Morty. Discover characters, locations, episodes, and more from this thrilling animated series. Get ready for interdimensional travel, mind-bending plots, and cosmic humor!",
  image: {
    alt: "Highlight image",
    src: "/HighlightImage.png",
  }
};

export default function Home() {
  return (
    <section className="bg-black text-white min-h-screen flex items-stretch overflow-hidden">
      <div className="container mx-auto px-6 grid md:grid-cols-2 items-stretch">
        
        <div className="flex flex-col justify-start pt-12 md:pt-24 space-y-6 z-10">
          <div className="relative w-[280px] h-[80px]">
            <Image
              src={metadata.logo.src}
              alt={metadata.logo.alt}
              fill
              className="object-contain object-left"
              priority
            />
          </div>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight uppercase tracking-tighter">
            {metadata.title}
          </h1>

          <nav>
            <ul className="flex space-x-8 text-sm md:text-base font-medium uppercase tracking-widest text-cyan-400">
              <li><Link href="#" className="hover:text-white transition-colors">Characters</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Locations</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Episodes</Link></li>
            </ul>
          </nav>

          <p className="text-lg text-gray-400 leading-relaxed max-w-lg pt-4">
            {metadata.description}
          </p>
        </div>

        <div className="relative w-full min-h-[50vh] md:min-h-full">
          <Image
            src={metadata.image.src}
            alt={metadata.image.alt}
            fill
            className="object-cover md:object-right-bottom"
            priority
          />
        </div>

      </div>
    </section>
  );
}