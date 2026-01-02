import Link from "next/link";

export default function TermsPage() {
  const updatedAt = "02 de janeiro de 2026";

  return (
    <main className="min-h-screen bg-black text-white mt-10">
      {/* HERO */}
      <section className="relative overflow-hidden pt-24 pb-10">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
        <div className="relative mx-auto max-w-5xl px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/70 hover:text-orange-400 transition"
          >
            ← Voltar para página inicial
          </Link>

          <h1 className="mt-10 text-4xl md:text-5xl font-extrabold">
            Termos de Uso
          </h1>
          <p className="mt-3 text-white/60">Última atualização: {updatedAt}</p>
        </div>
      </section>

      {/* CONTEÚDO */}
      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 md:p-10 space-y-8 text-white/80 leading-relaxed">
          <p>
            Estes Termos de Uso regulam o acesso e a utilização do site da{" "}
            <span className="text-orange-400 font-bold">Digital Base Tech</span>
            . Ao navegar, solicitar contato, contratar serviços ou utilizar
            qualquer funcionalidade do site, você concorda com estes Termos.
          </p>

          <div>
            <h2 className="text-white text-2xl font-extrabold">
              1. Objetivo do site
            </h2>
            <p className="mt-3">
              O site tem finalidade informativa e comercial, apresentando
              serviços, planos e canais de contato. O conteúdo pode ser
              atualizado sem aviso prévio para refletir melhorias e mudanças na
              oferta.
            </p>
          </div>

          <div>
            <h2 className="text-white text-2xl font-extrabold">
              2. Contato e propostas
            </h2>
            <p className="mt-3">
              Ao preencher formulários ou entrar em contato via WhatsApp, você
              declara que as informações fornecidas são verdadeiras e autoriza
              que entremos em contato para responder sua solicitação, enviar
              proposta e alinhar detalhes técnicos e comerciais.
            </p>
          </div>

          <div>
            <h2 className="text-white text-2xl font-extrabold">
              3. Contratação de serviços
            </h2>
            <p className="mt-3">
              A contratação, prazos, valores, escopo, entregas e condições serão
              definidos por proposta e/ou contrato. O conteúdo do site não
              substitui acordos formais.
            </p>
          </div>

          <div>
            <h2 className="text-white text-2xl font-extrabold">
              4. Propriedade intelectual
            </h2>
            <p className="mt-3">
              Textos, identidade visual, layout, marcas, imagens e demais
              elementos do site são protegidos por direitos autorais e/ou
              propriedade intelectual. É proibida a reprodução sem autorização.
            </p>
          </div>

          <div>
            <h2 className="text-white text-2xl font-extrabold">
              5. Conteúdos de terceiros
            </h2>
            <p className="mt-3">
              O site pode conter links para plataformas externas (ex.: WhatsApp,
              mapas, hospedagens, analytics). Não nos responsabilizamos por
              políticas ou práticas de terceiros.
            </p>
          </div>

          <div>
            <h2 className="text-white text-2xl font-extrabold">
              6. Limitação de responsabilidade
            </h2>
            <p className="mt-3">
              Empregamos boas práticas para manter o site estável e seguro, mas
              não garantimos funcionamento ininterrupto. Não nos
              responsabilizamos por indisponibilidades, falhas de rede, ou danos
              decorrentes do uso indevido do site por terceiros.
            </p>
          </div>

          <div>
            <h2 className="text-white text-2xl font-extrabold">
              7. Alterações destes Termos
            </h2>
            <p className="mt-3">
              Podemos atualizar estes Termos a qualquer momento. A data de
              “Última atualização” indica a versão vigente.
            </p>
          </div>

          <div>
            <h2 className="text-white text-2xl font-extrabold">8. Contato</h2>
            <p className="mt-3">
              Para dúvidas sobre estes Termos, fale conosco pela página de{" "}
              <Link
                href="/contact"
                className="text-orange-400 hover:text-orange-300 font-bold"
              >
                Contato
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
