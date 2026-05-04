import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="section bg-slate-50">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="eyebrow">Lo que dicen nuestros pacientes</span>
          <h2 className="heading-2">Más de 50,000 panameños confían en nosotros</h2>
          <div className="mt-5 flex items-center justify-center gap-1.5">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-slate-700 font-semibold">4.9 / 5.0</span>
            <span className="text-slate-500 text-sm">· basado en 2,847 reseñas</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div key={t.name} className="card p-6 relative">
              <Quote className="absolute top-4 right-4 h-8 w-8 text-brand-100" />
              <div className="flex">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="mt-4 text-slate-700 leading-relaxed">"{t.text}"</p>
              <div className="mt-5 pt-5 border-t border-slate-100 flex items-center gap-3">
                <div className="relative h-10 w-10 rounded-full overflow-hidden bg-slate-200 shrink-0">
                  <Image src={t.image} alt={t.name} fill sizes="40px" className="object-cover" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
