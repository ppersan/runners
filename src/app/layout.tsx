import type { Metadata } from "next";
import { Oswald, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "L'HORTA DROP 001 — OUTRUN THE CITY",
  description:
    "Valencia's most exclusive running crew race. 5K, 10K, Crew Clash. Registrations drop Sunday 20:00.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${oswald.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen bg-background text-foreground font-mono">
        <div className="noise-overlay" />
        <div className="scanlines" />
        {children}
      </body>
    </html>
  );
}
