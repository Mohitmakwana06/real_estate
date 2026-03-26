import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Prestige Estates | Luxury Real Estate & Premium Properties",
  description:
    "Discover exclusive luxury properties and premium real estate investments. Prestige Estates offers world-class buying, selling, and property management services for discerning clients.",
  keywords:
    "luxury real estate, premium properties, property investment, luxury homes, exclusive listings, high-end real estate, property management",
  openGraph: {
    title: "Prestige Estates | Luxury Real Estate & Premium Properties",
    description:
      "Discover exclusive luxury properties and premium real estate investments.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gradient-luxury">
        {children}
      </body>
    </html>
  );
}
