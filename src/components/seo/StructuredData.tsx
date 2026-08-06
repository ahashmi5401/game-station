interface StructuredDataProps {
  data: Record<string, any>;
}

export default function StructuredData({ data }: StructuredDataProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Game Station",
    url: "https://game-station-a5h2.vercel.app",
    logo: "https://game-station-a5h2.vercel.app/game-station-logo.jpg",
    description: "Game Station is Pakistan's premier gaming retailer, offering certified pre-owned and new gaming consoles, physical games, controllers, and retro hardware in Karachi.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot A 1956, Gulzar-e-Hijri Block 1/1, Metrovil Colony",
      addressLocality: "Karachi",
      postalCode: "75330",
      addressCountry: "PK",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+92 336 2436704",
      contactType: "customer service",
      areaServed: "PK",
      availableLanguage: ["en", "ur"],
    },
    telephone: "+92 336 2436704",
    sameAs: [
      "https://www.facebook.com/gamestation.pk",
      "https://www.instagram.com/gamestation.pk",
      "https://www.twitter.com/gamestation_pk",
    ],
  };

  return <StructuredData data={schema} />;
}

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ElectronicsStore",
    name: "Game Station",
    image: "https://game-station-a5h2.vercel.app/game-station-logo.jpg",
    url: "https://game-station-a5h2.vercel.app",
    telephone: "+92 336 2436704",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot A 1956, Gulzar-e-Hijri Block 1/1, Metrovil Colony",
      addressLocality: "Karachi",
      postalCode: "75330",
      addressCountry: "PK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "24.9260",
      longitude: "67.1234",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "15:00",
        closes: "23:00",
      },
    ],
    priceRange: "PKR 5,000 - PKR 150,000",
    description: "Buy PS5, Xbox Series X, Nintendo Switch and gaming consoles in Karachi, Pakistan. Certified pre-owned hardware, physical games, controllers with nationwide shipping.",
  };

  return <StructuredData data={schema} />;
}

export function ProductSchema({ product }: { product: any }) {
  const conditionPricing = product.conditionPricing?.[0];
  const price = conditionPricing?.price ?? product.price;
  const condition = conditionPricing?.condition ?? product.condition;
  const stock = conditionPricing?.stock ?? product.stock;
  const imageUrl = Array.isArray(product.images) && product.images.length > 0
    ? (typeof product.images[0] === "string" ? product.images[0] : product.images[0].url)
    : "/game-station-logo.jpg";

  const conditionMap: Record<string, string> = {
    "Brand New": "https://schema.org/NewCondition",
    "Refurbished": "https://schema.org/RefurbishedCondition",
    "Pre-Owned": "https://schema.org/UsedCondition",
  };

  const schema: any = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: imageUrl,
    description: product.description,
    sku: product.slug,
    brand: {
      "@type": "Brand",
      name: product.platform,
    },
    offers: {
      "@type": "Offer",
      url: `https://game-station-a5h2.vercel.app/products/${product.slug}`,
      priceCurrency: "PKR",
      price: price,
      availability: stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: conditionMap[condition] || "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: "Game Station",
      },
    },
    category: product.category,
    additionalProperty: product.specs?.map((spec: string) => ({
      "@type": "PropertyValue",
      name: spec,
    })),
  };

  if (product.rating && product.reviewCount > 0) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
      bestRating: "5",
      worstRating: "1",
    };
  }

  return <StructuredData data={schema} />;
}

export function BreadcrumbListSchema({ items }: { items: Array<{ name: string; item: string }> }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };

  return <StructuredData data={schema} />;
}

export function FAQPageSchema({ faqs }: { faqs: Array<{ question: string; answer: string }> }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return <StructuredData data={schema} />;
}
