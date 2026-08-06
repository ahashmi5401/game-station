import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Providers } from "./providers";
import CartDrawer from "@/components/cart/CartDrawer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
  preload: true,
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: {
    template: "%s | Game Station",
    default: "Buy PS5, Xbox & Nintendo Switch in Karachi | Game Station",
  },
  description:
    "Buy PS5, Xbox Series X, Nintendo Switch and gaming consoles in Karachi, Pakistan. Game Station offers certified pre-owned hardware, physical games, controllers with nationwide shipping.",
  keywords: ["buy PS5 Karachi", "gaming console Pakistan", "PS5 price Pakistan", "Xbox Karachi", "Nintendo Switch Pakistan", "retro games Karachi", "gaming store near me", "Game Station"],
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Buy PS5, Xbox & Nintendo Switch in Karachi | Game Station",
    description:
      "Buy PS5, Xbox Series X, Nintendo Switch and gaming consoles in Karachi, Pakistan. Certified pre-owned hardware, physical games, controllers with nationwide shipping.",
    type: "website",
    url: "https://game-station-a5h2.vercel.app",
    siteName: "Game Station",
    images: [
      {
        url: "/game-station-logo.jpg",
        width: 1200,
        height: 630,
        alt: "Game Station - Gaming Consoles Pakistan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Buy PS5, Xbox & Nintendo Switch in Karachi | Game Station",
    description:
      "Buy PS5, Xbox Series X, Nintendo Switch and gaming consoles in Karachi, Pakistan. Certified pre-owned hardware, physical games, controllers with nationwide shipping.",
    images: ["/game-station-logo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
  other: {
    'x-dns-prefetch-control': 'on',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://plus.unsplash.com" />
        <link rel="preconnect" href="https://res.cloudinary.com" />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <Providers>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
