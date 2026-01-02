"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const WHATSAPP = "5500000000000"; // <-- troque pelo seu (55DDDNUMERO)
const CITY = "Castro - PR";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState("site");
  const [message, setMessage] = useState("");

  const waText = useMemo(() => {
    const lines = [
      "Olá! Quero falar com a Digital Base Tech.",
      name ? `Nome: ${name}` : "",
      company ? `Empresa: ${company}` : "",
      phone ? `Telefone: ${phone}` : "",
      goal ? `Objetivo: ${labelGoal(goal)}` : "",
      message ? `Mensagem: ${message}` : "",
    ].filter(Boolean);

    return encodeURIComponent(lines.join("\n"));
  }, [name, company, phone, goal, message]);

  const waLink = `https://wa.me/${WHATSAPP}?text=${waText}`;

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Sem backend: envia para WhatsApp
    window.open(waLink, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="min-h-screen bg-black text-white mt-10">
      {/* HERO */}
      <section className="relative overflow-hidden pt-24 pb-14">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(249,115,22,0.20),transparent_55%),radial-gradient(circle_at_80%_60%,rgba(255,255,255,0.08),transparent_60%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />

        <div className="relative mx-auto max-w-6xl px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/70 hover:text-orange-400 transition"
          >
            ← Voltar para página inicial
          </Link>

          <div className="mt-10 max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Vamos tirar seu projeto do papel com{" "}
              <span className="text-orange-500">estrutura profissional</span>
            </h1>
            <p className="mt-6 text-white/70 text-lg leading-relaxed">
              Me conta o que você precisa e eu te respondo com o caminho mais
              rápido e seguro, sem enrolação.
            </p>
          </div>
        </div>
      </section>

      {/* CONTEÚDO */}
      <section className="mx-auto max-w-6xl px-6 pb-28">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* CARD: Form */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-extrabold">
              Enviar mensagem <span className="text-orange-500">agora</span>
            </h2>
            <p className="mt-2 text-white/70">
              Preencha rápido e eu já recebo isso pronto no WhatsApp.
            </p>

            <form onSubmit={onSubmit} className="mt-8 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Seu nome">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-orange-500"
                    placeholder="Ex: João Silva"
                  />
                </Field>

                <Field label="Empresa (opcional)">
                  <input
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-orange-500"
                    placeholder="Ex: Mercado do João"
                  />
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Telefone (opcional)">
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-orange-500"
                    placeholder="(DD) 9xxxx-xxxx"
                  />
                </Field>

                <Field label="O que você precisa?">
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-orange-500"
                  >
                    <option value="site">Site</option>
                    <option value="landing">Landing page</option>
                    <option value="sistema">Sistema / Plataforma</option>
                    <option value="loja">Loja / vendas online</option>
                    <option value="manutencao">Manutenção / correção</option>
                    <option value="outro">Outro</option>
                  </select>
                </Field>
              </div>

              <Field label="Mensagem">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="min-h-[140px] w-full resize-none rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-orange-500"
                  placeholder="Ex: Tenho um site antigo e quero modernizar + captar clientes pelo WhatsApp..."
                />
              </Field>

              <button
                type="submit"
                className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-orange-500 px-6 py-3 font-extrabold text-black hover:bg-orange-400 transition"
              >
                Enviar no WhatsApp
              </button>

              <p className="text-xs text-white/55">
                Ao clicar, você será direcionada para o WhatsApp com a mensagem
                preenchida.
              </p>
            </form>
          </div>

          {/* CARD: Info / CTA */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
              <h2 className="text-2xl font-extrabold">
                Contato <span className="text-orange-500">direto</span>
              </h2>

              <div className="mt-6 space-y-4 text-white/75">
                <InfoRow title="WhatsApp">
                  <a
                    href={`https://wa.me/${WHATSAPP}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-orange-400 hover:text-orange-300"
                  >
                    Clique para conversar
                  </a>
                </InfoRow>

                <InfoRow title="Atendimento">Seg–Sex • 09:00–18:00</InfoRow>

                <InfoRow title="Local">{CITY}</InfoRow>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/plans"
                  className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-extrabold text-white/85 hover:border-white/30 hover:text-white transition"
                >
                  Ver planos
                </Link>

                <Link
                  href="/services"
                  className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-extrabold text-white/85 hover:border-white/30 hover:text-white transition"
                >
                  Ver serviços
                </Link>
              </div>
            </div>

            {/* Card: promessa/segurança */}
            <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-white/5 via-white/5 to-orange-500/10 p-8">
              <h3 className="text-xl font-extrabold">
                Resposta rápida e objetiva
              </h3>
              <p className="mt-2 text-white/70 leading-relaxed">
                Eu vou te dizer o melhor caminho pro seu momento: site simples,
                plano com manutenção, ou uma solução mais avançada, sem empurrar
                nada que você não precise.
              </p>

              <a
                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
                  "Olá! Quero um diagnóstico rápido do meu cenário."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center justify-center rounded-xl bg-orange-500 px-6 py-3 font-extrabold text-black hover:bg-orange-400 transition"
              >
                Pedir diagnóstico
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-white/80">
        {label}
      </span>
      {children}
    </label>
  );
}

function InfoRow({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-3">
      <span className="text-white/60 font-bold">{title}</span>
      <span className="text-right">{children}</span>
    </div>
  );
}

function labelGoal(v: string) {
  switch (v) {
    case "site":
      return "Site";
    case "landing":
      return "Landing page";
    case "sistema":
      return "Sistema / Plataforma";
    case "loja":
      return "Loja / vendas online";
    case "manutencao":
      return "Manutenção / correção";
    default:
      return "Outro";
  }
}
