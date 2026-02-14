import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

const PHOTOGRAPHY_ITEMS = [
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
];

export function PhotographySection() {
  return (
    <section id="photography" className="w-full py-16 md:py-24 bg-background scroll-mt-14">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-3xl font-semibold tracking-tight mb-2">
          Photography
        </h2>
        <p className="text-muted-foreground mb-10 max-w-xl">
          Selected work across weddings, portraits, and editorial.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PHOTOGRAPHY_ITEMS.map((item) => (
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
