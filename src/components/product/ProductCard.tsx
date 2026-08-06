"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/data/products";
import { formatPKR } from "@/lib/currency";
import { useWishlist } from "@/context/WishlistContext";


interface ProductCardProps {
  product: Product;
  priority?: boolean;
  onRemoveWishlist?: (productId: string) => void;
}

export default function ProductCard({
  product,
  priority = false,
  onRemoveWishlist,
}: ProductCardProps) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const productId = (product as any)._id || product.id;
  const wishlisted = isInWishlist(productId);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(productId);
    if (onRemoveWishlist && wishlisted) {
      onRemoveWishlist(productId);
    }
  };

  const isOutOfStock = product.stock !== undefined ? product.stock <= 0 : !product.inStock;

  return (
    <article className="group bg-white border border-[var(--color-titanium)]/20 overflow-hidden flex flex-col justify-between hover:border-obsidian transition-colors duration-300 relative">
      <Link href={`/products/${product.slug}`} className="block flex-1 flex flex-col">
        {/* Image container */}
        <div className="product-img-wrap relative aspect-[4/3] bg-platinum overflow-hidden">
          <Image
            src={
              Array.isArray(product.images) && product.images.length > 0
                ? typeof product.images[0] === "string"
                  ? product.images[0]
                  : (product.images[0] as any).url
                : "/game-station-logo.jpg"
            }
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

          {/* Wishlist Heart Button Top Right */}
          <button
            type="button"
            onClick={handleWishlistClick}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            title={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all z-20 shadow-md ${
              wishlisted
                ? "bg-volt text-white scale-105"
                : "bg-white/85 hover:bg-white text-obsidian hover:text-volt backdrop-blur-xs"
            }`}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill={wishlisted ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
          </button>

          {/* Condition Tag Top Right (placed next to Heart button) */}
          <span
            className={`absolute top-3 right-12 px-2 py-0.5 text-[10px] font-body font-bold tracking-wider uppercase z-10 ${
              product.condition === "Brand New"
                ? "bg-volt text-white"
                : product.condition === "Refurbished"
                ? "bg-cobalt text-white"
                : "bg-slate text-white"
            }`}
          >
            {product.condition}
          </span>

          {/* Out of Stock Banner if applicable */}
          {isOutOfStock && (
            <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 bg-obsidian/90 text-white text-[11px] font-body font-bold tracking-widest uppercase text-center py-1.5 z-10 border-y border-white/20">
              Out of Stock
            </div>
          )}

          {/* Alternate image on hover - removed for performance */}
          {/* {Array.isArray(product.images) && product.images[1] && (
            <Image
              src={
                typeof product.images[1] === "string"
                  ? product.images[1]
                  : (product.images[1] as any).url
              }
              alt={`${product.name} — view 2`}
              fill
              className="object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          )} */}

          {/* Quick specs overlay on hover */}
          {product.specs && product.specs.length > 0 && (
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-[var(--color-obsidian)]/90 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
              <span className="text-[10px] font-body font-semibold tracking-widest uppercase text-volt block">
                Specs Preview:
              </span>
              <span className="text-xs font-body text-white line-clamp-1 block mt-0.5">
                {product.specs[0]}
              </span>
            </div>
          )}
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

          <div className="pt-2 border-t border-[var(--color-titanium)]/10 flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-1.5 min-w-0">
              <span className="font-body text-base font-bold text-obsidian truncate">
                {formatPKR(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-[11px] font-body text-slate line-through truncate hidden sm:inline">
                  {formatPKR(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[10px] font-body font-bold tracking-wider uppercase text-volt shrink-0 group-hover:translate-x-0.5 transition-transform">
              View Item →
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
