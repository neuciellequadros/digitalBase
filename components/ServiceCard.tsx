"use client";

import Image from "next/image";

interface Props {
  title: string;
  desc: string;
  img: string;
}

export default function ServiceCard({ title, desc, img }: Props) {
  return (
    <div className="db-card group">
      <div className="db-card__inner">
        {/* Frente */}
        <div className="db-card__face db-card__front">
          <div className="relative h-60 w-full">
            <Image
              src={img}
              alt={title}
              fill
              className="object-cover transition group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          </div>

          <div className="p-6">
            <h3 className="text-lg font-semibold text-black">{title}</h3>
          </div>
        </div>

        {/* Verso */}
        <div className="db-card__face db-card__back">
          <h3 className="text-xl font-bold">{title}</h3>
          <p className="mt-3 text-sm text-white/80 leading-relaxed">{desc}</p>
          <span className="mt-4 inline-block text-orange-400 font-semibold">
            Ver detalhes →
          </span>
        </div>
      </div>
    </div>
  );
}
