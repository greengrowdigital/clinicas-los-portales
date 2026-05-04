import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Clock, Navigation, CheckCircle2 } from "lucide-react";
import { sucursales } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sucursales · Clínicas Los Portales",
};

export default function SucursalesPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-brand-50 to-white py-16 md:py-20">
        <div className="container-x text-center max-w-3xl mx-auto">
          <span className="eyebrow">Cerca de ti</span>
          <h1 className="heading-1 text-balance">
            4 sucursales en Ciudad de Panamá
          </h1>
          <p className="mt-5 text-lg text-slate-600">
            Encuentra tu sucursal preferida con todos los servicios, horarios y datos de contacto.
          </p>
        </div>
      </section>

      <div className="container-x py-12 grid md:grid-cols-2 gap-6">
        {sucursales.map((s) => (
          <div key={s.slug} id={s.slug} className="card overflow-hidden">
            <div className="relative aspect-[16/9] bg-slate-200">
              <Image
                src={s.image}
                alt={`Sucursal ${s.name}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute top-3 left-3">
                {s.hasUrgencias ? (
                  <span className="badge bg-leaf-500 text-white">Abierto 24 horas</span>
                ) : (
                  <span className="badge bg-amber-500 text-white">Horario diurno</span>
                )}
              </div>
            </div>
            <div className="p-6">
              <h2 className="heading-3">Clínica Los Portales {s.name}</h2>
              <p className="mt-2 text-slate-600 flex items-start gap-2 text-sm">
                <MapPin className="h-4 w-4 text-leaf-600 shrink-0 mt-0.5" />
                {s.address}
              </p>
              <p className="mt-2 text-slate-600 flex items-start gap-2 text-sm">
                <Clock className="h-4 w-4 text-leaf-600 shrink-0 mt-0.5" />
                {s.hours}
              </p>
              <div className="mt-3 space-y-1">
                {s.phones.map((p) => (
                  <a
                    key={p}
                    href={`tel:${p.replace(/[^\d+]/g, "")}`}
                    className="text-sm flex items-center gap-2 text-slate-700 hover:text-brand-700"
                  >
                    <Phone className="h-4 w-4 text-leaf-600" /> {p}
                  </a>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2 text-xs">
                {[
                  ["Urgencias", s.hasUrgencias],
                  ["Laboratorio", s.hasLab],
                  ["Ultrasonido", s.hasUltrasonido],
                  ["Odontología", s.hasOdontologia],
                ].map(([name, has]) => (
                  <div
                    key={name as string}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg ${
                      has ? "bg-leaf-50 text-leaf-700" : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    {has && <CheckCircle2 className="h-3 w-3" />}
                    <span className="font-medium">{name}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${s.lat},${s.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline text-sm py-2"
                >
                  <Navigation className="h-4 w-4" />
                  Cómo llegar
                </a>
                <Link
                  href={`/reservar?sucursal=${s.slug}`}
                  className="btn-primary text-sm py-2"
                >
                  Agendar aquí
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
