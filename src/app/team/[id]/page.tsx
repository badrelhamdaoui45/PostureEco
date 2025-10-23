import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { teamMembers, type TeamMember } from '@/lib/team-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

type TeamMemberPageProps = {
  params: {
    id: string;
  };
};

export default function TeamMemberPage({ params }: TeamMemberPageProps) {
  const member = teamMembers.find(m => m.id.toLowerCase() === params.id.toLowerCase());

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container flex flex-col items-center justify-center gap-4 px-4 text-center md:px-6">
            {member ? (
              <Card className="w-full max-w-md">
                <CardHeader className="items-center">
                  <div className="relative h-32 w-32 rounded-full overflow-hidden border-4 border-primary/20 shadow-lg">
                    <Image
                      src={member.imageUrl}
                      alt={`Portrait de ${member.name}`}
                      fill
                      className="object-cover"
                      data-ai-hint={member.imageHint}
                    />
                  </div>
                  <CardTitle className="font-headline text-3xl mt-4">{member.name}</CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-accent" />
                    {member.role}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Identifiant : {member.id}</p>
                </CardContent>
              </Card>
            ) : (
              <div className="text-center">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Membre non trouvé</h1>
                <p className="mt-4 text-muted-foreground md:text-xl">
                  Désolé, nous n'avons pas pu trouver de membre avec l'ID "{params.id}".
                </p>
                <Button asChild className="mt-8">
                  <Link href="/team">Retour à la recherche</Link>
                </Button>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
