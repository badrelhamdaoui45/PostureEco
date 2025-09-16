import { MapPin, Mail, Globe, Info } from "lucide-react";
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t bg-background">
      <div className="container py-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-2 text-center md:text-left">
            <p className="text-lg font-bold font-headline">POSTURECO</p>
            <p className="text-sm text-muted-foreground">
              Association Pilates et Marche Nordique, Loisir
            </p>
             <p className="text-xs text-muted-foreground pt-4">
                &copy; {currentYear} POSTURECO. Association créée en 2011.
            </p>
          </div>
          <div className="space-y-3">
             <h4 className="font-semibold text-center md:text-left font-headline">Contact & Infos</h4>
             <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 flex-shrink-0 text-primary"/>
                <span>350 RUE DE LA MAIRIE, 01170 CESSY</span>
             </div>
             <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 flex-shrink-0 text-primary"/>
                <a href="mailto:contact@postureco.fr" className="hover:text-primary">contact@postureco.fr</a>
             </div>
          </div>
           <div className="space-y-3">
             <h4 className="font-semibold text-center md:text-left font-headline">Légal</h4>
             <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Globe className="h-4 w-4 flex-shrink-0 text-primary"/>
                <Link href="/" className="hover:text-primary">postureco.fr</Link>
             </div>
             <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Info className="h-4 w-4 flex-shrink-0 text-primary"/>
                <span>ID Association: W013000765</span>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
