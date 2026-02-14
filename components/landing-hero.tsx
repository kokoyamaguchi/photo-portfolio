"use client";

import Image from "next/image";
import { useMemo } from "react";

const QUOTE = `Amar es combatir, si dos se besan
el mundo cambia, encarnan los deseos,
el pensamiento encarna.
Octavio Paz`;

const LETTER_DELAY_MS = 45;
const IMAGE_APPEAR_DELAY_MS = 600;

export function LandingHero({ visible }: { visible?: boolean }) {
  const chars = useMemo(() => QUOTE.split(""), []);

  return (
    <section
      className="fixed inset-0 z-0 min-h-screen w-full flex flex-col items-center justify-center px-4 py-16 bg-background"
      aria-label="Landing hero with portrait and quote"
    >
      <div className="relative w-full max-w-2xl flex justify-center">
        <div className="relative aspect-[3/4] w-full max-w-md overflow-hidden">
          <Image
            src="/landing-hero.png"
            alt="Couple under veil"
            fill
            className="object-cover object-center opacity-75"
            priority
            sizes="(max-width: 768px) 100vw, 28rem"
            style={{ borderRadius: 0 }}
          />
        </div>
        <blockquote
          className="absolute top-[80%] right-4 md:right-12 z-10 text-right text-base md:text-2xl leading-relaxed text-red-600 w-fit -translate-y-1/2 translate-x-1/2"
          style={{ fontFamily: "var(--font-homemade-apple), cursive", transformOrigin: "center center" }}
        >
          {chars.map((char, i) =>
            char === "\n" ? (
              <br key={i} />
            ) : (
              <span
                key={i}
                className={`inline-block opacity-0 ${visible ? "animate-handwritten-reveal" : ""}`}
                style={
                  visible
                    ? {
                        animationDelay: `${IMAGE_APPEAR_DELAY_MS + i * LETTER_DELAY_MS}ms`,
                        animationFillMode: "forwards",
                      }
                    : undefined
                }
              >
                {char === " " ? "\u00A0" : char}
              </span>
            )
          )}
        </blockquote>
      </div>
    </section>
  );
}
