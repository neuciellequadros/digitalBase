"use client";

import Link from "next/link";
import { orbitron } from "@/app/layout";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
      {/* Overlay de contraste sobre a fumaça */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/0 to-black" />

      {/* Conteúdo */}
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 text-center">
        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-white"
          style={{ fontFamily: orbitron.style.fontFamily }}
        >
          Seu negócio
          <span className="block text-orange-500 drop-shadow-[0_0_25px_rgba(255,140,0,0.55)]">
            precisa existir no digital
          </span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg md:text-xl text-white/80">
          Criamos sites e experiências digitais que geram autoridade,
          posicionamento e crescimento real para sua empresa.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row items-center gap-4">
          <Link
            href="/contact"
            className="rounded-md bg-orange-500 px-8 py-4 text-sm md:text-base font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:bg-orange-600 hover:shadow-orange-500/50"
          >
            Começar agora
          </Link>

          <Link
            href="/plans"
            className="rounded-md border border-white/20 px-8 py-4 text-sm md:text-base font-semibold text-white transition hover:bg-white/10"
          >
            Ver planos
          </Link>
        </div>
      </div>

      {/* Fade inferior para transição suave com próxima seção */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-32 w-full bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}
