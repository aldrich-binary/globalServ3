"use client";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import Image from "next/image";

export const HeroSection = () => {
  return (
    <>
      <main id="inicio" className="md:mt-[120px] bg-muted/50">
        <div
          aria-hidden
          className="  z-2 absolute inset-0 isolate hidden opacity-50 contain-strict lg:block"
        >
          <div className="w-140 h-320 -translate-y-87.5 absolute left-0 top-0 -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(0,0%,85%,.08)_0,hsla(0,0%,55%,.02)_50%,hsla(0,0%,45%,0)_80%)]" />
          <div className="h-320 absolute left-0 top-0 w-60 -rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.06)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)] [translate:5%_-50%]" />
          <div className="h-320 -translate-y-87.5 absolute left-0 top-0 w-60 -rotate-45 bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.04)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)]" />
        </div>

        <section className="bg-muted/50  overflow-hidden  ">
          <div className="relative mx-auto max-w-5xl px-6 pt-28 lg:pt-24 animate__animated animate__fadeInUp animate__delay-1s">
            <div className="relative z-10 mx-auto max-w-2xl text-center">
              <h1 className="text-balance text-4xl font-semibold md:text-5xl lg:text-6xl">
                Global Serv VJ, S.C.
              </h1>
              <p className="text-muted-foreground mx-auto my-8 max-w-2xl text-xl">
                Consultoría | Analítica | Servicios legales. Despacho boutique
                que integra Derecho, Economía y Política para resolver retos
                públicos y privados con rigor, ética y resultados.
              </p>

              <Button asChild size="lg">
                <Link href="#contacto">
                  <span className="btn-label">Contáctanos</span>
                </Link>
              </Button>
            </div>
          </div>

          <div className="mx-auto max-w-7xl flex justify-center items-center mt-16">
            <div className="flex justify-center items-center w-full animate__animated animate__fadeInUp animate__delay-1s">
              <Image
                width={900}
                height={900}
                alt="hero"
                src="/abogados.png"
                className="mx-auto block h-auto rounded-4xl"
                style={{
                  display: "block",
                  marginLeft: "auto",
                  marginRight: "auto",
                }}
              />
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
