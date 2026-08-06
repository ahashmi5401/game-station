import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { OrganizationSchema, LocalBusinessSchema } from "@/components/seo/StructuredData";
import Hero from "@/components/home/Hero";

const MarqueeTicker = dynamic(() => import("@/components/home/MarqueeTicker"), {
  loading: () => null,
});

const FeaturedGrid = dynamic(() => import("@/components/home/FeaturedGrid"), {
  loading: () => (
    <div className="bg-[var(--color-platinum)] min-h-[300px] flex items-center justify-center">
      <div className="font-display text-xl font-bold uppercase text-[var(--color-slate)]">
        Loading featured products...
      </div>
    </div>
  ),
});

const BrandStory = dynamic(() => import("@/components/home/BrandStory"), {
  loading: () => (
    <div className="bg-[var(--color-platinum)] min-h-[300px] flex items-center justify-center">
      <div className="font-display text-xl font-bold uppercase text-[var(--color-slate)]">
        Loading...
      </div>
    </div>
  ),
});

export const metadata: Metadata = {
  title: "Buy PS5, Xbox & Nintendo Switch in Karachi | Game Station",
  description:
    "Buy PS5, Xbox Series X, Nintendo Switch and gaming consoles in Karachi, Pakistan. Game Station offers certified pre-owned hardware, physical games, controllers with nationwide shipping.",
  openGraph: {
    title: "Buy PS5, Xbox & Nintendo Switch in Karachi | Game Station",
    description:
      "Buy PS5, Xbox Series X, Nintendo Switch and gaming consoles in Karachi, Pakistan. Game Station offers certified pre-owned hardware, physical games, controllers with nationwide shipping.",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <OrganizationSchema />
      <LocalBusinessSchema />
      <Hero />
      <MarqueeTicker />
      <FeaturedGrid />
      <BrandStory />

      {/* Categories Strip */}
      <section className="bg-[var(--color-platinum)] border-t border-[var(--color-titanium)]/20">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-14 md:py-20">
          <h2 className="font-display text-2xl md:text-4xl font-bold uppercase text-[var(--color-obsidian)] mb-10">
            Browse By Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                name: "Consoles",
                categoryQuery: "Consoles",
                img: "/console.png",
              },
              {
                name: "Games",
                categoryQuery: "Games",
                img: "/games.png",
              },
              {
                name: "Controllers & Audio",
                categoryQuery: "Controllers & Audio",
                img: "/controller.png",
              },
              {
                name: "Retro Hardware",
                categoryQuery: "Retro & Collectibles",
                img: "/retro.png",
              },
            ].map((cat) => (
              <Link
                key={cat.name}
                href={`/products?category=${encodeURIComponent(cat.categoryQuery)}`}
                className="relative group overflow-hidden aspect-[4/3] bg-white border border-[var(--color-titanium)]/20 block"
              >
                <Image
                  src={cat.img}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                  quality={75}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-obsidian)]/80 via-[var(--color-obsidian)]/20 to-transparent group-hover:via-[var(--color-obsidian)]/40 transition-all duration-300" />
                <div className="absolute bottom-0 left-0 p-4">
                  <span className="font-display text-lg md:text-xl font-bold uppercase text-white block">
                    {cat.name}
                  </span>
                  <span className="text-[10px] font-body font-bold tracking-widest uppercase text-[var(--color-volt)] mt-1 block">
                    Explore Collection →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
