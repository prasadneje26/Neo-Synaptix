import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Neo Synaptix — We Engineer Digital Experiences",
  description:
    "Neo Synaptix is a digital agency building high-performance websites, mobile apps, and AI solutions for startups and businesses worldwide.",
  keywords: ["web development", "app development", "AI solutions", "digital agency", "Next.js", "UI/UX design"],
  authors: [{ name: "Neo Synaptix" }],
  creator: "Neo Synaptix",
  metadataBase: new URL("https://neosynaptix.com"),
  openGraph: {
    type: "website",
    url: "https://neosynaptix.com",
    title: "Neo Synaptix — We Engineer Digital Experiences",
    description:
      "Web, App & AI solutions that push what's possible. We turn bold ideas into powerful digital products.",
    siteName: "Neo Synaptix",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Neo Synaptix" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Neo Synaptix — We Engineer Digital Experiences",
    description: "Web, App & AI solutions for startups and businesses.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
