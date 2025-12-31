import Image from "next/image";
import Link from "next/link";

type Service = {
  title: string;
  slug: string;
  desc: string;
  img: string;
};

const services: Service[] = [
  {
    title: "Sites profissionais",
    slug: "sites-profissionais",
    desc: "Presença digital com performance, SEO e credibilidade.",
    img: "/images/web.jpg",
  },
  {
    title: "Sistemas e plataformas",
    slug: "sistemas-e-plataformas",
    desc: "Painéis, dashboards e fluxos completos para sua operação.",
    img: "/images/sistema.jpg",
  },
  {
    title: "Softwares sob medida",
    slug: "softwares-sob-medida",
    desc: "Automação e funcionalidades específicas para seu negócio.",
    img: "/images/software.jpg",
  },
  {
    title: "Soluções SaaS",
    slug: "solucoes-saas",
    desc: "Produtos escaláveis prontos para crescer com o mercado.",
    img: "/images/saas.jpg",
  },
  {
    title: "Produtos digitais estratégicos",
    slug: "produtos-digitais-estrategicos",
    desc: "De ideia a produto: estratégia, UX e execução completa.",
    img: "/images/product-digital.jpg",
  },
];

export default function AboutSection() {
  const loop = [...services, ...services]; // carrossel infinito

  return (
    <section
      id="about"
      className="about-section relative w-full bg-white py-24 px-6 text-black"
    >
      <div className="mx-auto max-w-6xl">
        {/* Texto institucional */}
        <div className="max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-black">
            Sobre a <span className="text-orange-500">Digital Base Tech</span>
          </h2>

          <p className="mt-6 text-black/70 text-lg leading-relaxed">
            A Digital Base Tech nasceu para resolver um problema claro: muitas
            empresas existem, mas poucas são realmente vistas, lembradas e
            estruturadas para crescer no ambiente digital.
          </p>

          <p className="mt-4 text-black/70 text-lg leading-relaxed">
            Desde o início, nossa missão sempre foi maior do que criar sites.
            Desenvolvemos soluções digitais completas, unindo tecnologia,
            estratégia e design, para transformar negócios em empresas
            posicionadas, escaláveis e preparadas para o futuro.
          </p>

          <p className="mt-4 text-black/70 text-lg leading-relaxed">
            Acreditamos que presença digital não é estética. É estrutura,
            autoridade e crescimento real.
          </p>
        </div>

        {/* ✅ Carrossel automático */}
        <div className="relative mt-16 overflow-hidden">
          {/* Fade nas laterais */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10" />

          <div className="db-marquee">
            <div className="db-marquee-track">
              {loop.map((item, idx) => (
                <Link
                  key={`${item.slug}-${idx}`}
                  href={`/services/${item.slug}`}
                  className="db-marquee-item block"
                  aria-label={`Ver detalhes de ${item.title}`}
                >
                  <div className="db-flip">
                    <div className="db-flip__inner">
                      {/* FRENTE */}
                      <div className="db-flip__face db-flip__front">
                        <div className="db-flip__media">
                          <Image
                            src={item.img}
                            alt={item.title}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="db-flip__img"
                            priority={false}
                          />
                          <div className="db-flip__overlay" />
                        </div>

                        <div className="db-flip__body">
                          <h3 className="db-flip__title">{item.title}</h3>
                        </div>
                      </div>

                      {/* VERSO */}
                      <div className="db-flip__face db-flip__back">
                        <h3 className="db-flip__title db-flip__title--back">
                          {item.title}
                        </h3>
                        <p className="db-flip__desc">{item.desc}</p>
                        <span className="db-flip__cta">Ver detalhes →</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
