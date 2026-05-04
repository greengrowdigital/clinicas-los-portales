import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Tag } from "lucide-react";
import { promos } from "@/lib/data";

export default function PromosSection() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="eyebrow flex items-center gap-2">
              <Tag className="h-3 w-3" /> Promociones del mes
            </span>
            <h2 className="heading-2">Paquetes de salud con precios especiales</h2>
            <p className="mt-4 text-slate-600 text-lg">
              Cuídate con paquetes integrales diseñados para ti y tu familia. Precios fijos, sin sorpresas.
            </p>
          </div>
          <Link href="/promociones" className="btn-ghost text-brand-700 self-start whitespace-nowrap">
            Todas las promociones
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {promos.map((p, i) => (
            <div
              key={p.slug}
              className="card overflow-hidden hover:-translate-y-1 transition-transform duration-300 flex flex-col"
            >
              <div className="relative aspect-[5/3] overflow-hidden bg-slate-200">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover"
                />
                {p.badge && (
                  <span className="absolute top-3 left-3 bg-leaf-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                    {p.badge}
                  </span>
                )}
                {p.oldPrice && (
                  <span className="absolute top-3 right-3 bg-white text-brand-800 text-xs font-bold px-2.5 py-1 rounded-full shadow">
                    -{Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)}%
                  </span>
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-display font-bold text-base text-slate-900 line-clamp-2 min-h-[3rem]">
                  {p.title}
                </h3>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-display font-bold text-3xl text-brand-800">${p.price}</span>
                  {p.oldPrice && (
                    <span className="text-sm text-slate-400 line-through">${p.oldPrice}</span>
                  )}
                </div>
                <ul className="mt-4 space-y-1.5 text-xs text-slate-600 flex-1">
                  {p.includes.slice(0, 3).map((inc) => (
                    <li key={inc} className="flex items-start gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-leaf-600 shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/reservar?promo=${p.slug}`}
                  className="mt-5 btn-primary w-full justify-center text-sm py-2.5"
                >
                  Adquirir paquete
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
