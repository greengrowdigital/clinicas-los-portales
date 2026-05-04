import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Servicios médicos · Clínicas Los Portales",
};

const groups = [
  { title: "Atención general", category: "general" as const },
  { title: "Especialidades médicas", category: "especialidad" as const },
  { title: "Salud dental", category: "dental" as const },
  { title: "Diagnóstico", category: "diagnostico" as const },
  { title: "Servicios digitales", category: "digital" as const },
];

export default function ServiciosPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-50 to-white py-16 md:py-24">
        <div className="container-x text-center max-w-3xl mx-auto">
          <span className="eyebrow">Catálogo de servicios</span>
          <h1 className="heading-1 text-balance">
            Atención médica integral para tu familia
          </h1>
          <p className="mt-5 text-lg text-slate-600">
            Más de 16 servicios médicos en una sola red. Calidad, calidez y conveniencia que solo Los Portales puede ofrecer.
          </p>
          <div className="mt-7">
            <Link href="/reservar" className="btn-primary text-base py-3.5 px-7">
              Reservar consulta
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Servicios por grupo */}
      <div className="container-x py-16 md:py-20">
        {groups.map((g) => {
          const items = services.filter((s) => s.category === g.category);
          if (items.length === 0) return null;
          return (
            <div key={g.category} className="mb-16">
              <h2 className="heading-3 mb-6">{g.title}</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((s) => {
                  const Icon = s.icon;
                  return (
                    <div
                      key={s.slug}
                      id={s.slug}
                      className="card p-6 hover:border-brand-300 transition-colors"
                    >
                      <div className="h-12 w-12 rounded-xl bg-brand-50 flex items-center justify-center">
                        <Icon className="h-6 w-6 text-brand-700" />
                      </div>
                      <h3 className="mt-4 font-display font-bold text-xl text-slate-900">
                        {s.name}
                      </h3>
                      <p className="mt-2 text-slate-600 leading-relaxed">{s.description}</p>
                      <ul className="mt-4 space-y-1.5 text-sm">
                        {[
                          "Profesionales certificados",
                          "Equipos modernos",
                          "Cobertura con seguros",
                        ].map((b) => (
                          <li key={b} className="flex items-start gap-1.5 text-slate-600">
                            <CheckCircle2 className="h-4 w-4 text-leaf-600 shrink-0 mt-0.5" />
                            {b}
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={`/reservar?especialidad=${s.slug}`}
                        className="mt-5 inline-flex items-center text-sm font-semibold text-brand-700 hover:gap-2 gap-1 transition-all"
                      >
                        Reservar este servicio <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
