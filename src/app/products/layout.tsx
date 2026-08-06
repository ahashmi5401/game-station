import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gaming Consoles & Hardware Catalog | Game Station",
  description: "Browse our catalog of PS5, Xbox Series X, Nintendo Switch consoles, games, controllers, and retro gaming hardware. Certified pre-owned and new gaming gear in Pakistan.",
  openGraph: {
    title: "Gaming Consoles & Hardware Catalog | Game Station",
    description: "Browse our catalog of PS5, Xbox Series X, Nintendo Switch consoles, games, controllers, and retro gaming hardware. Certified pre-owned and new gaming gear in Pakistan.",
    type: "website",
  },
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
