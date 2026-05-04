import { Phone, Clock, MapPin } from "lucide-react";

export default function EmergencyBar() {
  return (
    <div className="bg-slate-900 text-white text-xs">
      <div className="container-x flex flex-wrap items-center justify-between gap-y-1.5 py-2">
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf-500"></span>
            </span>
            <span className="text-leaf-400 font-semibold">Atención 24/7 disponible</span>
          </span>
          <span className="hidden md:flex items-center gap-1.5 text-slate-300">
            <Clock className="h-3 w-3" />
            Urgencias abiertas ahora
          </span>
          <span className="hidden lg:flex items-center gap-1.5 text-slate-300">
            <MapPin className="h-3 w-3" />4 sucursales en Panamá
          </span>
        </div>
        <a
          href="tel:+5076297-8518"
          className="flex items-center gap-1.5 font-semibold text-white hover:text-leaf-400 transition-colors"
        >
          <Phone className="h-3.5 w-3.5" />
          Línea directa: (+507) 6297-8518
        </a>
      </div>
    </div>
  );
}
