import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.obenewa.co.uk"),
  title: "Obenewa Adu | Creative, Commercial and Technical Operator",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  description: "Campaign strategy, creator partnerships, paid media, research, product development and AI-enabled systems.",
  openGraph: {
    title: "Build the product. Grow the brand. | Obenewa Adu",
    description: "Creative, commercial and technical leadership across campaigns, media, products and systems.",
    url: "https://www.obenewa.co.uk/",
    images: [{ url: "https://www.obenewa.co.uk/og.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Build the product. Grow the brand. | Obenewa Adu",
    description: "Creative, commercial and technical leadership across campaigns, media, products and systems.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
