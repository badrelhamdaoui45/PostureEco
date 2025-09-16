import { LocationMap } from "@/components/location-map";
import { ContactForm } from "@/components/contact-form";

export function ContactSection() {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32 bg-accent/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Nous Contacter</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Une question ? Envie de vous inscrire ? N'hésitez pas à nous laisser un message.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-2 lg:gap-12 mt-12">
          <div className="flex flex-col justify-center space-y-4">
             <ContactForm />
          </div>
          <div className="rounded-xl overflow-hidden shadow-2xl">
            <LocationMap />
          </div>
        </div>
      </div>
    </section>
  );
}
