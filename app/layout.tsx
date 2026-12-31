import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const sans = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  variable: "--dm",
  weight: "100 900",
});
const display = localFont({
  src: "../node_modules/@fontsource/bodoni-moda/files/bodoni-moda-latin-500-normal.woff2",
  variable: "--bodoni",
  weight: "500",
});
const script = localFont({
  src: "../node_modules/@fontsource/great-vibes/files/great-vibes-latin-400-normal.woff2",
  variable: "--vibes",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Happy New Year 2027 • For Bhoomi",
  description: "A New Year wish for Bhoomi Mishra, from Vivek Tiwari.",
  openGraph: {
    title: "Happy New Year 2027 • For Bhoomi",
    description: "A New Year wish for Bhoomi Mishra, from Vivek Tiwari.",
    type: "website",
    images: [{ url: "/midnight-optimized.webp", width: 1200, height: 630, alt: "Happy New Year 2027" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Happy New Year 2027 • For Bhoomi",
    description: "A New Year wish for Bhoomi Mishra, from Vivek Tiwari.",
    images: ["/midnight-optimized.webp"],
  },
  robots: { index: true, follow: true },
  referrer: "no-referrer",
};

export const viewport: Viewport = { themeColor: "#11132f" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={[sans.variable, display.variable, script.variable].join(" ")}>
      <body>{children}</body>
    </html>
  );
}
