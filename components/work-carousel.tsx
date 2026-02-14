"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

const WORK_ITEMS = [
  {
    id: "1",
    title: "Wedding",
    description: "Moments and emotions from the day.",
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop",
    alt: "Wedding photography",
  },
  {
    id: "2",
    title: "Portrait",
    description: "Natural light and expression.",
    src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=400&fit=crop",
    alt: "Portrait photography",
  },
  {
    id: "3",
    title: "Editorial",
    description: "Staged and conceptual work.",
    src: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=600&h=400&fit=crop",
    alt: "Editorial photography",
  },
  {
    id: "4",
    title: "Contemporary",
    description: "Fluid movement and expression.",
    src: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=600&h=400&fit=crop",
    alt: "Contemporary dance",
  },
  {
    id: "5",
    title: "Stage",
    description: "Performance and choreography.",
    src: "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=600&h=400&fit=crop",
    alt: "Stage dance",
  },
  {
    id: "6",
    title: "Collaboration",
    description: "Ensemble and duet work.",
    src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=400&fit=crop",
    alt: "Dance collaboration",
  },
];

export function WorkCarousel() {
  return (
    <section
      id="photography"
      className="w-full min-h-[80vh] py-16 md:py-24 bg-background scroll-mt-14"
    >
      <div className="container mx-auto px-4 max-w-6xl mb-8">
        <h2 className="text-3xl font-semibold tracking-tight mb-2">Work</h2>
        <p className="text-muted-foreground max-w-xl">
          Photography and dance across weddings, portraits, editorial, and
          performance.
        </p>
      </div>
      <div
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-6 px-4 md:px-8 scroll-smooth"
        style={{ scrollbarWidth: "thin" }}
      >
        {WORK_ITEMS.map((item) => (
          <Card
            key={item.id}
            className="flex-shrink-0 w-[85vw] max-w-2xl snap-center overflow-hidden"
          >
            <div className="relative aspect-[3/2] w-full overflow-hidden">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 85vw, 672px"
              />
            </div>
            <CardHeader>
              <CardTitle>{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
