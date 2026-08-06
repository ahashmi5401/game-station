import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ - Gaming Console Warranty & Shipping | Game Station",
  description: "Find answers about buying PS5, Xbox, Nintendo Switch in Pakistan. Learn about our console warranty, shipping policy, hardware testing process, and maintenance tips.",
  openGraph: {
    title: "FAQ - Gaming Console Warranty & Shipping | Game Station",
    description: "Find answers about buying PS5, Xbox, Nintendo Switch in Pakistan. Learn about our console warranty, shipping policy, hardware testing process, and maintenance tips.",
    type: "website",
  },
};

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
