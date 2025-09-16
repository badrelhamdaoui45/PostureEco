import Image from 'next/image';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Camera } from 'lucide-react';

const galleryImages = [
  { id: 'p1', src: 'https://picsum.photos/seed/p1/600/400', alt: 'Pilates class in action', hint: 'pilates class' },
  { id: 'p2', src: 'https://picsum.photos/seed/p2/400/600', alt: 'Nordic walking group', hint: 'nordic walking' },
  { id: 'p3', src: 'https://picsum.photos/seed/p3/600/400', alt: 'Stretching exercises', hint: 'stretching pilates' },
  { id: 'p4', src: 'https://picsum.photos/seed/p4/600/400', alt: 'Outdoor activity', hint: 'outdoor activity' },
  { id: 'p5', src: 'https://picsum.photos/seed/p5/400/600', alt: 'Group photo of members', hint: 'group photo' },
  { id: 'p6', src: 'https://picsum.photos/seed/p6/600/400', alt: 'Pilates equipment', hint: 'pilates equipment' },
  { id: 'p8', src: 'https://picsum.photos/seed/p8/600/400', alt: 'Enjoying the landscape', hint: 'landscape nature' },
  { id: 'p9', src: 'https://picsum.photos/seed/p9/400/600', alt: 'Close-up of Nordic walking poles', hint: 'walking poles' },
];

export default function GalleryPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section id="gallery" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                 <Camera className="mx-auto h-12 w-12 text-primary" />
                <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Notre Galerie</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Découvrez en images les moments forts de nos activités Pilates et Marche Nordique.
                </p>
              </div>
            </div>
            <div className="mt-12 columns-2 gap-4 sm:columns-3 md:columns-4">
              {galleryImages.map((image) => (
                <div key={image.id} className="mb-4 break-inside-avoid">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={600}
                    height={400}
                    className="h-auto w-full rounded-lg object-cover shadow-lg transition-transform duration-300 hover:scale-105"
                    data-ai-hint={image.hint}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
