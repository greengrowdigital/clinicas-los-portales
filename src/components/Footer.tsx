import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, ArrowRight } from "lucide-react";
import Logo from "./Logo";
import { sucursales } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-slate-300 mt-16">
      {/* CTA banner */}
      <div className="container-x">
        <div className="relative -translate-y-1/2 rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-brand-900 p-8 md:p-12 shadow-card overflow-hidden">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-leaf-500/20 blur-3xl" />
          <div className="absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl" />
          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="text-leaf-300 font-semibold text-sm uppercase tracking-wider mb-2">
                Estamos cerca de ti
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-white">
                Cuídate hoy. Reservar una cita toma menos de 30 segundos.
              </h3>
            </div>
            <Link
              href="/reservar"
              className="btn bg-leaf-500 hover:bg-leaf-600 text-white px-7 py-4 text-base font-semibold whitespace-nowrap"
            >
              Reservar cita ahora
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="container-x pb-12 -mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo variant="white" />
            <p className="mt-4 text-sm text-slate-400 leading-relaxed">
              Más de 30 años cuidando la salud de las familias panameñas con calidez, profesionalismo y tecnología.
            </p>
            <div className="mt-5 flex gap-3">
              <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors" aria-label="Facebook">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors" aria-label="Twitter">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Páginas */}
          <div>
            <h4 className="text-white font-semibold mb-4">Navegación</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                ["Inicio", "/"],
                ["Servicios", "/servicios"],
                ["Doctores", "/doctores"],
                ["Promociones", "/promociones"],
                ["Blog", "/blog"],
                ["Reservar cita", "/reservar"],
                ["Portal del paciente", "/portal"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sucursales */}
          <div>
            <h4 className="text-white font-semibold mb-4">Sucursales</h4>
            <ul className="space-y-3 text-sm">
              {sucursales.map((s) => (
                <li key={s.slug}>
                  <p className="font-semibold text-white">{s.name}</p>
                  <p className="text-slate-400 text-xs flex items-center gap-1.5 mt-0.5">
                    <Phone className="h-3 w-3" /> {s.phones[0]}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 text-leaf-400 shrink-0" />
                <a href="mailto:info@clinicaslosportales.com" className="hover:text-white">
                  info@clinicaslosportales.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 text-leaf-400 shrink-0" />
                <a href="tel:+5076297-8518" className="hover:text-white font-semibold">
                  (+507) 6297-8518
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-leaf-400 shrink-0" />
                <span>4 sucursales en Ciudad de Panamá</span>
              </li>
            </ul>

            <div className="mt-5 p-3 rounded-xl bg-leaf-500/10 border border-leaf-500/20">
              <p className="text-leaf-300 text-xs font-semibold uppercase tracking-wider">Urgencias 24h</p>
              <p className="text-white font-bold text-base mt-0.5">El Dorado · Campo Lindbergh · Cerro Viento</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Clínica Los Portales. Todos los derechos reservados.</p>
          <p>
            Sitio demo construido por{" "}
            <a href="https://green-grow-team.vercel.app" target="_blank" rel="noreferrer" className="text-leaf-400 hover:text-leaf-300 font-semibold">
              GreenGrow Digital
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
