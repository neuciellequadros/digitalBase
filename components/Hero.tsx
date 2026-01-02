"use client";

import { useState } from "react";
import Link from "next/link";
import { orbitron } from "@/app/layout";
import Constellation from "@/components/Constellation";

export default function HeroSection() {
  const [hoverSecond, setHoverSecond] = useState(false);

  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-black">
      <Constellation />

      <div
        className="absolute inset-0 z-[1] bg-gradient-to-b from-black/45 via-black/10 to-black"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 text-center">
        <h1
          className="text-4xl font-bold leading-tight text-white md:text-6xl lg:text-7xl"
          style={{ fontFamily: orbitron.style.fontFamily }}
        >
          Seu negócio
          <span className="block text-orange-500 drop-shadow-[0_0_25px_rgba(255,140,0,0.55)]">
            não pode ser invisível no digital
          </span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg text-white/80 md:text-xl">
          Desenvolvemos soluções digitais que constroem autoridade, escalam
          empresas e impulsionam crescimento real.
        </p>

        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className={`rounded-md px-8 py-4 text-sm font-semibold text-white shadow-lg transition md:text-base
              ${
                hoverSecond
                  ? "bg-black shadow-black/40"
                  : "bg-orange-500 shadow-orange-500/30 hover:bg-orange-600 hover:shadow-orange-500/50"
              }
            `}
          >
            Começar agora
          </Link>

          <Link
            href="/plans"
            onMouseEnter={() => setHoverSecond(true)}
            onMouseLeave={() => setHoverSecond(false)}
            className="rounded-md border border-white/20 px-8 py-4 text-sm font-semibold text-white transition hover:bg-orange-500 md:text-base"
          >
            Ver soluções
          </Link>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 z-10 h-32 w-full bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}
