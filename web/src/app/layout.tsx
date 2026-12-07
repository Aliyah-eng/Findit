import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FindIt — Smart Location Finder",
  description: "Discover nearby pharmacies, restaurants, ATMs, shops and essential services with real-time GPS, distance calculations and turn-by-turn directions.",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#B17457",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#FAF7F0] text-[#4A4947]">
        {children}
      </body>
    </html>
  );
}
