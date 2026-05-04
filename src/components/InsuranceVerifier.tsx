"use client";

import { useState } from "react";
import { ShieldCheck, CheckCircle2, Loader2, ArrowRight, FileText } from "lucide-react";
import { insurances } from "@/lib/data";

export default function InsuranceVerifier() {
  const [step, setStep] = useState<"form" | "loading" | "result">("form");
  const [insurance, setInsurance] = useState(insurances[0].name);
  const [policy, setPolicy] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("loading");
    setTimeout(() => setStep("result"), 1800);
  };

  return (
    <section className="section bg-gradient-to-br from-brand-50 via-white to-leaf-50">
      <div className="container-x">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="eyebrow flex items-center gap-2">
              <ShieldCheck className="h-3 w-3" /> Verifica tu cobertura
            </span>
            <h2 className="heading-2 text-balance">
              ¿Tu seguro cubre la consulta? Lo verificamos en segundos.
            </h2>
            <p className="mt-4 text-slate-600 text-lg">
              Trabajamos con las principales aseguradoras del país. Ingresa tu póliza y te decimos exactamente qué cubre antes de tu cita.
            </p>

            <div className="mt-6 space-y-3">
              {[
                "Verificación instantánea sin llamadas",
                "Conoce tu copago y coberturas antes de venir",
                "Coordinamos directamente con tu aseguradora",
              ].map((b) => (
                <div key={b} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-leaf-600 shrink-0 mt-0.5" />
                  <span className="text-slate-700">{b}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-6 md:p-8 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-leaf-100 blur-3xl" />
            <div className="relative">
              {step === "form" && (
                <form onSubmit={submit} className="space-y-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-11 w-11 rounded-xl bg-brand-50 flex items-center justify-center">
                      <ShieldCheck className="h-5 w-5 text-brand-700" />
                    </div>
                    <div>
                      <p className="font-display font-bold text-lg">Verificador de cobertura</p>
                      <p className="text-xs text-slate-500">Toma 30 segundos · 100% privado</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Aseguradora
                    </label>
                    <select
                      value={insurance}
                      onChange={(e) => setInsurance(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none"
                    >
                      {insurances.map((i) => (
                        <option key={i.name}>{i.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Número de póliza
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="P-2024-XXXXXX"
                      value={policy}
                      onChange={(e) => setPolicy(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Servicio a verificar
                    </label>
                    <select className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none">
                      <option>Consulta de medicina general</option>
                      <option>Consulta especializada</option>
                      <option>Laboratorio</option>
                      <option>Ultrasonido</option>
                      <option>Hospitalización corta</option>
                    </select>
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center py-3.5">
                    Verificar cobertura
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <p className="text-[11px] text-slate-500 text-center">
                    Tus datos se procesan de forma segura y no se almacenan.
                  </p>
                </form>
              )}

              {step === "loading" && (
                <div className="py-16 text-center">
                  <Loader2 className="h-10 w-10 text-brand-700 animate-spin mx-auto" />
                  <p className="mt-4 font-semibold text-slate-900">Consultando con {insurance}...</p>
                  <p className="mt-1 text-sm text-slate-500">Esto toma menos de 2 segundos</p>
                </div>
              )}

              {step === "result" && (
                <div>
                  <div className="flex items-center gap-3 p-4 rounded-2xl bg-leaf-50 border border-leaf-200">
                    <div className="h-10 w-10 rounded-full bg-leaf-500 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-leaf-800">¡Cobertura activa!</p>
                      <p className="text-xs text-leaf-700">
                        Póliza válida hasta el 31/12/2026
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    {[
                      ["Consulta general", "Cubierto 100%", true],
                      ["Laboratorio básico", "Cubierto 80% · Copago $5", true],
                      ["Ultrasonido", "Requiere autorización previa", false],
                      ["Especialista", "Cubierto 100%", true],
                    ].map(([service, status, ok]) => (
                      <div
                        key={service as string}
                        className="flex items-center justify-between p-3 rounded-xl bg-slate-50"
                      >
                        <span className="text-sm font-medium text-slate-800">{service}</span>
                        <span
                          className={`text-xs font-semibold ${
                            ok ? "text-leaf-700" : "text-amber-700"
                          }`}
                        >
                          {status}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setStep("form")}
                      className="btn-outline text-sm py-2.5"
                    >
                      Verificar otra
                    </button>
                    <a href="/reservar" className="btn-primary text-sm py-2.5 justify-center">
                      Agendar cita
                    </a>
                  </div>

                  <p className="mt-4 text-[11px] text-slate-500 flex items-center gap-1.5">
                    <FileText className="h-3 w-3" />
                    Resultado generado en tiempo real (demo).
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
