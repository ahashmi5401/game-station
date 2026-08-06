import { MetadataRoute } from "next";
import Product from "@/lib/models/Product";
import mongoose from "mongoose";

const baseUrl = "https://game-station-a5h2.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    // Connect to MongoDB
    if (!process.env.MONGODB_URI) {
      console.warn("MONGODB_URI not configured, returning static sitemap only");
      return getStaticSitemap();
    }

    await mongoose.connect(process.env.MONGODB_URI);

    // Fetch all products
    const products = await Product.find({}).select("slug updatedAt").lean();

    // Static pages
    const staticPages: MetadataRoute.Sitemap = getStaticSitemap();

    // Dynamic product pages
    const productPages: MetadataRoute.Sitemap = products.map((product: any) => ({
      url: `${baseUrl}/products/${product.slug}`,
      lastModified: product.updatedAt || new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));

    return [...staticPages, ...productPages];
  } catch (error) {
    console.error("Error generating sitemap:", error);
    return getStaticSitemap();
  }
}

function getStaticSitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/returns`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
