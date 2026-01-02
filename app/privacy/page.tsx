import Link from "next/link";

export default function PrivacyPage() {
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
            Política de Privacidade
          </h1>
          <p className="mt-3 text-white/60">Última atualização: {updatedAt}</p>
        </div>
      </section>

      {/* CONTEÚDO */}
      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 md:p-10 space-y-8 text-white/80 leading-relaxed">
          <p>
            Esta Política explica como a{" "}
            <span className="text-orange-400 font-bold">Digital Base Tech</span>{" "}
            coleta, usa e protege informações fornecidas por você ao acessar
            este site e entrar em contato conosco.
          </p>

          <div>
            <h2 className="text-white text-2xl font-extrabold">
              1. Quais dados coletamos
            </h2>
            <p className="mt-3">
              Podemos coletar dados fornecidos diretamente por você, como nome,
              telefone, empresa e mensagem (por formulários e/ou WhatsApp).
            </p>
            <p className="mt-3">
              Também podemos coletar dados técnicos básicos (ex.: navegador,
              dispositivo, páginas acessadas) para melhorar a experiência e
              segurança do site.
            </p>
          </div>

          <div>
            <h2 className="text-white text-2xl font-extrabold">
              2. Para que usamos os dados
            </h2>
            <ul className="mt-3 space-y-2">
              <li>• Responder solicitações e dúvidas.</li>
              <li>• Enviar propostas e alinhar escopo/contratação.</li>
              <li>• Melhorar conteúdos, performance e navegação do site.</li>
              <li>• Prevenir fraudes e abusos.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-white text-2xl font-extrabold">
              3. Compartilhamento de dados
            </h2>
            <p className="mt-3">
              Não vendemos seus dados. Podemos compartilhar informações apenas
              quando necessário para atendimento (ex.: ferramentas de
              comunicação) ou para cumprir obrigações legais.
            </p>
          </div>

          <div>
            <h2 className="text-white text-2xl font-extrabold">
              4. Cookies e analytics
            </h2>
            <p className="mt-3">
              Podemos utilizar cookies e ferramentas de análise (ex.: Google
              Analytics) para entender navegação e melhorar o site. Você pode
              gerenciar cookies no seu navegador.
            </p>
          </div>

          <div>
            <h2 className="text-white text-2xl font-extrabold">5. Segurança</h2>
            <p className="mt-3">
              Adotamos medidas para proteger informações, mas nenhum sistema é
              100% inviolável. Recomendamos que você não compartilhe informações
              sensíveis por canais públicos.
            </p>
          </div>

          <div>
            <h2 className="text-white text-2xl font-extrabold">
              6. Seus direitos
            </h2>
            <p className="mt-3">
              Você pode solicitar atualização, correção ou exclusão dos seus
              dados de contato, quando aplicável. Para isso, fale conosco pela
              página de{" "}
              <Link
                href="/contact"
                className="text-orange-400 hover:text-orange-300 font-bold"
              >
                Contato
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="text-white text-2xl font-extrabold">
              7. Alterações desta Política
            </h2>
            <p className="mt-3">
              Podemos atualizar esta Política. A data de “Última atualização”
              indica a versão vigente.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
