import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

export function HeroSection() {
  const heroImage = {
    imageUrl: "/P8.png",
    description: "A serene landscape with a clear blue sky, evoking a sense of calm and well-being.",
    imageHint: "serene landscape"
  };

  return (
    <section className="relative w-full h-[60dvh] min-h-[400px] flex items-center justify-center text-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 container px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-headline sm:text-5xl md:text-6xl lg:text-7xl !leading-tight tracking-tighter">
            Trouvez votre équilibre avec POSTURECO
          </h1>
          <p className="mt-4 max-w-xl mx-auto font-body text-base md:text-xl text-primary-foreground/90">
            Découvrez les bienfaits du Pilates et de la Marche Nordique pour améliorer votre condition physique, lien social et qualité de vie.
          </p>
          <div className="mt-8 flex justify-center">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 transition-transform duration-300 ease-in-out hover:scale-105">
              <Link href="#contact">
                Rejoignez-nous
                <ArrowDown className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
