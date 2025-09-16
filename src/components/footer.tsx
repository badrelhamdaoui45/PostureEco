export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t">
      <div className="container flex-col gap-4 md:flex-row flex items-center justify-between py-8">
        <div className="text-center md:text-left">
          <p className="text-sm font-medium font-headline">POSTURECO</p>
          <p className="text-xs text-muted-foreground">Association Pilates et Marche Nordique, Loisir</p>
        </div>
        <p className="text-xs text-muted-foreground text-center">
          &copy; {currentYear} PostureEco. Association créée en 2011.
        </p>
      </div>
    </footer>
  );
}
