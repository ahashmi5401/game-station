import Hero from "@/components/home/Hero";
import MarqueeTicker from "@/components/home/MarqueeTicker";
import FeaturedGrid from "@/components/home/FeaturedGrid";
import BrandStory from "@/components/home/BrandStory";
import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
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
                img: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&auto=format&fit=crop&q=80",
              },
              {
                name: "Games",
                categoryQuery: "Games",
                img: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&auto=format&fit=crop&q=80",
              },
              {
                name: "Controllers & Audio",
                categoryQuery: "Controllers & Audio",
                img: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=800&auto=format&fit=crop&q=80",
              },
              {
                name: "Retro Hardware",
                categoryQuery: "Retro & Collectibles",
                img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80",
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
