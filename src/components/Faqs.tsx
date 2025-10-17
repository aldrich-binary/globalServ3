"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";

export default function FAQsTwo() {
  const faqItems = [
    {
      id: "item-1",
      question: "¿Qué es Global Serv VJ, S.C. y cuál es su enfoque?",
      answer:
        "Despacho boutique fundado en 2016 que integra Derecho, Economía y Política para ofrecer consultoría, analítica y servicios legales al sector público y privado.",
    },
    {
      id: "item-2",
      question: "¿Qué servicios brindan a gobiernos estatales y municipales?",
      answer:
        "Diseño institucional, procesos de transición (entrega–recepción), metodologías de control, diagnósticos situacionales e informes para aclaraciones y deslinde de responsabilidades.",
    },
    {
      id: "item-3",
      question: "¿Qué tipo de asesoría jurídica y financiera ofrecen?",
      answer:
        "Revisión y generación de marcos legales, elaboración de convenios, derecho comercial y evaluación financiera para una toma de decisiones informada.",
    },
    {
      id: "item-4",
      question:
        "¿Con qué experiencia cuentan en auditoría legal y fideicomisos?",
      answer:
        "Realizamos auditorías legales a fideicomisos y recursos públicos con revisiones cualitativas y cuantitativas, asegurando trazabilidad y cumplimiento normativo.",
    },
    {
      id: "item-5",
      question: "¿Quiénes son algunos clientes recientes?",
      answer:
        "Gobiernos estatales de Puebla y Tamaulipas; sector privado como Grupo Actuarial y Servicios, Hoplites S.A. de C.V., entre otros.",
    },
  ];

  return (
    <section id="preguntas" className="py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-balance text-3xl font-bold md:text-4xl lg:text-5xl">
            Preguntas frecuentes
          </h2>
          <p className="text-muted-foreground mt-4 text-balance">
            Respuestas rápidas sobre nuestro despacho, servicios y experiencia
            sectorial.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-xl">
          <Accordion
            type="single"
            collapsible
            className="bg-card ring-muted w-full rounded-2xl border px-8 py-3 shadow-sm ring-4 dark:ring-0"
          >
            {faqItems.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="border-dashed"
              >
                <AccordionTrigger className="cursor-pointer text-base hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-base">{item.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <p className="text-muted-foreground mt-6 px-8">
            ¿No encuentras lo que buscas? Escríbenos a{" "}
            <Link
              href="mailto:contacto@globalserv.mx"
              className="text-primary font-medium hover:underline"
            >
              contacto@globalserv.mx
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
