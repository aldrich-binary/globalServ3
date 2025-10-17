"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronRight, Scale } from "lucide-react";
import Link from "next/link";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogDescription,
  DialogFooter,
} from "./ui/dialog";
import { useState } from "react";

export default function Services() {
  return (
    <section id="servicios">
      <div className="py-32">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <h2 className="text-balance text-3xl font-semibold md:text-4xl">
              Servicios profesionales para sector público y privado
            </h2>
            <p className="text-muted-foreground mt-6">
              Consultoría, analítica y servicios legales con enfoque integral en
              Derecho, Economía y Política. Metodologías alineadas a normativa
              aplicable y resultados verificables.
            </p>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <IntegrationCard
              title="Consultoría gubernamental"
              description="Asesoría a gobiernos estatales y municipales en diseño institucional, transición (entrega–recepción) y controles para garantizar legalidad y continuidad."
            >
              <Scale />
            </IntegrationCard>

            <IntegrationCard
              title="Asesoría jurídica y financiera"
              description="Consultoría en marcos legales, convenios, derecho comercial, y evaluación financiera para la adecuada toma de decisiones."
            >
              <Scale />
            </IntegrationCard>

            <IntegrationCard
              title="Auditoría legal a fideicomisos"
              description="Revisión cualitativa y cuantitativa de recursos y estructuras fiduciarias; cumplimiento y trazabilidad documental."
            >
              <Scale />
            </IntegrationCard>

            <IntegrationCard
              title="Transición de gobierno"
              description="Capacitación de servidores públicos, metodologías, diagnósticos situacionales e informes para aclaraciones y deslinde de responsabilidades."
            >
              <Scale />
            </IntegrationCard>

            <IntegrationCard
              title="Diseño institucional y marcos legales"
              description="Creación y revisión de procedimientos, controles y marcos normativos para un ejercicio público y corporativo eficaz."
            >
              <Scale />
            </IntegrationCard>

            <IntegrationCard
              title="Estudios y políticas públicas"
              description="Estudios de mercado y opinión, consultoría y diagnósticos para la generación y evaluación de políticas públicas."
            >
              <Scale />
            </IntegrationCard>
          </div>
        </div>
      </div>
    </section>
  );
}

const IntegrationCard = ({
  title,
  description,
  children,
  link = "https://github.com/meschacirung/cnblocks",
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  link?: string;
}) => {
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);

  return (
    <>
      <Card className="p-6">
        <div className="relative">
          <div className="*:size-10">{children}</div>

          <div className="space-y-2 py-6">
            <h3 className="text-base font-medium">{title}</h3>
            <p className="text-muted-foreground line-clamp-2 text-sm">
              {description}
            </p>
          </div>

          <div className="flex gap-3 border-t border-dashed pt-6">
            <Button
              variant="secondary"
              size="sm"
              className="gap-1 pr-2 shadow-none"
              onClick={() => setIsDialogOpen(true)}
            >
              <span className="inline-flex items-center gap-1">
                Saber más
                <ChevronRight className="ml-0 !size-3.5 opacity-50" />
              </span>
            </Button>
          </div>
        </div>
      </Card>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>{title}</DialogHeader>
          <DialogDescription>{description}</DialogDescription>
        </DialogContent>
      </Dialog>
    </>
  );
};
