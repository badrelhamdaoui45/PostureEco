import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { HeroSection } from '@/app/sections/hero';
import { ActivitiesSection } from '@/app/sections/activities';
import { AiSuggesterSection } from '@/app/sections/ai-suggester';
import { AboutSection } from '@/app/sections/about';
import { FaqSection } from '@/app/sections/faq';
import { ContactSection } from '@/app/sections/contact';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ActivitiesSection />
        <div className="bg-accent/20 py-12 text-center">
          <div className="container">
            <h3 className="text-2xl font-headline font-bold">Découvrez notre galerie de photos</h3>
            <p className="text-muted-foreground mt-2 mb-6">Voyez notre association en action.</p>
            <Button asChild>
              <Link href="/gallery">
                Voir la galerie
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
        <AiSuggesterSection />
        <AboutSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
