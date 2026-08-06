import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - Game Station Karachi | Gaming Store Support",
  description: "Contact Game Station Karachi for gaming console inquiries, support, and questions. Visit our store at Gulzar-e-Hijri Block 1/1, Metrovil Colony or reach out via WhatsApp.",
  openGraph: {
    title: "Contact Us - Game Station Karachi | Gaming Store Support",
    description: "Contact Game Station Karachi for gaming console inquiries, support, and questions. Visit our store at Gulzar-e-Hijri Block 1/1, Metrovil Colony or reach out via WhatsApp.",
    type: "website",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
