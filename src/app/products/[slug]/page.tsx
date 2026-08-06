import { notFound } from "next/navigation";
import ProductDetailContent from "./ProductDetailContent";
import { getProductBySlug } from "@/lib/models/Product";
import type { Metadata } from "next";
import { formatPKR } from "@/lib/currency";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | Game Station",
    };
  }

  const conditionPricing = product.conditionPricing?.[0];
  const price = conditionPricing?.price ?? product.price;
  const condition = conditionPricing?.condition ?? product.condition;
  const imageUrl = Array.isArray(product.images) && product.images.length > 0
    ? (typeof product.images[0] === "string" ? product.images[0] : product.images[0].url)
    : "/game-station-logo.jpg";

  return {
    title: `${product.name} - Buy in Karachi | Game Station`,
    description: `Buy ${product.name} (${condition}) in Pakistan for ${price} PKR. ${product.description?.substring(0, 120) || "Certified gaming hardware from Game Station Karachi."}`,
    openGraph: {
      title: `${product.name} - Buy in Karachi | Game Station`,
      description: `Buy ${product.name} (${condition}) in Pakistan for ${price} PKR. ${product.description?.substring(0, 120) || "Certified gaming hardware from Game Station Karachi."}`,
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} - Buy in Karachi | Game Station`,
      description: `Buy ${product.name} (${condition}) in Pakistan for ${price} PKR.`,
      images: [imageUrl],
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailContent product={product} />;
}
