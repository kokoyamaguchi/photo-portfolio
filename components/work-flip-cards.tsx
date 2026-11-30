"use client";

import { useRef } from "react";
import Image from "next/image";

const WORK_ITEMS = [
  {
    id: "bodas",
    title: "Bodas",
    description: "Ceremonias, retratos y momentos en el día más especial.",
    src: "/bodas-thumbnail.png",
    alt: "Wedding photography",
  },
  {
    id: "bar-mitzvahs",
    title: "Bar Mitzvahs",
    description: "Celebrando el hito con familia y amigos.",
    src: "/bar-mitzvah-thumbnail-2.png",
    alt: "Bar mitzvah photography",
  },
  {
    id: "quinceañeras",
    title: "Quinceañeras",
    description: "La transición a una nueva etapa, capturada con estilo.",
    src: "/quinceaneras-thumbnail.png",
    alt: "Quinceañera photography",
  },
  {
    id: "eventos",
    title: "Eventos",
    description: "Celebraciones, fiestas y momentos que perduran.",
    src: "/eventos-thumbnail.png",
    alt: "Event photography",
  },
];

export function WorkFlipCards() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="photography"
      className="relative z-10 w-full min-h-[80vh] py-16 md:py-24 bg-[#e6ee9c] scroll-mt-14"
    >
      <div className="container mx-auto px-4 max-w-6xl mb-8 text-center">
        <h2
          className="text-5xl md:text-6xl font-normal tracking-tight mb-0"
          style={{ fontFamily: "var(--font-instrument-serif), serif" }}
        >
          Selected Work
        </h2>
        <p
          className="text-base md:text-2xl text-red-600 max-w-xl mx-auto leading-snug -mt-4"
          style={{ fontFamily: "var(--font-homemade-apple), cursive" }}
        >
          Explore cualquier colección.
        </p>
      </div>

      <div
        ref={containerRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-6 px-4 md:px-8 scroll-smooth"
        style={{ scrollbarWidth: "thin" }}
      >
        {WORK_ITEMS.map((item) => (
          <article
            key={item.id}
            className="flex-shrink-0 w-[85vw] max-w-md snap-center border border-border bg-card shadow overflow-hidden"
          >
            <div className="relative aspect-[3/2] w-full overflow-hidden">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 85vw, 448px"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold tracking-tight mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
