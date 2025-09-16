import Image from 'next/image';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Camera } from 'lucide-react';

const galleryImages = [
  { id: 'p1', src: '/P1.png', alt: 'Pilates class in action', hint: 'pilates class', width: 600, height: 400 },
  { id: 'p2', src: '/P2.png', alt: 'Nordic walking group', hint: 'nordic walking', width: 400, height: 600 },
  { id: 'p3', src: '/P3.png', alt: 'Stretching exercises', hint: 'stretching pilates', width: 600, height: 400 },
  { id: 'p4', src: '/P4.png', alt: 'Outdoor activity', hint: 'outdoor activity', width: 600, height: 400 },
  { id: 'p5', src: '/P5.png', alt: 'Group photo of members', hint: 'group photo', width: 400, height: 600 },
  { id: 'p6', src: '/P6.png', alt: 'Pilates equipment', hint: 'pilates equipment', width: 600, height: 400 },
  { id: 'p8', src: '/P8.png', alt: 'Enjoying the landscape', hint: 'landscape nature', width: 600, height: 400 },
  { id: 'p9', src: '/P9.png', alt: 'Close-up of Nordic walking poles', hint: 'walking poles', width: 400, height: 600 },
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
                    width={image.width}
                    height={image.height}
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
