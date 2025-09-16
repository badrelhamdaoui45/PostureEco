import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { HeroSection } from '@/app/sections/hero';
import { ActivitiesSection } from '@/app/sections/activities';
import { AiSuggesterSection } from '@/app/sections/ai-suggester';
import { AboutSection } from '@/app/sections/about';
import { FaqSection } from '@/app/sections/faq';
import { ContactSection } from '@/app/sections/contact';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ActivitiesSection />
        <AiSuggesterSection />
        <AboutSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
