import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Laetitia & Damien, 26 juin 2027", robots: { index: false } };
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Pinyon+Script&family=Grenze+Gotisch:wght@400;500&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
