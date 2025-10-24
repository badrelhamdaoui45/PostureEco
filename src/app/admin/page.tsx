'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Lock } from 'lucide-react';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // IMPORTANT: This is NOT a secure way to handle login.
    // This is for placeholder purposes only.
    if (email === 'contact@postureco.fr' && password === 'Bourrin202?!@') {
      // In a real app, you would handle session/token management.
      // For this placeholder, we'll use sessionStorage.
      try {
        sessionStorage.setItem('isAdminAuthenticated', 'true');
        router.push('/admin/dashboard');
      } catch (error) {
        toast({
            variant: 'destructive',
            title: 'Erreur de connexion',
            description: 'Impossible de stocker la session. Assurez-vous que les cookies et le stockage de session sont activés.',
        });
      }
    } else {
      toast({
        variant: 'destructive',
        title: 'Erreur de connexion',
        description: 'Email ou mot de passe incorrect.',
      });
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center bg-accent/20 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-2xl flex items-center justify-center gap-2">
            <Lock className="h-6 w-6" />
            Espace Administrateur
          </CardTitle>
          <CardDescription>Veuillez vous connecter pour continuer.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="contact@postureco.fr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="w-full">
              Se connecter
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
