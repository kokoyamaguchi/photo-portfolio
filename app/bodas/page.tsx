import { Header } from "@/components/header";
import { AnimatedSubtitle } from "@/components/animated-subtitle";

export default function BodasPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-14 min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center container mx-auto max-w-6xl px-4 text-center">
        <h2
          className="text-7xl font-normal tracking-tight mb-2 uppercase"
          style={{ fontFamily: "var(--font-instrument-serif), serif" }}
        >
          Bodas
        </h2>
        <AnimatedSubtitle>Wedding moments and celebrations.</AnimatedSubtitle>
      </main>
    </div>
  );
}
