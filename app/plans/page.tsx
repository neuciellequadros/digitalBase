import Link from "next/link";

type Plan = {
  name: string;
  badge?: string;
  setupPrice: string;
  monthlyPrice: string;
  desc: string;
  highlight?: boolean;
  features: string[];
  waText: string;
};

const plans: Plan[] = [
  {
    name: "Essencial",
    setupPrice: "R$ 1.500",
    monthlyPrice: "R$ 149/mês",
    desc: "Ideal para quem quer presença profissional com manutenção mensal.",
    features: [
      "Site profissional (até 4 páginas)",
      "Design personalizado",
      "Estrutura de contato (WhatsApp + formulário)",
      "Hospedagem",
      "1 atualização mensal",
    ],
    waText:
      "Olá! Quero fechar o plano Essencial (R$ 1.500 + R$ 149/mês). Pode me enviar os próximos passos?",
  },
  {
    name: "Profissional",
    badge: "Mais escolhido",
    setupPrice: "R$ 2.500",
    monthlyPrice: "R$ 249/mês",
    desc: "Para quem quer site estratégico com foco em conversão e dados.",
    highlight: true,
    features: [
      "Site estratégico (até 6 páginas)",
      "Copy para conversão",
      "SEO básico",
      "Integração com Analytics",
      "2 atualizações mensais",
      "Suporte prioritário",
    ],
    waText:
      "Olá! Quero o plano Profissional (R$ 2.500 + R$ 249/mês). Me envia a proposta e o checklist do que precisa?",
  },
  {
    name: "Avançado",
    setupPrice: "R$ 4.000",
    monthlyPrice: "R$ 399/mês",
    desc: "Alto impacto, conversão e acompanhamento mensal de verdade.",
    features: [
      "Site completo de alto impacto",
      "Foco em conversão",
      "Estrutura de vendas online",
      "Integrações e otimização",
      "4 atualizações mensais",
      "Acompanhamento mensal",
    ],
    waText:
      "Olá! Quero o plano Avançado (R$ 4.000 + R$ 399/mês). Podemos agendar uma conversa para alinhar o escopo?",
  },
];

const compareRows = [
  { label: "Páginas", e: "até 4", p: "até 6", a: "alto impacto" },
  { label: "Design personalizado", e: true, p: true, a: true },
  { label: "WhatsApp + formulário", e: true, p: true, a: true },
  { label: "Hospedagem", e: true, p: true, a: true },
  { label: "Copy para conversão", e: false, p: true, a: true },
  { label: "SEO básico", e: false, p: true, a: true },
  { label: "Analytics", e: false, p: true, a: true },
  { label: "Atualizações mensais", e: "1", p: "2", a: "4" },
  { label: "Suporte prioritário", e: false, p: true, a: true },
  { label: "Acompanhamento mensal", e: false, p: false, a: true },
];

function Check({ on }: { on: boolean }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full px-3 py-1 text-sm font-extrabold ${
        on ? "bg-orange-500 text-black" : "bg-white/10 text-white/50"
      }`}
    >
      {on ? "✓" : "—"}
    </span>
  );
}

export default function PlansPage() {
  return (
    <main className="min-h-screen bg-black text-white mt-15">
      {/* HERO */}
      <section className="relative overflow-hidden pt-24 pb-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(249,115,22,0.22),transparent_55%),radial-gradient(circle_at_80%_60%,rgba(255,255,255,0.08),transparent_60%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />

        <div className="relative mx-auto max-w-6xl px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/70 hover:text-orange-400 transition"
          >
            ← Voltar para página inicial
          </Link>

          <div className="mt-10 max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
              Planos feitos para{" "}
              <span className="text-orange-500">crescer com o seu negócio</span>
            </h1>

            <p className="mt-6 text-white/70 text-lg leading-relaxed">
              Implantação + mensalidade de manutenção com atualizações. Você tem
              site profissional, suporte e evolução contínua — sem ficar
              “largado no ar”.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://wa.me/5542984330792?text=Ol%C3%A1!%20Quero%20entender%20qual%20plano%20%C3%A9%20o%20ideal%20para%20meu%20neg%C3%B3cio."
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-orange-500 px-6 py-3 font-extrabold text-black hover:bg-orange-400 transition"
              >
                Quero ajuda pra escolher
              </a>

              <Link
                href="/services"
                className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-extrabold text-white/85 hover:border-white/30 hover:text-white transition"
              >
                Ver serviços
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CARDS */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <h2 className="text-3xl md:text-4xl font-extrabold">
          Escolha seu <span className="text-orange-500">plano</span>
        </h2>
        <p className="mt-3 text-white/70 max-w-2xl">
          Valores claros: implantação + mensalidade com atualizações e suporte.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative overflow-hidden rounded-2xl border p-8 ${
                p.highlight
                  ? "border-orange-500 bg-orange-500/10"
                  : "border-white/10 bg-white/5"
              }`}
            >
              {p.badge && (
                <span className="absolute right-6 top-6 rounded-full bg-orange-500 px-3 py-1 text-xs font-extrabold text-black">
                  {p.badge}
                </span>
              )}

              <h3 className="text-2xl font-extrabold">{p.name}</h3>
              <p className="mt-2 text-white/70">{p.desc}</p>

              <div className="mt-6">
                <p
                  className={`text-3xl font-extrabold ${
                    p.highlight ? "text-orange-400" : "text-white"
                  }`}
                >
                  {p.setupPrice}
                </p>
                <p className="mt-1 text-white/70 font-semibold">
                  + {p.monthlyPrice}
                </p>
              </div>

              <ul className="mt-6 space-y-2 text-white/80">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-orange-500">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/5542984330792?text=${encodeURIComponent(
                  p.waText
                )}`}
                target="_blank"
                rel="noreferrer"
                className={`mt-8 inline-flex w-full items-center justify-center rounded-xl px-6 py-3 font-extrabold transition ${
                  p.highlight
                    ? "bg-orange-500 text-black hover:bg-orange-400"
                    : "border border-white/15 bg-white/5 text-white/85 hover:border-white/30 hover:text-white"
                }`}
              >
                Chamar no WhatsApp
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* COMPARATIVO */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden">
          <div className="p-8">
            <h2 className="text-3xl md:text-4xl font-extrabold">
              Comparativo de <span className="text-orange-500">recursos</span>
            </h2>
            <p className="mt-3 text-white/70 max-w-2xl">
              Aqui fica fácil decidir com clareza.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-t border-white/10">
              <thead className="bg-black/30">
                <tr className="text-left">
                  <th className="p-5 text-white/70 font-bold">Recursos</th>
                  <th className="p-5 font-extrabold">Essencial</th>
                  <th className="p-5 font-extrabold text-orange-400">
                    Profissional
                  </th>
                  <th className="p-5 font-extrabold">Avançado</th>
                </tr>
              </thead>

              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.label} className="border-t border-white/10">
                    <td className="p-5 text-white/80">{r.label}</td>

                    <td className="p-5">
                      {typeof r.e === "boolean" ? (
                        <Check on={r.e} />
                      ) : (
                        <span className="text-white/80 font-bold">{r.e}</span>
                      )}
                    </td>

                    <td className="p-5">
                      {typeof r.p === "boolean" ? (
                        <Check on={r.p} />
                      ) : (
                        <span className="text-white/80 font-bold">{r.p}</span>
                      )}
                    </td>

                    <td className="p-5">
                      {typeof r.a === "boolean" ? (
                        <Check on={r.a} />
                      ) : (
                        <span className="text-white/80 font-bold">{r.a}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-8">
            <p className="text-white/70">
              Se você quer resultado e não só “estar na internet”, o{" "}
              <span className="text-orange-400 font-extrabold">
                Profissional
              </span>{" "}
              é o melhor custo-benefício na maioria dos casos.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ — Perguntas frequentes */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="text-3xl md:text-4xl font-extrabold">
          Perguntas <span className="text-orange-500">frequentes</span>
        </h2>

        <div className="mt-10 space-y-4">
          {[
            {
              q: "Posso fazer apenas o site, sem mensalidade?",
              a: "Sim. Temos sites de página única a partir de R$ 600. Nesse formato não há mensalidade, mas também não inclui manutenção, atualizações ou acompanhamento contínuo.",
            },
            {
              q: "Vocês fazem sites mais simples?",
              a: "Sim. Criamos desde sites de uma página até projetos completos. A escolha depende do seu objetivo: presença básica ou crescimento estruturado.",
            },
            {
              q: "Por que existe mensalidade nos planos?",
              a: "A mensalidade cobre hospedagem, suporte, atualizações, ajustes técnicos e acompanhamento do desempenho do site. Sem isso, seu site fica parado e desatualizado.",
            },
            {
              q: "Posso começar com um plano e mudar depois?",
              a: "Pode sim. Muitos clientes começam no Essencial e migram para o Profissional conforme o negócio cresce.",
            },
            {
              q: "O que acontece se eu cancelar a mensalidade?",
              a: "O site continua sendo seu, mas serviços de hospedagem, suporte e atualizações deixam de ser oferecidos.",
            },
            {
              q: "Quanto tempo leva para o site ficar pronto?",
              a: "Depende do escopo. Sites simples podem levar poucos dias. Projetos maiores variam conforme conteúdo e complexidade.",
            },
            {
              q: "Por que tenho que pagar esse valor de R$ 1.500, R$ 2.500 e R$ 4.000 e as mensalidades?",
              a: "O investimento inicial cobre todo o processo de criação do site: planejamento, design profissional, desenvolvimento, otimização para o Google e publicação.  A mensalidade garante que o seu site continue funcionando perfeitamente, com atualizações, suporte técnico, melhorias constantes, segurança e acompanhamento para que ele realmente gere resultados para o seu negócio.",
            },
          ].map((item, i) => (
            <details
              key={i}
              className="group rounded-xl border border-white/10 bg-white/5 p-6 transition"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between font-extrabold">
                <span>{item.q}</span>
                <span className="text-orange-400 transition group-open:rotate-180">
                  ▼
                </span>
              </summary>

              <p className="mt-4 text-white/70 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="mx-auto max-w-6xl px-6 pb-28">
        <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-white/5 via-white/5 to-orange-500/10 p-10">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            Quer que eu te diga o melhor plano pro seu caso?
          </h2>
          <p className="mt-3 text-white/70 max-w-2xl">
            Me chama no WhatsApp e eu te faço um diagnóstico rápido do seu
            cenário e já te passo a recomendação.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="https://wa.me/5500000000000?text=Ol%C3%A1!%20Quero%20um%20diagn%C3%B3stico%20para%20escolher%20um%20plano."
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-orange-500 px-6 py-3 font-extrabold text-black hover:bg-orange-400 transition"
            >
              Fazer diagnóstico
            </a>

            <Link
              href="/services"
              className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-extrabold text-white/85 hover:border-white/30 hover:text-white transition"
            >
              Ver serviços
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
