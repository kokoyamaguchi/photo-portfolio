"use client";

import { useState } from "react";
import { LandingVideo } from "@/components/landing-video";
import { LandingHero } from "@/components/landing-hero";
import { Header } from "@/components/header";

export default function Home() {
  const [landingComplete, setLandingComplete] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <div
        className={`transition-opacity duration-700 ease-out ${
          landingComplete ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!landingComplete}
      >
        <Header />
        <main className="relative">
          <LandingHero visible={landingComplete} />
        </main>
      </div>
      <LandingVideo onComplete={() => setLandingComplete(true)} />
    </div>
  );
}
