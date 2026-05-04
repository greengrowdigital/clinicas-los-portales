"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Star, MapPin, GraduationCap, Search, ArrowRight } from "lucide-react";
import { doctors, sucursales } from "@/lib/data";
import { cn } from "@/lib/utils";

const specialties = ["Todos", ...Array.from(new Set(doctors.map((d) => d.specialty)))];

export default function DoctoresPage() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("Todos");
  const [sucursal, setSucursal] = useState("todos");

  const filtered = doctors.filter((d) => {
    const matchesQuery =
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.specialty.toLowerCase().includes(query.toLowerCase());
    const matchesSpecialty = active === "Todos" || d.specialty === active;
    const matchesSucursal = sucursal === "todos" || d.sucursales.includes(sucursal);
    return matchesQuery && matchesSpecialty && matchesSucursal;
  });

  return (
    <div>
      <section className="bg-gradient-to-br from-brand-50 to-white py-16 md:py-20">
        <div className="container-x text-center max-w-3xl mx-auto">
          <span className="eyebrow">Equipo médico</span>
          <h1 className="heading-1 text-balance">
            Conoce a los profesionales que cuidan de ti
          </h1>
          <p className="mt-5 text-lg text-slate-600">
            Más de 100 médicos certificados en todas las especialidades. Encuentra el ideal para ti.
          </p>
        </div>
      </section>

      <div className="container-x py-12">
        {/* Search & filters */}
        <div className="card p-5 mb-8">
          <div className="grid md:grid-cols-3 gap-3">
            <div className="md:col-span-2 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Busca por nombre o especialidad"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-200 pl-10 pr-3.5 py-2.5 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none"
              />
            </div>
            <select
              value={sucursal}
              onChange={(e) => setSucursal(e.target.value)}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-medium focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none"
            >
              <option value="todos">Todas las sucursales</option>
              {sucursales.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {specialties.map((s) => (
              <button
                key={s}
                onClick={() => setActive(s)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-semibold transition-all",
                  active === s
                    ? "bg-brand-700 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <p className="text-sm text-slate-500 mb-5">
          Mostrando <span className="font-semibold text-slate-900">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "doctor" : "doctores"}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((d) => (
            <div key={d.id} id={d.id} className="card overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
              <div className="relative aspect-[4/3] bg-slate-200 overflow-hidden">
                <Image
                  src={d.image}
                  alt={d.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute top-3 left-3 badge bg-white/95 backdrop-blur text-leaf-700">
                  <Star className="h-3 w-3 fill-leaf-500 text-leaf-500" />
                  {d.rating} ({d.reviews})
                </div>
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold text-brand-700 uppercase tracking-wide">
                  {d.specialty}
                </p>
                <h3 className="font-display font-bold text-lg text-slate-900 mt-1">{d.name}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{d.bio}</p>
                <div className="mt-3 flex flex-col gap-1 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <GraduationCap className="h-3.5 w-3.5" /> {d.experience} años de experiencia
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />{" "}
                    {d.sucursales
                      .map((slug) => sucursales.find((s) => s.slug === slug)?.name)
                      .join(", ")}
                  </span>
                </div>
                <Link
                  href={`/reservar?doctor=${d.id}`}
                  className="mt-4 btn-primary w-full justify-center text-sm py-2.5"
                >
                  Reservar consulta
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-500">No encontramos doctores con esos criterios.</p>
            <button
              onClick={() => {
                setQuery("");
                setActive("Todos");
                setSucursal("todos");
              }}
              className="mt-3 text-brand-700 font-semibold text-sm hover:underline"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
