import { Cpu, Lock, Sparkles, Zap } from "lucide-react";
import Image from "next/image";

export default function ContentSection() {
  return (
    <section id="historia" className="py-16 md:py-32">
      <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-12">
        <div className="mx-auto max-w-xl space-y-6 text-center md:space-y-12">
          <h2 className="text-balance text-4xl font-medium lg:text-5xl">
            Historia y perfil de Global Serv
          </h2>
          <p>
            Surgimos en 2016 para asesorar, asistir y colaborar de forma
            integral en servicios contables, financieros, administrativos,
            fiscales, legales, económicos y políticos. Atendemos a empresas
            nacionales y extranjeras, cámaras empresariales y gobiernos en todos
            sus niveles.
          </p>
        </div>
        <Image
          className="rounded-(--radius) grayscale"
          src="/abogados2.png"
          alt="team image"
          height={1500}
          width={1500}
          loading="lazy"
        />

        <div className="relative mx-auto grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-8 lg:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Zap className="size-4" />
              <h3 className="text-sm font-medium">Enfoque boutique</h3>
            </div>
            <p className="text-muted-foreground text-sm">
              Diferencial basado en la funcionalidad de las Ciencias Sociales:
              Derecho, Economía y Política.
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Cpu className="size-4" />
              <h3 className="text-sm font-medium">Alianzas especializadas</h3>
            </div>
            <p className="text-muted-foreground text-sm">
              Asociados con despachos líderes en derecho administrativo y
              constitucional, finanzas, auditoría y sectores estratégicos.
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Lock className="size-4" />
              <h3 className="text-sm font-medium">
                Metodologías y cumplimiento
              </h3>
            </div>
            <p className="text-muted-foreground text-sm">
              Entrega–recepción, control documental y cumplimiento normativo
              para garantizar legalidad y continuidad.
            </p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4" />
              <h3 className="text-sm font-medium">Resultados verificables</h3>
            </div>
            <p className="text-muted-foreground text-sm">
              Informes cuantitativos y cualitativos para aclaraciones, deslinde
              de responsabilidades y toma de decisiones.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
