import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

const DANCE_ITEMS = [
  {
    id: "1",
    title: "Contemporary",
    description: "Fluid movement and expression.",
    src: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=600&h=400&fit=crop",
    alt: "Contemporary dance",
  },
  {
    id: "2",
    title: "Stage",
    description: "Performance and choreography.",
    src: "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=600&h=400&fit=crop",
    alt: "Stage dance",
  },
  {
    id: "3",
    title: "Collaboration",
    description: "Ensemble and duet work.",
    src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=400&fit=crop",
    alt: "Dance collaboration",
  },
];

export function DanceSection() {
  return (
    <section id="dance" className="w-full py-16 md:py-24 bg-muted/30 scroll-mt-14">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-3xl font-semibold tracking-tight mb-2">Dance</h2>
        <p className="text-muted-foreground mb-10 max-w-xl">
          Choreography, performance, and movement.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DANCE_ITEMS.map((item) => (
            <Card key={item.id} className="overflow-hidden">
              <div className="relative aspect-[3/2] w-full overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
