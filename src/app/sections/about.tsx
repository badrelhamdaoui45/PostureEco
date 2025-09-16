import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building, Users, Info, Hash, Fingerprint, CalendarDays, Percent } from "lucide-react";

const associationInfo = [
  { label: "Adresse", value: "350 RUE DE LA MAIRIE, 01170 CESSY", icon: Building },
  { label: "SIREN", value: "798 366 951", icon: Hash },
  { label: "SIRET (siège)", value: "798 366 951 00019", icon: Fingerprint },
  { label: "Numéro de TVA", value: "FR48798366951", icon: Percent },
  { label: "Inscription au RNA", value: "Inscrit le 13/12/2011", icon: CalendarDays },
  { label: "Identifiant RNA", value: "W013000765", icon: Info },
];

const boardMembers = [
    { name: "Crochet Alain", role: "Président" },
    { name: "Qarbal Christine", role: "Trésorier" },
    { name: "Prouvost Marie", role: "Secrétaire général" },
    { name: "Handschin Marie-Thérèse", role: "Chargé de mission" },
    { name: "Bourrin Isabelle", role: "Responsable des formations" },
    { name: "Dalmas Agnes", role: "Chargé de mission" },
];

export function AboutSection() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">À Propos de Nous</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Notre mission est de promouvoir la pratique du Pilates et de la marche nordique comme activités de loisir pour maintenir une excellente condition physique. Nous nous engageons à informer sur les multiples bienfaits de l'activité physique, tels que l'amélioration de la santé, le renforcement du lien social et l'augmentation de la qualité de vie.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-5 lg:gap-12 mt-12">
          <div className="lg:col-span-3">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                  <Info className="h-6 w-6 text-primary"/>
                  Informations sur l&apos;Association
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {associationInfo.map((item) => (
                    <li key={item.label} className="flex items-start gap-4">
                      <item.icon className="h-5 w-5 flex-shrink-0 mt-1 text-primary" />
                      <div>
                        <p className="font-semibold text-sm">{item.label}</p>
                        <p className="text-muted-foreground text-sm">{item.value}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-2">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                  <Users className="h-6 w-6 text-primary"/>
                  Nos Dirigeants
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {boardMembers.map((member) => (
                    <li key={member.name} className="flex items-start gap-3">
                       <div className="mt-1 h-2 w-2 rounded-full bg-primary" />
                       <div>
                         <p className="font-semibold">{member.name}</p>
                         <p className="text-sm text-muted-foreground">{member.role}</p>
                       </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
