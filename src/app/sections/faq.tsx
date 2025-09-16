import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Quels sont les horaires des cours ?",
    answer: "Les horaires des cours sont disponibles sur notre page de planning. Nous proposons des cours en matinée, après-midi et soirée pour s'adapter à votre emploi du temps.",
  },
  {
    question: "Quels sont les tarifs ?",
    answer: "Nous proposons plusieurs formules d'abonnement (annuel, trimestriel, carte de 10 séances). Vous pouvez consulter la grille tarifaire complète dans notre section 'Tarifs' ou nous contacter pour plus de détails.",
  },
  {
    question: "Faut-il un équipement spécifique ?",
    answer: "Pour le Pilates, un tapis de sol est recommandé. Nous en avons quelques-uns à disposition. Pour la Marche Nordique, des bâtons spécifiques sont nécessaires. Nous pouvons vous en prêter pour vos premières séances.",
  },
  {
    question: "Les activités sont-elles adaptées aux débutants ?",
    answer: "Absolument ! Nos coachs sont formés pour adapter les exercices à tous les niveaux, du débutant complet au sportif confirmé. N'hésitez pas à signaler votre niveau lors de votre inscription.",
  },
  {
    question: "Est-il possible de faire une séance d'essai ?",
    answer: "Oui, nous proposons une séance d'essai gratuite pour vous permettre de découvrir nos activités et l'ambiance de l'association. Contactez-nous pour réserver votre place.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32 bg-background/80">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Questions Fréquentes</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Trouvez ici les réponses à vos interrogations les plus courantes.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-3xl w-full mt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="font-headline text-lg text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
