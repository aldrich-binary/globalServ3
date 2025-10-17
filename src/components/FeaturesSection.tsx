import { Activity, DraftingCompass, Mail, Zap } from "lucide-react";
import Image from "next/image";
import AnimatedContent from "./AnimatedContent";

export default function FeaturesSection() {
  return (
    <section className="py-16 md:py-32  mt-40">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-12 lg:grid-cols-5 lg:gap-24">
          <div className="lg:col-span-2 ">
            <div className="md:pr-6 lg:pr-0">
              <h2 className="text-4xl font-semibold lg:text-5xl">
                Diferenciales de Global Serv
              </h2>
              <p className="mt-6">
                Despacho boutique que integra Derecho, Economía y Política para
                resolver retos complejos con rigor técnico, ética y enfoque
                multidisciplinario.
              </p>
            </div>
            <ul className="mt-8 divide-y border-y *:flex *:items-center *:gap-3 *:py-3">
              <li>
                <Mail className="size-5" />
                Metodologías de cumplimiento y control documental
              </li>
              <li>
                <Zap className="size-5" />
                Diagnósticos situacionales ágiles y accionables
              </li>
              <li>
                <Activity className="size-5" />
                Informes cuantitativos y cualitativos verificables
              </li>
              <li>
                <DraftingCompass className="size-5" />
                Diseño institucional y marcos normativos
              </li>
            </ul>
          </div>
          <div className="border-border/50 relative rounded-3xl border p-3 lg:col-span-3">
            <Image
              src={"/abogados1.png"}
              alt="abogados"
              width={1550}
              height={200}
              className="rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
