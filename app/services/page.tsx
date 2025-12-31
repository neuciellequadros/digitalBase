import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Sites profissionais",
    slug: "sites-profissionais",
    img: "/images/web.jpg",
  },
  {
    title: "Sistemas e plataformas",
    slug: "sistemas-e-plataformas",
    img: "/images/sistema.jpg",
  },
  {
    title: "Softwares sob medida",
    slug: "softwares-sob-medida",
    img: "/images/software.jpg",
  },
  { title: "Soluções SaaS", slug: "solucoes-saas", img: "/images/saas.jpg" },
  {
    title: "Produtos digitais estratégicos",
    slug: "produtos-digitais-estrategicos",
    img: "/images/product-digital.jpg",
  },
];

export default function ServicesPage() {
  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Background espelhado */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/web.jpg"
          alt="Digital Base background"
          fill
          priority
          className="object-cover opacity-30 scale-x-[-1]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-black" />
      </div>

      {/* Conteúdo */}
      <section className="relative z-10 flex min-h-screen items-center">
        <div className="mx-auto max-w-6xl px-6 py-32">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
            Soluções digitais que fazem seu negócio{" "}
            <span className="text-orange-500">crescer de verdade</span>
          </h1>

          <p className="mt-6 max-w-2xl text-white/70 text-lg leading-relaxed">
            Não entregamos apenas projetos. Construímos estrutura, presença,
            autoridade e crescimento real no digital.
          </p>

          {/* Cards */}
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur transition hover:border-orange-500"
              >
                <div className="relative h-48 w-full overflow-hidden rounded-2xl">
                  <Image
                    src={s.img}
                    alt={s.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold">{s.title}</h3>
                  <span className="mt-3 inline-block text-orange-400 font-semibold">
                    Ver detalhes →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-20 flex flex-wrap items-center gap-6">
            <Link
              href="/#about"
              className="rounded-xl border border-white/20 px-6 py-3 text-white/80 hover:border-white hover:text-white transition"
            >
              ← Voltar para Home
            </Link>

            <a
              href="https://wa.me/5500000000000?text=Quero%20um%20diagn%C3%B3stico%20digital"
              target="_blank"
              className="rounded-xl bg-orange-500 px-8 py-3 font-extrabold text-black hover:bg-orange-400 transition"
            >
              Solicitar diagnóstico
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
