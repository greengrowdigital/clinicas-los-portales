"use client";

import { useState } from "react";
import Link from "next/link";
import {
  UserCircle2,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Calendar,
  FileText,
  Pill,
  TestTube,
  Bell,
  CreditCard,
  LogOut,
  ChevronRight,
  Download,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function PortalPage() {
  const [logged, setLogged] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [tab, setTab] = useState<"citas" | "resultados" | "recetas" | "pagos">("citas");

  if (!logged) {
    return (
      <div className="min-h-[80vh] grid lg:grid-cols-2">
        <div className="hidden lg:flex bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 items-center justify-center p-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_20%,white,transparent_40%)]" />
          <div className="relative max-w-md text-white">
            <div className="badge bg-white/15 text-white backdrop-blur mb-5">
              <UserCircle2 className="h-3 w-3" /> Portal del paciente
            </div>
            <h2 className="font-display text-4xl font-bold leading-tight">
              Tu salud, en tu bolsillo.
            </h2>
            <p className="mt-4 text-blue-100 text-lg">
              Accede a tu historial médico, resultados de laboratorio, recetas digitales y agenda — desde cualquier dispositivo.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Historial médico completo y descargable",
                "Resultados de laboratorio en línea",
                "Recetas digitales y recordatorios",
                "Pagos, facturas y reclamos al seguro",
              ].map((b) => (
                <li key={b} className="flex items-center gap-2 text-blue-50">
                  <span className="h-1.5 w-1.5 rounded-full bg-leaf-400" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-center p-6 md:p-12">
          <div className="w-full max-w-sm">
            <Link href="/" className="text-sm text-slate-500 hover:text-brand-700 mb-6 inline-block">
              ← Volver al inicio
            </Link>
            <h1 className="font-display text-3xl font-bold text-slate-900">Bienvenido de vuelta</h1>
            <p className="mt-2 text-slate-600">Ingresa para acceder a tu información médica.</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setLogged(true);
              }}
              className="mt-8 space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Cédula o email
                </label>
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2.5 focus-within:border-brand-500">
                  <UserCircle2 className="h-4 w-4 text-slate-400" />
                  <input
                    required
                    type="text"
                    placeholder="8-456-7890"
                    className="w-full bg-transparent outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Contraseña</label>
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2.5 focus-within:border-brand-500">
                  <Lock className="h-4 w-4 text-slate-400" />
                  <input
                    required
                    type={showPass ? "text" : "password"}
                    placeholder="••••••••"
                    className="w-full bg-transparent outline-none text-sm"
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="text-slate-400">
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-1.5 text-slate-600">
                  <input type="checkbox" className="rounded text-brand-700" /> Recordarme
                </label>
                <a href="#" className="text-brand-700 font-semibold hover:underline">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>

              <button type="submit" className="btn-primary w-full justify-center py-3.5">
                Ingresar al portal
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-slate-200 text-center text-sm">
              <span className="text-slate-600">¿Eres nuevo?</span>{" "}
              <a href="#" className="text-brand-700 font-semibold hover:underline">
                Crear cuenta
              </a>
            </div>

            <p className="mt-4 text-[11px] text-center text-slate-400">
              Demo · Cualquier credencial funciona para explorar el portal
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="container-x py-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Bienvenida,</p>
            <h1 className="font-display text-2xl font-bold text-slate-900">María Pérez</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-lg hover:bg-slate-100">
              <Bell className="h-5 w-5 text-slate-700" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-leaf-500 ring-2 ring-white" />
            </button>
            <button
              onClick={() => setLogged(false)}
              className="btn-ghost text-sm"
            >
              <LogOut className="h-4 w-4" /> Salir
            </button>
          </div>
        </div>
      </div>

      <div className="container-x py-8 grid lg:grid-cols-12 gap-6">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <div className="card p-2">
            {[
              { id: "citas", label: "Mis citas", icon: Calendar, badge: "2" },
              { id: "resultados", label: "Resultados", icon: TestTube, badge: "3" },
              { id: "recetas", label: "Recetas", icon: Pill, badge: null },
              { id: "pagos", label: "Pagos y facturas", icon: CreditCard, badge: null },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id as any)}
                  className={cn(
                    "w-full flex items-center justify-between gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                    tab === t.id ? "bg-brand-50 text-brand-800" : "text-slate-700 hover:bg-slate-50"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    {t.label}
                  </span>
                  {t.badge && (
                    <span className="badge bg-brand-700 text-white text-[10px] py-0.5">{t.badge}</span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-4 card p-5 bg-gradient-to-br from-leaf-500 to-leaf-700 text-white border-0">
            <p className="text-xs uppercase tracking-wider font-semibold opacity-90">Próxima cita</p>
            <p className="mt-1.5 font-display font-bold">Dra. Ana González</p>
            <p className="text-sm opacity-90">Ginecología · Campo Lindbergh</p>
            <p className="mt-3 text-sm font-semibold">Mañana, 10:30 AM</p>
            <div className="mt-3 flex gap-2 text-xs">
              <button className="px-3 py-1 rounded-full bg-white/20 hover:bg-white/30">Reagendar</button>
              <button className="px-3 py-1 rounded-full bg-white text-leaf-700 hover:bg-leaf-50">Confirmar</button>
            </div>
          </div>
        </aside>

        {/* Content */}
        <div className="lg:col-span-9 space-y-4">
          {tab === "citas" && (
            <>
              <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display font-bold text-xl">Próximas citas</h2>
                  <Link href="/reservar" className="btn-primary text-sm py-2">
                    Nueva cita
                  </Link>
                </div>
                <div className="space-y-3">
                  {[
                    {
                      doctor: "Dra. Ana González",
                      specialty: "Ginecología",
                      sucursal: "Campo Lindbergh",
                      date: "Mañana · 10:30 AM",
                      status: "confirmed",
                    },
                    {
                      doctor: "Dr. Roberto Mendoza",
                      specialty: "Medicina General",
                      sucursal: "El Dorado",
                      date: "Vie 15 Mayo · 3:00 PM",
                      status: "pending",
                    },
                  ].map((c, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-brand-300 transition-colors"
                    >
                      <div className="h-12 w-12 rounded-xl bg-brand-100 flex items-center justify-center text-brand-700 font-bold">
                        {c.doctor
                          .split(" ")
                          .slice(1, 3)
                          .map((s) => s[0])
                          .join("")}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-slate-900">{c.doctor}</p>
                        <p className="text-sm text-slate-600">
                          {c.specialty} · {c.sucursal}
                        </p>
                        <p className="text-sm font-semibold text-brand-700 mt-1">{c.date}</p>
                      </div>
                      <span
                        className={cn(
                          "badge",
                          c.status === "confirmed" ? "bg-leaf-50 text-leaf-700" : "bg-amber-50 text-amber-700"
                        )}
                      >
                        {c.status === "confirmed" ? "Confirmada" : "Pendiente"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card p-6">
                <h2 className="font-display font-bold text-xl mb-4">Historial reciente</h2>
                <div className="space-y-3">
                  {[
                    "Consulta · Pediatría · 12 Abr 2026",
                    "Laboratorio · Hemograma · 03 Abr 2026",
                    "Consulta · Medicina General · 18 Mar 2026",
                  ].map((h, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50">
                      <span className="text-sm text-slate-700">{h}</span>
                      <ChevronRight className="h-4 w-4 text-slate-400" />
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {tab === "resultados" && (
            <div className="card p-6">
              <h2 className="font-display font-bold text-xl mb-4">Resultados de laboratorio</h2>
              <div className="space-y-3">
                {[
                  { name: "Hemograma completo", date: "03 Abr 2026", status: "Listo", new: true },
                  { name: "Perfil lipídico", date: "03 Abr 2026", status: "Listo", new: true },
                  { name: "Glicemia en ayunas", date: "03 Abr 2026", status: "Listo", new: true },
                  { name: "Ultrasonido abdominal", date: "15 Mar 2026", status: "Listo", new: false },
                ].map((r, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-4 rounded-xl border border-slate-200"
                  >
                    <div className="h-10 w-10 rounded-xl bg-leaf-50 flex items-center justify-center">
                      <FileText className="h-5 w-5 text-leaf-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900 flex items-center gap-2">
                        {r.name}
                        {r.new && <span className="badge bg-leaf-500 text-white text-[10px] py-0.5">Nuevo</span>}
                      </p>
                      <p className="text-xs text-slate-500">{r.date}</p>
                    </div>
                    <button className="btn-outline text-sm py-2 px-3">
                      <Download className="h-3.5 w-3.5" /> PDF
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "recetas" && (
            <div className="card p-6">
              <h2 className="font-display font-bold text-xl mb-4">Recetas activas</h2>
              <div className="space-y-3">
                {[
                  { med: "Loratadina 10mg", dose: "1 tableta cada 24 horas", doc: "Dr. Mendoza", expires: "Vence 30 Mayo" },
                  { med: "Vitamina D3 2000UI", dose: "1 cápsula diaria", doc: "Dra. González", expires: "Vence 15 Jun" },
                ].map((r, i) => (
                  <div key={i} className="p-4 rounded-xl border border-slate-200">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-display font-bold text-base text-slate-900">{r.med}</p>
                        <p className="text-sm text-slate-600 mt-0.5">{r.dose}</p>
                        <p className="text-xs text-slate-500 mt-2">Recetada por {r.doc}</p>
                      </div>
                      <span className="badge bg-amber-50 text-amber-700">{r.expires}</span>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <button className="btn-outline text-xs py-1.5 px-3">Ver detalle</button>
                      <button className="btn-primary text-xs py-1.5 px-3">Solicitar renovación</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "pagos" && (
            <div className="card p-6">
              <h2 className="font-display font-bold text-xl mb-4">Facturas y pagos</h2>
              <div className="space-y-3">
                {[
                  { ref: "FAC-2026-0489", desc: "Consulta + Lab básico", amount: 65, status: "Pagado" },
                  { ref: "FAC-2026-0512", desc: "Ultrasonido obstétrico", amount: 80, status: "Procesando seguro" },
                ].map((p, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 rounded-xl border border-slate-200"
                  >
                    <div>
                      <p className="font-mono text-xs text-slate-500">{p.ref}</p>
                      <p className="font-semibold text-slate-900">{p.desc}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-display font-bold text-lg">${p.amount}</p>
                      <p className="text-xs text-leaf-700">{p.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
