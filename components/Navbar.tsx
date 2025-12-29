"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { orbitron } from "@/app/layout";

const navLinks = [
  { label: "Sobre Nós", href: "/about" },
  { label: "Serviços", href: "/services" },
  { label: "Planos", href: "/plans" },
  { label: "Contato", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappHref =
    "https://wa.me/5500000000000?text=Ol%C3%A1!%20Quero%20um%20site%20para%20meu%20neg%C3%B3cio.";

  const isActiveLink = useMemo(
    () => (href: string) =>
      pathname === href || pathname?.startsWith(href + "/"),
    [pathname]
  );

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setVisible(false);
      } else {
        setVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Fecha menu mobile ao trocar de rota
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Bloqueia scroll do body quando menu mobile estiver aberto
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  // Fecha no ESC
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={[
        "fixed top-4 left-0 z-50 w-full transition-all duration-300",
        visible ? "translate-y-0 opacity-100" : "-translate-y-24 opacity-0",
      ].join(" ")}
      style={{ fontFamily: orbitron.style.fontFamily }}
    >
      {/* Barra de vidro full-width */}
      <div className="mx-4 md:mx-6">
        <div
          className="flex h-[72px] w-full items-center justify-between rounded-xl
border border-white/15
bg-white/3
bg-gradient-to-b from-white/8 to-white/0
px-4 md:px-6
backdrop-blur-xl
shadow-[0_8px_32px_rgba(0,0,0,0.20)]"
        >
          {/* Logo */}
          {/* Logo com efeito elétrico */}
          <Link
            href="/"
            className="group relative flex select-none items-center gap-1 electric-logo"
            aria-label="DigitalBase"
          >
            <span className="logo-word text-white">Digital</span>
            <span className="logo-word text-orange-500">Base</span>

            {/* raio */}
            <svg
              className="electric-bolt"
              viewBox="0 0 200 60"
              preserveAspectRatio="none"
              aria-hidden
            >
              <path d="M0,30 L25,18 L50,35 L75,12 L100,30 L125,15 L150,38 L175,22 L200,30" />
            </svg>
          </Link>

          {/* Links desktop */}
          <nav className="hidden items-center gap-20 md:flex">
            {navLinks.map((link) => {
              const isActive = isActiveLink(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={[
                    "relative text-[15px] font-semibold tracking-[-0.01em] transition",
                    isActive
                      ? "text-orange-500"
                      : "text-white/80 hover:text-orange-500",
                  ].join(" ")}
                >
                  {link.label}
                  <span
                    className={[
                      "absolute -bottom-2 left-0 h-[2px] w-full rounded-full transition",
                      isActive ? "bg-orange-500" : "bg-transparent",
                    ].join(" ")}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Ações (desktop) */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-md border border-orange-500 bg-orange-500 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600 hover:border-orange-600 active:scale-[0.98]"
            >
              WhatsApp
            </a>
          </div>

          {/* Botão hamburguer (mobile) */}
          <button
            type="button"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/5 text-white transition hover:bg-white/10 active:scale-[0.98]"
          >
            {/* Ícone */}
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="opacity-90"
            >
              {mobileOpen ? (
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7H20M4 12H20M4 17H20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Overlay + Drawer mobile */}
      <div
        className={[
          "md:hidden fixed inset-0 z-40 transition",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none",
        ].join(" ")}
        aria-hidden={!mobileOpen}
      >
        {/* Overlay */}
        <div
          className={[
            "absolute inset-0 bg-black/60 transition-opacity",
            mobileOpen ? "opacity-100" : "opacity-0",
          ].join(" ")}
          onClick={() => setMobileOpen(false)}
        />

        {/* Painel */}
        <div
          className={[
            "absolute left-0 right-0 top-[88px] mx-4 rounded-xl border border-white/10 bg-black/70 backdrop-blur-md shadow-xl",
            "transition-all duration-300",
            mobileOpen
              ? "translate-y-0 opacity-100"
              : "-translate-y-3 opacity-0",
          ].join(" ")}
        >
          <nav className="flex flex-col gap-2 p-4">
            {navLinks.map((link) => {
              const isActive = isActiveLink(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={[
                    "rounded-lg px-3 py-3 text-[15px] font-semibold transition",
                    isActive
                      ? "bg-orange-500/10 text-orange-400 border border-orange-500/30"
                      : "text-white/85 hover:bg-white/5 hover:text-orange-400 border border-transparent",
                  ].join(" ")}
                >
                  {link.label}
                </Link>
              );
            })}

            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-center rounded-md border border-orange-500 bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600 hover:border-orange-600 active:scale-[0.98]"
            >
              WhatsApp
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
