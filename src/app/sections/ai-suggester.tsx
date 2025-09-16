'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  suggestActivityCombinations,
  type SuggestActivityCombinationsOutput,
} from '@/ai/flows/suggest-activity-combinations';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, Bot, Loader2, Lightbulb } from 'lucide-react';

const formSchema = z.object({
  needs: z.string().min(10, {
    message: 'Veuillez décrire vos besoins en au moins 10 caractères.',
  }),
  demographic: z.string().min(5, {
    message: 'Veuillez décrire votre profil en au moins 5 caractères.',
  }),
});

export function AiSuggesterSection() {
  const [result, setResult] = useState<SuggestActivityCombinationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      needs: '',
      demographic: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const suggestionResult = await suggestActivityCombinations(values);
      setResult(suggestionResult);
    } catch (error) {
      console.error('Error fetching suggestions:', error);
      toast({
        variant: 'destructive',
        title: 'Erreur',
        description: 'Impossible de générer des suggestions. Veuillez réessayer.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section id="ai-suggester" className="w-full py-12 md:py-24 lg:py-32 bg-accent/20">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-headline font-bold tracking-tighter md:text-4xl/tight">
            Quelle activité est faite pour vous ?
          </h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Utilisez notre assistant IA pour recevoir une recommandation personnalisée basée sur vos besoins et votre profil.
          </p>
        </div>
        <div className="mx-auto w-full max-w-2xl">
          <Card className="text-left">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <Bot className="h-6 w-6 text-accent" />
                Assistant Personnel
              </CardTitle>
              <CardDescription>
                Remplissez les champs ci-dessous pour obtenir votre suggestion.
              </CardDescription>
            </CardHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="needs"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Vos besoins</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Ex: améliorer ma souplesse, réduire le stress, me muscler..."
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="demographic"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Votre profil</FormLabel>
                        <FormControl>
                          <Input placeholder="Ex: senior, peu sportif, jeune maman..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
                <CardFooter>
                  <Button type="submit" disabled={isLoading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    {isLoading ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="mr-2 h-4 w-4" />
                    )}
                    Obtenir une suggestion
                  </Button>
                </CardFooter>
              </form>
            </Form>
          </Card>
          {(isLoading || result) && (
            <div className="mt-6">
              {isLoading && (
                <div className="flex flex-col items-center justify-center rounded-lg border bg-card p-8 text-center shadow-sm">
                  <Loader2 className="mb-4 h-8 w-8 animate-spin text-accent" />
                  <p className="font-semibold">Analyse de votre profil en cours...</p>
                  <p className="text-sm text-muted-foreground">Notre IA prépare votre recommandation.</p>
                </div>
              )}
              {result && (
                <Card className="text-left animate-in fade-in-50 slide-in-from-bottom-5">
                  <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                       <Lightbulb className="w-6 h-6 text-primary"/>
                       Votre suggestion personnalisée
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-bold font-headline text-lg">Activités suggérées :</h4>
                      <ul className="mt-2 list-disc space-y-1 pl-5">
                        {result.suggestions.map((suggestion, index) => (
                          <li key={index} className="font-semibold text-primary">{suggestion}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold font-headline text-lg">Pourquoi c&apos;est un bon choix pour vous :</h4>
                      <p className="mt-2 text-muted-foreground">{result.reasoning}</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
