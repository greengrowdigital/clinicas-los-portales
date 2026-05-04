import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Tag, Calendar } from "lucide-react";
import { promos } from "@/lib/data";

export const metadata: Metadata = {
  title: "Promociones · Clínicas Los Portales",
};

export default function PromocionesPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-leaf-50 to-white py-16 md:py-20">
        <div className="container-x text-center max-w-3xl mx-auto">
          <span className="eyebrow flex items-center justify-center gap-2">
            <Tag className="h-3 w-3" /> Promociones del mes
          </span>
          <h1 className="heading-1 text-balance">
            Cuídate más, paga menos.
          </h1>
          <p className="mt-5 text-lg text-slate-600">
            Paquetes de salud diseñados para tu familia. Precios fijos, todo incluido, sin sorpresas.
          </p>
        </div>
      </section>

      <div className="container-x py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {promos.map((p) => (
            <div key={p.slug} className="card overflow-hidden flex flex-col">
              <div className="relative aspect-[16/10] bg-slate-200">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                {p.badge && (
                  <span className="absolute top-3 left-3 bg-leaf-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                    {p.badge}
                  </span>
                )}
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-display font-bold text-xl text-slate-900">{p.title}</h3>
                <p className="mt-2 text-slate-600 text-sm">{p.description}</p>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display font-bold text-4xl text-brand-800">${p.price}</span>
                  {p.oldPrice && (
                    <>
                      <span className="text-base text-slate-400 line-through">${p.oldPrice}</span>
                      <span className="badge-leaf">
                        Ahorra ${p.oldPrice - p.price}
                      </span>
                    </>
                  )}
                </div>

                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Incluye
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-700 flex-1">
                  {p.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-leaf-600 shrink-0 mt-0.5" />
                      {inc}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center text-xs text-slate-500 gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  Válido durante todo el mes
                </div>

                <Link
                  href={`/reservar?promo=${p.slug}`}
                  className="mt-4 btn-primary w-full justify-center"
                >
                  Adquirir paquete
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-brand-900 text-white p-8 md:p-12 text-center">
          <h2 className="heading-3 text-white">¿Necesitas un paquete personalizado?</h2>
          <p className="mt-3 text-blue-100 max-w-xl mx-auto">
            Diseñamos paquetes corporativos para empresas y planes familiares con precios especiales.
          </p>
          <Link
            href="/contacto"
            className="btn bg-leaf-500 hover:bg-leaf-600 text-white px-6 py-3 mt-6"
          >
            Contactar al equipo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
