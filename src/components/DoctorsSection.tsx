import Link from "next/link";
import Image from "next/image";
import { Star, ArrowRight, MapPin, GraduationCap } from "lucide-react";
import { doctors, sucursales } from "@/lib/data";

function sucursalNames(slugs: string[]) {
  return slugs
    .map((slug) => sucursales.find((s) => s.slug === slug)?.name)
    .filter(Boolean)
    .join(" · ");
}

export default function DoctorsSection() {
  const featured = doctors.slice(0, 4);

  return (
    <section className="section bg-slate-50">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="eyebrow">Equipo médico</span>
            <h2 className="heading-2">Profesionales que conocen tu nombre</h2>
            <p className="mt-4 text-slate-600 text-lg">
              Más de 100 médicos certificados, especialistas y subespecialistas. Atendiendo a familias panameñas con experiencia y calidez.
            </p>
          </div>
          <Link href="/doctores" className="btn-ghost text-brand-700 self-start whitespace-nowrap">
            Ver todos los doctores
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((d) => (
            <div
              key={d.id}
              className="card overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="relative aspect-[4/5] bg-slate-200 overflow-hidden">
                <Image
                  src={d.image}
                  alt={d.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 badge-leaf bg-white/95 backdrop-blur text-leaf-700">
                  <Star className="h-3 w-3 fill-leaf-500 text-leaf-500" />
                  {d.rating} ({d.reviews})
                </div>
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold text-brand-700 uppercase tracking-wide">
                  {d.specialty}
                </p>
                <h3 className="font-display font-bold text-lg text-slate-900 mt-1">{d.name}</h3>
                <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
                  <GraduationCap className="h-3.5 w-3.5" /> {d.experience} años de experiencia
                </p>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" /> {sucursalNames(d.sucursales)}
                </p>
                <Link
                  href={`/doctores#${d.id}`}
                  className="mt-4 btn-outline w-full justify-center text-sm py-2"
                >
                  Reservar con {d.name.split(" ")[1]}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
