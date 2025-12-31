import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Service = {
  title: string;
  slug: string;
  desc: string;
  img: string;
  details: string[];
};

const services: Service[] = [
  {
    title: "Sites profissionais",
    slug: "sites-profissionais",
    desc: "Presença digital com performance, SEO e credibilidade.",
    img: "/images/web.jpg",
    details: [
      "Layout profissional e responsivo",
      "SEO técnico básico + estrutura para Google",
      "Performance e boas práticas",
      "Integração com WhatsApp e formulário",
    ],
  },
  {
    title: "Sistemas e plataformas",
    slug: "sistemas-e-plataformas",
    desc: "Painéis, dashboards e fluxos completos para sua operação.",
    img: "/images/sistema.jpg",
    details: [
      "Dashboards e painéis administrativos",
      "Fluxos e permissões de usuário",
      "Integração com APIs",
      "Base escalável para crescer",
    ],
  },
  {
    title: "Softwares sob medida",
    slug: "softwares-sob-medida",
    desc: "Automação e funcionalidades específicas para seu negócio.",
    img: "/images/software.jpg",
    details: [
      "Automação de processos",
      "Funcionalidades específicas do seu cenário",
      "Manutenção e evolução",
      "Documentação e suporte",
    ],
  },
  {
    title: "Soluções SaaS",
    slug: "solucoes-saas",
    desc: "Produtos escaláveis prontos para crescer com o mercado.",
    img: "/images/saas.jpg",
    details: [
      "MVP com visão de produto",
      "Arquitetura multiusuário",
      "Roadmap de evolução",
      "Base pronta para cobrança depois",
    ],
  },
  {
    title: "Produtos digitais estratégicos",
    slug: "produtos-digitais-estrategicos",
    desc: "De ideia a produto: estratégia, UX e execução completa.",
    img: "/images/product-digital.jpg",
    details: [
      "Validação (MVP inteligente)",
      "UX para conversão",
      "Estratégia + execução",
      "Entrega pensando em crescimento",
    ],
  },
];

export default async function ServiceDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params; // ✅ Next 16
  const service = services.find((s) => s.slug === slug);

  if (!service) return notFound();

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-6xl px-6 pt-20 pb-16 mt-20">
        <div className="mb-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-white/70 hover:text-orange-400 transition"
          >
            ← Voltar para serviços
          </Link>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold">
              {service.title}
            </h1>
            <p className="mt-4 text-white/70 text-lg leading-relaxed">
              {service.desc}
            </p>

            <h2 className="mt-10 text-2xl font-bold">O que inclui</h2>
            <ul className="mt-4 space-y-2 text-white/80">
              {service.details.map((d) => (
                <li key={d} className="flex gap-2">
                  <span className="text-orange-500">✓</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>

            <a
              href="https://wa.me/5500000000000?text=Ol%C3%A1!%20Quero%20detalhes%20sobre%20um%20servi%C3%A7o."
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex rounded-xl bg-orange-500 px-6 py-3 font-extrabold text-black hover:bg-orange-400 transition"
            >
              Pedir orçamento no WhatsApp
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <div className="relative h-[420px] w-full">
              <Image
                src={service.img}
                alt={service.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
