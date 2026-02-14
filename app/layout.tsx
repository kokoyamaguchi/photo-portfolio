import type { Metadata } from "next";
import { Cutive_Mono, Geist, Geist_Mono, Homemade_Apple, Instrument_Serif, Monsieur_La_Doulaise } from "next/font/google";
import { NavigationTracker } from "@/components/navigation-tracker";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const homemadeApple = Homemade_Apple({
  variable: "--font-homemade-apple",
  subsets: ["latin"],
  weight: "400",
});

const monsieurLaDoulaise = Monsieur_La_Doulaise({
  variable: "--font-monsieur-la-doulaise",
  subsets: ["latin"],
  weight: "400",
});

const cutiveMono = Cutive_Mono({
  variable: "--font-cutive-mono",
  subsets: ["latin"],
  weight: "400",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Photography & Dance Portfolio",
  description: "Photography and dance portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${homemadeApple.variable} ${monsieurLaDoulaise.variable} ${cutiveMono.variable} ${instrumentSerif.variable} antialiased`}
      >
        <NavigationTracker />
        {children}
      </body>
    </html>
  );
}
