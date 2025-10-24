'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, CreditCard, Calendar, LogOut, Loader2, AlertTriangle, FileText } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    try {
        const authStatus = sessionStorage.getItem('isAdminAuthenticated');
        if (authStatus === 'true') {
          setIsAuthenticated(true);
        } else {
          router.replace('/admin');
        }
    } catch (error) {
        setIsAuthenticated(false);
    }
  }, [router]);

  const handleLogout = () => {
    try {
        sessionStorage.removeItem('isAdminAuthenticated');
    } finally {
        router.push('/admin');
    }
  };
  
  if (isAuthenticated === null) {
      return (
          <div className="flex min-h-dvh flex-col items-center justify-center bg-background">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="mt-4 text-muted-foreground">Vérification de l'authentification...</p>
          </div>
      )
  }

  if (isAuthenticated === false) {
      return (
          <div className="flex min-h-dvh flex-col items-center justify-center bg-background">
              <AlertTriangle className="h-12 w-12 text-destructive" />
              <h1 className="mt-4 text-2xl font-bold">Accès non autorisé</h1>
              <p className="mt-2 text-muted-foreground">Vous allez être redirigé vers la page de connexion.</p>
          </div>
      )
  }


  return (
    <div className="flex min-h-dvh flex-col bg-background">
        <Header />
        <main className="flex-1 py-12 md:py-24 lg:py-32">
            <div className="container">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <h1 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">
                        Tableau de Bord Administrateur
                    </h1>
                    <Button onClick={handleLogout} variant="outline">
                        <LogOut className="mr-2 h-4 w-4" />
                        Se déconnecter
                    </Button>
                </div>
                
                <div className="grid gap-8 lg:grid-cols-3">
                    <div className="lg:col-span-1">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-3 font-headline">
                                    <User className="h-6 w-6 text-primary" />
                                    Profil
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <p className="text-lg font-semibold">Bourrin Isabelle</p>
                                <p className="text-sm text-muted-foreground">Responsable des formations</p>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="lg:col-span-2 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                         <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-3 font-headline text-lg">
                                    <CreditCard className="h-5 w-5 text-primary" />
                                    Paiements
                                </CardTitle>
                                <CardDescription>Ceci est une section de démonstration.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground text-sm">La liste des paiements récents des membres apparaîtrait ici.</p>
                            </CardContent>
                        </Card>
                        
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-3 font-headline text-lg">
                                    <Calendar className="h-5 w-5 text-primary" />
                                    Cours à venir
                                </CardTitle>
                                <CardDescription>Ceci est une section de démonstration.</CardDescription>
                            </CardHeader>
                             <CardContent>
                                <p className="text-muted-foreground text-sm">Le planning des prochains cours serait affiché ici.</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-3 font-headline text-lg">
                                    <FileText className="h-5 w-5 text-primary" />
                                    Documents
                                </CardTitle>
                                <CardDescription>Ceci est une section de démonstration.</CardDescription>
                            </CardHeader>
                             <CardContent>
                                <p className="text-muted-foreground text-sm">La gestion des documents (inscriptions, etc.) se ferait ici.</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </main>
        <Footer />
    </div>
  );
}
