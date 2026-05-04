"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  CalendarPlus,
  Video,
  ShieldCheck,
  Clock,
  Sparkles,
  Stethoscope,
  MapPin,
} from "lucide-react";
import { services, sucursales } from "@/lib/data";

export default function Hero() {
  const [specialty, setSpecialty] = useState(services[0].slug);
  const [sucursal, setSucursal] = useState(sucursales[0].slug);
  const [date, setDate] = useState("");

  const link = `/reservar?especialidad=${specialty}&sucursal=${sucursal}${
    date ? `&fecha=${date}` : ""
  }`;

  const today = new Date().toISOString().split("T")[0];

  return (
    <section className="relative overflow-hidden">
      {/* Background gradient + pattern */}
      <div className="absolute inset-0 -z-10 gradient-radial" />
      <div className="absolute inset-0 -z-10 bg-grid-soft bg-[size:36px_36px] opacity-50 [mask-image:radial-gradient(ellipse_at_center,white,transparent_70%)]" />

      <div className="container-x pt-12 md:pt-20 pb-16 md:pb-28">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left: copy */}
          <div className="lg:col-span-7 animate-fade-up">
            <div className="badge-leaf mb-5">
              <Sparkles className="h-3 w-3" />
              30+ años cuidando familias panameñas
            </div>
            <h1 className="heading-1 text-balance">
              Tu entrada a la <span className="text-brand-700">salud</span>,{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-leaf-600">simple</span>
                <span className="absolute inset-x-0 bottom-1 h-3 bg-leaf-200/70 -z-0" />
              </span>{" "}
              y cerca de ti.
            </h1>
            <p className="mt-5 text-lg text-slate-600 max-w-2xl text-balance">
              Atención médica integral 24/7 en Panamá. Más de 100 profesionales en medicina general, especialidades, laboratorio, urgencias menores y teleconsulta — listos cuando los necesites.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/reservar" className="btn-primary text-base py-3.5 px-7">
                <CalendarPlus className="h-5 w-5" />
                Reservar cita
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/teleconsulta" className="btn-outline text-base py-3.5 px-7">
                <Video className="h-5 w-5" />
                Teleconsulta ahora
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-leaf-600" />
                Cobertura con +20 aseguradoras
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-leaf-600" />
                Urgencias 24h en 3 sucursales
              </div>
              <div className="flex items-center gap-2">
                <Stethoscope className="h-4 w-4 text-leaf-600" />
                Resultados en 24h
              </div>
            </div>
          </div>

          {/* Right: quick booking card + image */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-brand-200/40 to-leaf-200/40 rounded-3xl blur-2xl -z-10" />

              <div className="relative card p-6 md:p-7">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="font-display font-bold text-lg text-slate-900">Reserva en 30 segundos</p>
                    <p className="text-xs text-slate-500 mt-0.5">Sin filas. Sin llamadas.</p>
                  </div>
                  <div className="h-10 w-10 rounded-xl bg-leaf-50 flex items-center justify-center">
                    <CalendarPlus className="h-5 w-5 text-leaf-600" />
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Especialidad
                    </label>
                    <select
                      value={specialty}
                      onChange={(e) => setSpecialty(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none"
                    >
                      {services.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Sucursal
                    </label>
                    <select
                      value={sucursal}
                      onChange={(e) => setSucursal(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none"
                    >
                      {sucursales.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Fecha preferida
                    </label>
                    <input
                      type="date"
                      min={today}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none"
                    />
                  </div>

                  <Link href={link} className="btn-primary w-full justify-center mt-2 py-3.5">
                    Buscar disponibilidad
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="mt-5 pt-5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">¿Urgencia ahora?</span>
                  <a
                    href="tel:+5076297-8518"
                    className="text-brand-700 font-semibold hover:underline"
                  >
                    Llamar (+507) 6297-8518 →
                  </a>
                </div>
              </div>

              {/* Floating mini-cards */}
              <div className="hidden md:flex absolute -bottom-5 -left-6 card px-4 py-3 items-center gap-3 animate-float">
                <div className="h-10 w-10 rounded-full bg-leaf-50 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-leaf-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Sucursal más cercana</p>
                  <p className="text-sm font-semibold text-slate-900">El Dorado · 1.2 km</p>
                </div>
              </div>

              <div className="hidden md:flex absolute -top-5 -right-6 card px-4 py-3 items-center gap-3 animate-float" style={{ animationDelay: "1s" }}>
                <div className="relative h-10 w-10 rounded-full bg-leaf-50 flex items-center justify-center">
                  <span className="absolute h-3 w-3 rounded-full bg-leaf-500 -top-0.5 -right-0.5 ring-2 ring-white animate-pulse" />
                  <Stethoscope className="h-5 w-5 text-leaf-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">23 doctores</p>
                  <p className="text-sm font-semibold text-slate-900">disponibles hoy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
