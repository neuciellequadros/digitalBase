"use client";

import Link from "next/link";
import { orbitron } from "@/app/layout";

const footerLinks = [
  { label: "Sobre Nós", href: "/about" },
  { label: "Serviços", href: "/services" },
  { label: "Planos", href: "/plans" },
  { label: "Contato", href: "/contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 w-full pb-8 pt-14 sm:pt-16">
      {/* fade pra “assentar” no fundo */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/0 to-black/55" />

      <div className="mx-4 md:mx-6">
        <div
          className="
            rounded-xl
            border border-white/15
            bg-white/3
            bg-gradient-to-b from-white/8 to-white/0
            backdrop-blur-xl
            shadow-[0_8px_32px_rgba(0,0,0,0.20)]
          "
        >
          <div className="flex flex-col gap-10 p-5 sm:p-7 md:p-10">
            {/* TOP: vira grid responsiva */}
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
              {/* Brand / descrição */}
              <div className="md:col-span-5">
                <Link
                  href="/"
                  className="inline-flex select-none items-center gap-1"
                  style={{ fontFamily: orbitron.style.fontFamily }}
                  aria-label="DigitalBase"
                >
                  <span className="text-xl font-bold tracking-tight text-white">
                    Digital
                  </span>
                  <span className="text-xl font-bold tracking-tight text-orange-500">
                    Base
                  </span>
                  <span className="text-xl font-bold tracking-tight text-white">
                    Tech
                  </span>
                </Link>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
                  Criamos sites e experiências digitais com foco em autoridade,
                  posicionamento e crescimento real para negócios locais e
                  empresas em expansão.
                </p>

                {/* Social (wrap no mobile) */}
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <a
                    href="#"
                    className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
                    aria-label="Instagram"
                  >
                    Instagram
                  </a>
                  <a
                    href="#"
                    className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
                    aria-label="LinkedIn"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>

              {/* Links / Contato / CTA */}
              <div className="md:col-span-7">
                {/* grid interno: 1 col no mobile, 2 no tablet, 3 no desktop */}
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {/* Navegação */}
                  <div>
                    <p className="text-sm font-bold text-white">Navegação</p>
                    <ul className="mt-4 flex flex-col gap-2">
                      {footerLinks.map((l) => (
                        <li key={l.href}>
                          <Link
                            href={l.href}
                            className="inline-flex py-1 text-sm text-white/70 transition hover:text-orange-400"
                          >
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Contato */}
                  <div>
                    <p className="text-sm font-bold text-white">Contato</p>
                    <ul className="mt-4 flex flex-col gap-2">
                      <li>
                        <a
                          href="mailto:contato@digitalbasetech.com.br"
                          className="inline-flex py-1 text-sm text-white/70 transition hover:text-orange-400 break-all"
                        >
                          contato@digitalbasetech.com.br
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://wa.me/5500000000000"
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex py-1 text-sm text-white/70 transition hover:text-orange-400"
                        >
                          WhatsApp
                        </a>
                      </li>
                      <li className="py-1 text-sm text-white/60">
                        Castro • PR
                      </li>
                    </ul>
                  </div>

                  {/* CTA (sempre “respira”, no mobile vira full width) */}
                  <div className="sm:col-span-2 lg:col-span-1">
                    <p className="mt-4 text-sm text-white/70">
                      Quer um site com visual premium e performance?
                    </p>

                    <div className="mt-4 flex flex-col gap-3">
                      <Link
                        href="/contact"
                        className="inline-flex w-full items-center justify-center rounded-md border border-orange-500 bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600 hover:border-orange-600 active:scale-[0.98]"
                      >
                        Solicitar orçamento
                      </Link>

                      <Link
                        href="/plans"
                        className="inline-flex w-full items-center justify-center rounded-md border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white/90 transition hover:bg-white/10 active:scale-[0.98]"
                      >
                        Ver planos
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px w-full bg-white/10" />

            {/* BOTTOM: empilha no mobile, lado a lado no desktop */}
            <div className="flex flex-col items-center gap-3 text-center md:flex-row md:justify-between md:text-left">
              <p className="text-xs text-white/60">
                © {year} DigitalBaseTech. Todos os direitos reservados.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 md:justify-end">
                <Link
                  href="/privacy"
                  className="text-xs text-white/60 transition hover:text-white"
                >
                  Política de Privacidade
                </Link>
                <Link
                  href="/terms"
                  className="text-xs text-white/60 transition hover:text-white"
                >
                  Termos de Uso
                </Link>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-white/35">
          Feito com foco em performance, SEO e experiência.
        </p>
      </div>
    </footer>
  );
}
