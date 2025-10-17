import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CallToAction() {
  return (
    <section id="contacto" className="py-16 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <h2 className="text-balance text-4xl font-semibold lg:text-5xl">
            ¿Listo para hablar con Global Serv?
          </h2>
          <p className="mt-4">
            Agendemos una llamada para conocer tu proyecto y necesidades.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <Link href="mailto:contacto@globalserv.mx">
                <span>Escríbenos</span>
              </Link>
            </Button>

            <Button asChild size="lg" variant="outline">
              <Link href="tel:+525518501755">
                <span>Llámanos</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
