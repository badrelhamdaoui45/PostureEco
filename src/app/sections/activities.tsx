import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Target, Footprints, Award } from 'lucide-react';

const activities = [
  {
    id: 'pilates',
    title: 'Cours de Pilates',
    description: 'Renforcez vos muscles profonds, améliorez votre posture et gagnez en souplesse grâce à notre programme de Pilates adapté à tous les niveaux, du débutant au confirmé.',
    icon: Award,
    benefits: [
      'Amélioration de la posture et de l\'alignement corporel',
      'Augmentation de la force, de la souplesse et de la mobilité',
      'Réduction du stress et amélioration de la concentration',
      'Prévention des blessures et rééducation',
    ],
    image: {
        imageUrl: '/P1.png',
        description: 'Woman doing pilates exercise on a mat in a bright room.',
        imageHint: 'pilates yoga',
    }
  },
  {
    id: 'nordic-walking',
    title: 'Marche Nordique',
    description: 'Profitez du plein air tout en tonifiant votre corps. La marche nordique est une activité complète qui sollicite 80% des muscles du corps.',
    icon: Footprints,
    benefits: [
      'Amélioration de la condition cardiovasculaire',
      'Renforcement musculaire complet du corps',
      'Activité sociale et conviviale en plein air',
      'Faible impact sur les articulations',
    ],
    image: {
        imageUrl: '/P2.png',
        description: 'Group of people doing nordic walking in a park.',
        imageHint: 'nordic walking',
    }
  },
];

export function ActivitiesSection() {
  return (
    <section id="activities" className="w-full py-12 md:py-24 lg:py-32 bg-background/80">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Nos Activités</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Nous proposons deux activités principales pour maintenir une bonne condition physique et favoriser le lien social.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none mt-12">
          {activities.map((activity) => {
            const image = activity.image;
            return (
              <Card key={activity.id} className="h-full flex flex-col transition-shadow duration-300 hover:shadow-xl hover:border-primary/50">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                       <activity.icon className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-2xl">{activity.title}</CardTitle>
                  </div>
                  <CardDescription className="pt-2">{activity.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-between">
                  {image && (
                    <div className="mb-4 overflow-hidden rounded-lg">
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        width={600}
                        height={400}
                        className="object-cover transition-transform duration-300 hover:scale-105"
                        data-ai-hint={image.imageHint}
                      />
                    </div>
                  )}
                   <div>
                    <h4 className="font-bold mb-2">Bénéfices clés :</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground list-disc pl-5">
                      {activity.benefits.map((benefit, i) => <li key={i}>{benefit}</li>)}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
