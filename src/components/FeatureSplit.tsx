import Link from "next/link";
import { Video, Bed, ArrowRight, CheckCircle2, Wifi } from "lucide-react";

export default function FeatureSplit() {
  return (
    <section className="section bg-slate-50">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="eyebrow">Atención moderna</span>
          <h2 className="heading-2">Salud al ritmo de tu vida</h2>
          <p className="mt-4 text-slate-600 text-lg">
            Combinamos lo mejor de la atención presencial con tecnología que te ahorra tiempo.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Telemedicina */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 text-white p-8 md:p-10 shadow-card">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-leaf-500/30 blur-3xl" />
            <div className="absolute right-8 top-8 h-3 w-3 rounded-full bg-leaf-400 animate-pulse" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold mb-5">
                <span className="h-1.5 w-1.5 rounded-full bg-leaf-400" />
                EN VIVO · Servicio digital
              </div>
              <div className="h-14 w-14 rounded-2xl bg-white/15 flex items-center justify-center mb-5">
                <Video className="h-7 w-7" />
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold">
                Teleconsulta médica desde tu casa
              </h3>
              <p className="mt-3 text-blue-100 text-base leading-relaxed">
                Conéctate con un médico en menos de 15 minutos. Receta digital, certificado de incapacidad y referencia a especialista — todo desde tu celular.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm">
                {[
                  "Disponible 7am – 11pm, todos los días",
                  "Receta enviada directo a tu farmacia preferida",
                  "Sin desplazamientos ni filas",
                  "Cobertura con principales aseguradoras",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-leaf-400 shrink-0 mt-0.5" />
                    <span className="text-blue-50">{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/teleconsulta"
                  className="btn bg-leaf-500 hover:bg-leaf-600 text-white px-6 py-3 font-semibold"
                >
                  Iniciar teleconsulta
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/servicios#teleconsultas"
                  className="btn bg-white/10 hover:bg-white/20 text-white px-6 py-3 font-medium backdrop-blur"
                >
                  Cómo funciona
                </Link>
              </div>
            </div>

            {/* Mock UI inset */}
            <div className="relative mt-8 rounded-2xl bg-slate-900/60 backdrop-blur border border-white/10 p-4 max-w-sm">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-leaf-400 to-leaf-600 flex items-center justify-center text-white font-bold">
                  RM
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-white text-sm">Dr. Roberto Mendoza</p>
                  <p className="text-blue-200 text-xs flex items-center gap-1.5">
                    <Wifi className="h-3 w-3" /> Disponible · responde en ~3 min
                  </p>
                </div>
                <span className="badge bg-leaf-500/20 text-leaf-300 border border-leaf-500/30">
                  Online
                </span>
              </div>
            </div>
          </div>

          {/* Hospitalización corta */}
          <div className="relative overflow-hidden rounded-3xl bg-white p-8 md:p-10 shadow-card border border-slate-200">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-leaf-100 blur-3xl" />
            <div className="relative">
              <div className="badge-leaf mb-5">
                <Bed className="h-3 w-3" />
                Atención presencial
              </div>
              <div className="h-14 w-14 rounded-2xl bg-leaf-50 flex items-center justify-center mb-5">
                <Bed className="h-7 w-7 text-leaf-600" />
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-slate-900">
                Hospitalización corta y observación
              </h3>
              <p className="mt-3 text-slate-600 text-base leading-relaxed">
                Una alternativa accesible para urgencias menores que requieren observación, hidratación o tratamiento de varias horas, sin necesidad de hospital grande.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm">
                {[
                  "Habitaciones privadas y cómodas",
                  "Monitoreo continuo de signos vitales",
                  "Médico de cabecera asignado",
                  "Coordinación con tu seguro al ingreso",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-leaf-600 shrink-0 mt-0.5" />
                    <span className="text-slate-700">{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/servicios#hospitalizacion" className="btn-primary">
                  Conocer detalles
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a href="tel:+5076297-8518" className="btn-outline">
                  Línea directa
                </a>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {[
                  { v: "24h", l: "Disponible" },
                  { v: "3", l: "Sucursales" },
                  { v: "100%", l: "Privado" },
                ].map((x) => (
                  <div key={x.l} className="rounded-2xl bg-slate-50 p-3 text-center">
                    <p className="font-display font-bold text-xl text-brand-800">{x.v}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{x.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
