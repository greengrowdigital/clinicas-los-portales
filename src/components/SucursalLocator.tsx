"use client";

import { useState } from "react";
import {
  MapPin,
  Phone,
  Clock,
  Stethoscope,
  TestTube,
  Activity,
  Smile,
  Navigation,
  CheckCircle2,
} from "lucide-react";
import { sucursales } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function SucursalLocator() {
  const [active, setActive] = useState(sucursales[0].slug);
  const current = sucursales.find((s) => s.slug === active)!;

  // Mock map: simple panama outline with pins
  const pinPositions: Record<string, { x: number; y: number }> = {
    "el-dorado": { x: 30, y: 55 },
    "cerro-viento": { x: 65, y: 35 },
    "campo-lindbergh": { x: 55, y: 50 },
    "san-francisco": { x: 45, y: 65 },
  };

  return (
    <section className="section">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="eyebrow">Cerca de ti</span>
          <h2 className="heading-2">4 sucursales en Ciudad de Panamá</h2>
          <p className="mt-4 text-slate-600 text-lg">
            Encuentra la sucursal más cercana, conoce sus servicios disponibles y agenda directamente.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Selector list */}
          <div className="lg:col-span-4 space-y-3">
            {sucursales.map((s) => (
              <button
                key={s.slug}
                onClick={() => setActive(s.slug)}
                className={cn(
                  "w-full text-left p-5 rounded-2xl border-2 transition-all",
                  active === s.slug
                    ? "border-brand-700 bg-brand-50 shadow-soft"
                    : "border-slate-200 bg-white hover:border-brand-300"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display font-bold text-lg text-slate-900">{s.name}</p>
                    <p className="text-sm text-slate-600 mt-0.5">{s.address}</p>
                  </div>
                  <div
                    className={cn(
                      "h-9 w-9 rounded-xl flex items-center justify-center shrink-0 transition-colors",
                      active === s.slug ? "bg-brand-700 text-white" : "bg-slate-100 text-slate-500"
                    )}
                  >
                    <MapPin className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-3 text-xs">
                  <span className="flex items-center gap-1 text-slate-500">
                    <Clock className="h-3 w-3" /> {s.hasUrgencias ? "24h" : "Horario diurno"}
                  </span>
                  <span className="flex items-center gap-1 text-slate-500">
                    <Phone className="h-3 w-3" /> {s.phones[0]}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Map + details */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl overflow-hidden shadow-card border border-slate-200 bg-white">
              {/* Mock map */}
              <div className="relative h-64 md:h-80 bg-gradient-to-br from-brand-50 via-white to-leaf-50 overflow-hidden">
                {/* Decorative grid */}
                <svg className="absolute inset-0 w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
                      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#cbd5e1" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>

                {/* Decorative roads */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M 0 60 Q 30 50 50 55 T 100 50" fill="none" stroke="#94a3b8" strokeWidth="0.6" opacity="0.5" />
                  <path d="M 0 30 Q 40 35 60 25 T 100 30" fill="none" stroke="#94a3b8" strokeWidth="0.6" opacity="0.5" />
                  <path d="M 50 0 Q 45 30 55 50 T 60 100" fill="none" stroke="#94a3b8" strokeWidth="0.6" opacity="0.5" />
                </svg>

                {/* Pins */}
                {sucursales.map((s) => {
                  const pos = pinPositions[s.slug];
                  const isActive = s.slug === active;
                  return (
                    <button
                      key={s.slug}
                      onClick={() => setActive(s.slug)}
                      className="absolute -translate-x-1/2 -translate-y-full"
                      style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                      aria-label={s.name}
                    >
                      {isActive && (
                        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-10 w-10 rounded-full bg-brand-500/30 animate-ping" />
                      )}
                      <div
                        className={cn(
                          "relative flex flex-col items-center transition-transform",
                          isActive ? "scale-110" : "hover:scale-105"
                        )}
                      >
                        <div
                          className={cn(
                            "px-2.5 py-1 rounded-lg shadow-soft text-xs font-semibold mb-1 whitespace-nowrap",
                            isActive ? "bg-brand-700 text-white" : "bg-white text-slate-700"
                          )}
                        >
                          {s.name}
                        </div>
                        <div
                          className={cn(
                            "h-7 w-7 rounded-full flex items-center justify-center shadow-md ring-2 ring-white",
                            isActive ? "bg-brand-700" : "bg-leaf-500"
                          )}
                        >
                          <MapPin className="h-4 w-4 text-white" />
                        </div>
                      </div>
                    </button>
                  );
                })}

                {/* "User location" pulse */}
                <div className="absolute" style={{ left: "20%", top: "75%" }}>
                  <div className="relative">
                    <span className="absolute h-6 w-6 -top-2 -left-2 rounded-full bg-brand-400/40 animate-ping" />
                    <div className="h-2.5 w-2.5 rounded-full bg-brand-600 ring-2 ring-white" />
                  </div>
                </div>

                <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full text-xs font-medium text-slate-700 shadow-sm flex items-center gap-1.5">
                  <Navigation className="h-3 w-3 text-brand-700" />
                  Mapa interactivo
                </div>
              </div>

              {/* Details */}
              <div className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-slate-900">
                      Clínica Los Portales {current.name}
                    </h3>
                    <p className="text-slate-600 mt-1">{current.address}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {current.phones.map((p) => (
                      <a
                        key={p}
                        href={`tel:${p.replace(/[^\d+]/g, "")}`}
                        className="btn-outline text-xs py-2 px-3"
                      >
                        <Phone className="h-3.5 w-3.5" /> {p}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-4 text-sm">
                  <span className="flex items-center gap-1.5 text-slate-700">
                    <Clock className="h-4 w-4 text-leaf-600" />
                    {current.hours}
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { name: "Urgencias", icon: Stethoscope, has: current.hasUrgencias },
                    { name: "Laboratorio", icon: TestTube, has: current.hasLab },
                    { name: "Ultrasonidos", icon: Activity, has: current.hasUltrasonido },
                    { name: "Odontología", icon: Smile, has: current.hasOdontologia },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.name}
                        className={cn(
                          "rounded-xl p-3 border flex items-center gap-3",
                          item.has ? "bg-leaf-50 border-leaf-100" : "bg-slate-50 border-slate-200 opacity-60"
                        )}
                      >
                        <Icon
                          className={cn(
                            "h-5 w-5",
                            item.has ? "text-leaf-600" : "text-slate-400"
                          )}
                        />
                        <div className="flex-1">
                          <p className="text-xs font-semibold text-slate-700">{item.name}</p>
                          {item.has && (
                            <p className="text-[10px] text-leaf-600 flex items-center gap-0.5">
                              <CheckCircle2 className="h-2.5 w-2.5" /> Disponible
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${current.lat},${current.lng}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                  >
                    <Navigation className="h-4 w-4" />
                    Cómo llegar
                  </a>
                  <a href="/reservar" className="btn-outline">
                    Agendar en {current.name}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
