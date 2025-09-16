import Link from "next/link";
import { PersonStanding, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";

const navLinks = [
  { href: "#activities", label: "Activités" },
  { href: "#about", label: "À Propos" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <PersonStanding className="h-8 w-8 text-primary" />
          <span className="font-bold font-headline text-xl inline-block">POSTURECO</span>
        </Link>
        <nav className="hidden md:flex flex-1 items-center space-x-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-foreground/60 transition-colors hover:text-foreground/80">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
            <Button asChild className="hidden md:inline-flex">
                <Link href="#ai-suggester">Testez notre IA</Link>
            </Button>
            <Sheet>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="md:hidden">
                        <Menu className="h-6 w-6" />
                        <span className="sr-only">Ouvrir le menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="right">
                    <Link href="/" className="mr-6 flex items-center space-x-2 mb-6">
                        <PersonStanding className="h-8 w-8 text-primary" />
                        <span className="font-bold font-headline text-xl inline-block">POSTURECO</span>
                    </Link>
                    <div className="flex flex-col space-y-4">
                        {navLinks.map((link) => (
                           <SheetClose key={link.href} asChild>
                             <Link href={link.href} className="text-lg font-medium text-foreground/80 transition-colors hover:text-foreground">
                               {link.label}
                             </Link>
                           </SheetClose>
                        ))}
                         <SheetClose asChild>
                            <Button asChild className="mt-4">
                                <Link href="#ai-suggester">Testez notre IA</Link>
                            </Button>
                         </SheetClose>
                    </div>
                </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  );
}
