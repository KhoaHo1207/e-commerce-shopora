import Hero from "@/components/home/Hero";
import Latest from "@/components/home/Latest";

export default function HomePage() {
  return (
    <main className="mb-16 space-y-16">
      <Hero />
      <Latest />
    </main>
  );
}
