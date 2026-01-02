"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { orbitron } from "@/app/layout";

const navLinks = [
  { label: "Sobre Nós", href: "/#about" },
  { label: "Serviços", href: "/services" },
  { label: "Planos", href: "/plans" },
  { label: "Contato", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [onLightSection, setOnLightSection] = useState(false);

  const whatsappHref =
    "https://wa.me/5542984330792?text=Ol%C3%A1!%20Quero%20um%20site%20para%20meu%20neg%C3%B3cio.";

  const isActiveLink = useMemo(
    () => (href: string) =>
      pathname === href || pathname?.startsWith(href + "/"),
    [pathname]
  );

  // scroll hide/show
  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;

      if (current > lastScrollY && current > 80) setVisible(false);
      else setVisible(true);

      setLastScrollY(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // detecta a seção clara
  useEffect(() => {
    const target = document.querySelector(".about-section");
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => setOnLightSection(entry.isIntersecting),
      { threshold: 0.3 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  // fecha menu ao mudar rota
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // trava scroll quando menu mobile aberto
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  // fecha com ESC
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
      <div className="mx-4 md:mx-6">
        <div className="relative flex h-[72px] w-full items-center justify-between rounded-xl border border-white/15 bg-white/3 bg-gradient-to-b from-white/8 to-white/0 px-4 md:px-6 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.20)]">
          {/* LOGO */}
          <Link href="/" className="flex select-none items-center gap-1">
            <span
              className={[
                "led-text transition-all duration-300",
                onLightSection
                  ? "text-black drop-shadow-[0_0_6px_rgba(0,0,0,0.4)]"
                  : "led-white",
              ].join(" ")}
            >
              Digital
            </span>

            <span
              className={[
                "led-text transition-all duration-300",
                onLightSection
                  ? "text-orange-500 drop-shadow-[0_0_8px_rgba(255,140,0,0.5)]"
                  : "led-orange",
              ].join(" ")}
            >
              Base
            </span>

            <span
              className={[
                "led-text transition-all duration-300",
                onLightSection
                  ? "text-black drop-shadow-[0_0_6px_rgba(0,0,0,0.4)]"
                  : "led-white",
              ].join(" ")}
            >
              Tech
            </span>
          </Link>

          {/* DESKTOP */}
          <nav className="hidden items-center gap-20 md:flex">
            {navLinks.map((link) => {
              const isActive = isActiveLink(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={[
                    "relative text-[15px] font-semibold transition",
                    isActive
                      ? "text-orange-500"
                      : onLightSection
                      ? "text-black/70 hover:text-orange-500"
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

          {/* BOTÃO (desktop) */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-md bg-orange-500 px-5 py-2 text-sm font-semibold text-white shadow transition hover:bg-orange-600"
            >
              WhatsApp
            </a>
          </div>

          {/* MOBILE - botão hamburger */}
          <button
            type="button"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className={[
              "md:hidden flex h-10 w-10 items-center justify-center rounded-md border border-white/10 transition",
              onLightSection ? "text-black" : "text-white",
            ].join(" ")}
          >
            {mobileOpen ? "✕" : "☰"}
          </button>

          {/* MOBILE MENU (drawer) */}
          {mobileOpen && (
            <>
              {/* overlay */}
              <div
                className="fixed inset-0 z-40 bg-black/50 md:hidden"
                onClick={() => setMobileOpen(false)}
              />

              {/* painel */}
              <div className="fixed right-4 top-[88px] z-50 w-[calc(100%-2rem)] max-w-sm rounded-xl border border-white/15 bg-black/70 backdrop-blur-xl p-4 shadow-[0_18px_60px_rgba(0,0,0,0.45)] md:hidden">
                <nav className="flex flex-col gap-3">
                  {navLinks.map((link) => {
                    const isActive = isActiveLink(link.href);

                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={[
                          "rounded-lg px-3 py-3 text-base font-semibold transition",
                          isActive
                            ? "bg-white/10 text-orange-500"
                            : "text-white/90 hover:bg-white/10",
                        ].join(" ")}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 block w-full rounded-lg bg-orange-500 px-4 py-3 text-center text-sm font-semibold text-white shadow transition hover:bg-orange-600"
                >
                  WhatsApp
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
