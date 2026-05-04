"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/data";
import { cn } from "@/lib/utils";

const categories = [
  { value: "all", label: "Todos" },
  { value: "general", label: "Atención general" },
  { value: "especialidad", label: "Especialidades" },
  { value: "dental", label: "Dental" },
  { value: "diagnostico", label: "Diagnóstico" },
  { value: "digital", label: "Digital" },
] as const;

export default function ServicesGrid() {
  const [active, setActive] = useState<(typeof categories)[number]["value"]>("all");
  const filtered = active === "all" ? services : services.filter((s) => s.category === active);

  return (
    <section className="section">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="eyebrow">Servicios médicos</span>
            <h2 className="heading-2 text-balance">
              Todo lo que tu familia necesita, bajo un mismo techo
            </h2>
            <p className="mt-4 text-slate-600 text-lg">
              Más de 16 especialidades con profesionales certificados, equipos modernos y la calidez de Los Portales.
            </p>
          </div>
          <Link
            href="/servicios"
            className="btn-ghost text-brand-700 self-start whitespace-nowrap"
          >
            Ver todos los servicios
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((c) => (
            <button
              key={c.value}
              onClick={() => setActive(c.value)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                active === c.value
                  ? "bg-brand-700 text-white shadow-soft"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              )}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.slug}
                href={`/servicios#${s.slug}`}
                className="group card p-5 hover:border-brand-500 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-11 w-11 rounded-xl bg-brand-50 group-hover:bg-brand-700 flex items-center justify-center transition-colors">
                  <Icon className="h-5 w-5 text-brand-700 group-hover:text-white transition-colors" />
                </div>
                <h3 className="mt-4 font-display font-bold text-base text-slate-900">
                  {s.name}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed line-clamp-2">
                  {s.description}
                </p>
                <span className="mt-3 inline-flex items-center text-xs font-semibold text-brand-700 group-hover:gap-2 gap-1 transition-all">
                  Conocer más <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
