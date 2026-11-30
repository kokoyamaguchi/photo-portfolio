"use client";

import { useState, useEffect } from "react";
import { LandingVideo } from "@/components/landing-video";
import { LandingHero } from "@/components/landing-hero";
import { Header } from "@/components/header";

export function HomeClient({ videoUrl }: { videoUrl: string | null }) {
  const [landingComplete, setLandingComplete] = useState(!videoUrl);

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
      {videoUrl && (
        <LandingVideo videoUrl={videoUrl} onComplete={() => setLandingComplete(true)} />
      )}
    </div>
  );
}
