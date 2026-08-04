import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/data/products";
import { formatPKR } from "@/lib/currency";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  return (
    <article className="group bg-white border border-[var(--color-titanium)]/20 overflow-hidden flex flex-col justify-between hover:border-obsidian transition-colors duration-300">
      <Link href={`/products/${product.slug}`} className="block flex-1 flex flex-col">
        {/* Image container */}
        <div className="product-img-wrap relative aspect-[4/3] bg-platinum overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            priority={priority}
          />

          {/* Platform Tag Top Left */}
          <span className="absolute top-3 left-3 px-2 py-0.5 text-[10px] font-body font-bold tracking-wider uppercase bg-obsidian text-white z-10">
            {product.platform}
          </span>

          {/* Condition Tag Top Right */}
          <span
            className={`absolute top-3 right-3 px-2 py-0.5 text-[10px] font-body font-bold tracking-wider uppercase z-10 ${
              product.condition === "Brand New"
                ? "bg-volt text-white"
                : product.condition === "Refurbished"
                ? "bg-cobalt text-white"
                : "bg-slate text-white"
            }`}
          >
            {product.condition}
          </span>

          {/* Alternate image on hover */}
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt={`${product.name} — view 2`}
              fill
              className="object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          )}

          {/* Quick specs overlay on hover */}
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-[var(--color-obsidian)]/90 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
            <span className="text-[10px] font-body font-semibold tracking-widest uppercase text-volt block">
              Specs Preview:
            </span>
            <span className="text-xs font-body text-white line-clamp-1 block mt-0.5">
              {product.specs[0]}
            </span>
          </div>
        </div>

        {/* Details */}
        <div className="p-4 flex-1 flex flex-col justify-between gap-3">
          <div>
            <span className="text-[10px] font-body font-bold tracking-widest uppercase text-slate block">
              {product.category}
            </span>
            <h3 className="font-display text-base font-bold text-obsidian line-clamp-2 mt-1 leading-snug">
              {product.name}
            </h3>
          </div>

          <div className="pt-2 border-t border-[var(--color-titanium)]/10 flex items-baseline justify-between">
            <div className="flex items-baseline gap-2">
              <span className="font-body text-base font-bold text-obsidian">
                {formatPKR(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-xs font-body text-slate line-through">
                  {formatPKR(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[10px] font-body font-bold tracking-wider uppercase text-volt">
              View Item →
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
