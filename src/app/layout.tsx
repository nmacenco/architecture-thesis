import type { Metadata } from "next";
import localFont from "next/font/local";
import { motionBootScript } from "@/components/story/motion-preference";
import "./globals.css";

// Self-hosted OFL fonts (see src/app/fonts/*-OFL.txt); latin subset only.
const fraunces = localFont({
  src: [
    { path: "./fonts/fraunces-latin-opsz-normal.woff2", style: "normal", weight: "100 900" },
    { path: "./fonts/fraunces-latin-opsz-italic.woff2", style: "italic", weight: "100 900" },
  ],
  variable: "--font-fraunces",
  display: "swap",
});

const plexMono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-latin-400-normal.woff2", style: "normal", weight: "400" },
    { path: "./fonts/ibm-plex-mono-latin-500-normal.woff2", style: "normal", weight: "500" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tesis de Arquitectura",
  description: "Una tesis de arquitectura presentada como relato visual.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // The boot script sets data-motion on <html> before hydration.
    <html lang="es" className={`${fraunces.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Motion opt-in (R1): decided before the first paint so the scenes never shift. A constant, no input. */}
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
