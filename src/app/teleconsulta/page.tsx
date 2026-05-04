"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Video,
  Mic,
  MicOff,
  VideoOff,
  PhoneOff,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles,
  Stethoscope,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function TeleconsultaPage() {
  const [stage, setStage] = useState<"intro" | "queue" | "call">("intro");
  const [muted, setMuted] = useState(false);
  const [videoOff, setVideoOff] = useState(false);
  const [waitTime, setWaitTime] = useState(180);
  const [callDuration, setCallDuration] = useState(0);

  useEffect(() => {
    if (stage === "queue") {
      const t = setInterval(() => {
        setWaitTime((w) => {
          if (w <= 1) {
            setStage("call");
            return 0;
          }
          return w - 1;
        });
      }, 1000);
      return () => clearInterval(t);
    }
  }, [stage]);

  useEffect(() => {
    if (stage === "call") {
      const t = setInterval(() => setCallDuration((c) => c + 1), 1000);
      return () => clearInterval(t);
    }
  }, [stage]);

  const fmt = (s: number) => {
    const m = Math.floor(s / 60).toString().padStart(2, "0");
    const ss = (s % 60).toString().padStart(2, "0");
    return `${m}:${ss}`;
  };

  if (stage === "call") {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col">
        <div className="flex-1 grid md:grid-cols-4 p-4 gap-4">
          {/* Doctor video */}
          <div className="md:col-span-3 relative rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden flex items-center justify-center">
            <div className="text-center">
              <div className="h-32 w-32 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 mx-auto flex items-center justify-center text-4xl font-display font-bold">
                RM
              </div>
              <p className="mt-5 font-display font-bold text-2xl">Dr. Roberto Mendoza</p>
              <p className="text-slate-300">Medicina General</p>
              <div className="mt-3 inline-flex items-center gap-2 bg-leaf-500/20 px-3 py-1 rounded-full text-leaf-300 text-sm">
                <span className="h-2 w-2 rounded-full bg-leaf-400 animate-pulse" />
                En consulta · {fmt(callDuration)}
              </div>
            </div>

            {/* My video preview */}
            <div className="absolute bottom-4 right-4 w-32 md:w-48 aspect-video rounded-xl overflow-hidden bg-slate-700 ring-2 ring-white/10 flex items-center justify-center">
              {videoOff ? (
                <VideoOff className="h-8 w-8 text-slate-400" />
              ) : (
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-leaf-400 to-leaf-600 flex items-center justify-center font-bold">
                  MP
                </div>
              )}
              <span className="absolute bottom-1 left-2 text-[10px] font-semibold">Tú · María</span>
            </div>
          </div>

          {/* Side panel */}
          <div className="space-y-3">
            <div className="card bg-slate-900 border-slate-800 p-4 text-white">
              <p className="text-xs uppercase font-semibold text-slate-400 tracking-wider mb-2">
                Datos de la consulta
              </p>
              <p className="text-sm">
                <span className="text-slate-400">Tipo:</span> Teleconsulta general
              </p>
              <p className="text-sm">
                <span className="text-slate-400">Inicio:</span> {new Date().toLocaleTimeString("es-PA", { hour: "2-digit", minute: "2-digit" })}
              </p>
              <p className="text-sm">
                <span className="text-slate-400">Duración:</span> {fmt(callDuration)}
              </p>
            </div>

            <div className="card bg-slate-900 border-slate-800 p-4 text-white">
              <p className="text-xs uppercase font-semibold text-slate-400 tracking-wider mb-2 flex items-center gap-1.5">
                <Sparkles className="h-3 w-3" /> Notas en vivo (IA)
              </p>
              <p className="text-sm text-slate-200 leading-relaxed">
                Resumen automático generado al finalizar la consulta. Receta y referencias se envían a tu correo.
              </p>
            </div>

            <button className="w-full btn bg-white/10 hover:bg-white/20 text-white py-3">
              <MessageSquare className="h-4 w-4" /> Abrir chat
            </button>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-slate-900/80 backdrop-blur border-t border-slate-800 px-4 py-4 flex items-center justify-center gap-3">
          <button
            onClick={() => setMuted(!muted)}
            className={cn(
              "h-12 w-12 rounded-full flex items-center justify-center transition-colors",
              muted ? "bg-red-500 hover:bg-red-600" : "bg-white/10 hover:bg-white/20"
            )}
          >
            {muted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </button>
          <button
            onClick={() => setVideoOff(!videoOff)}
            className={cn(
              "h-12 w-12 rounded-full flex items-center justify-center transition-colors",
              videoOff ? "bg-red-500 hover:bg-red-600" : "bg-white/10 hover:bg-white/20"
            )}
          >
            {videoOff ? <VideoOff className="h-5 w-5" /> : <Video className="h-5 w-5" />}
          </button>
          <button
            onClick={() => setStage("intro")}
            className="h-12 px-6 rounded-full bg-red-500 hover:bg-red-600 flex items-center gap-2 font-semibold"
          >
            <PhoneOff className="h-5 w-5" />
            Finalizar consulta
          </button>
        </div>
      </div>
    );
  }

  if (stage === "queue") {
    return (
      <div className="min-h-[80vh] flex items-center justify-center py-20 bg-gradient-to-br from-brand-50 to-white">
        <div className="card p-10 max-w-md text-center">
          <div className="h-20 w-20 rounded-full bg-brand-100 mx-auto flex items-center justify-center relative">
            <span className="absolute inset-0 rounded-full bg-brand-300/40 animate-ping" />
            <Clock className="h-10 w-10 text-brand-700 relative" />
          </div>
          <h1 className="mt-6 font-display text-3xl font-bold">En sala de espera virtual</h1>
          <p className="mt-2 text-slate-600">
            Conectándote con el primer médico disponible.
          </p>

          <div className="mt-8 p-5 rounded-2xl bg-slate-50">
            <p className="text-xs uppercase font-semibold text-slate-500 tracking-wider">Tiempo estimado</p>
            <p className="font-display text-5xl font-bold text-brand-800 tabular-nums">{fmt(waitTime)}</p>
            <p className="text-xs text-slate-500 mt-1">Posición en la fila: 2</p>
          </div>

          <div className="mt-6 space-y-2 text-sm text-slate-600 text-left">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-leaf-600 shrink-0 mt-0.5" />
              <span>Cámara y micrófono verificados</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-leaf-600 shrink-0 mt-0.5" />
              <span>Conexión estable</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-leaf-600 shrink-0 mt-0.5" />
              <span>Datos personales completos</span>
            </div>
          </div>

          <button onClick={() => setStage("intro")} className="mt-6 text-sm text-slate-500 hover:underline">
            Cancelar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,#10b981,transparent_50%)]" />
        <div className="container-x relative max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-1.5 rounded-full text-sm mb-6">
            <span className="h-2 w-2 rounded-full bg-leaf-400 animate-pulse" />
            <span className="text-leaf-300 font-semibold">EN VIVO</span>
            <span className="text-blue-200">· 12 médicos disponibles ahora</span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight">
            Consulta médica por video,
            <br />
            <span className="text-leaf-400">desde donde estés.</span>
          </h1>
          <p className="mt-5 text-blue-100 text-lg max-w-2xl mx-auto">
            Conéctate con un médico certificado en menos de 15 minutos. Receta digital, certificado y referencia incluidas.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => {
                setWaitTime(180);
                setStage("queue");
              }}
              className="btn bg-leaf-500 hover:bg-leaf-600 text-white px-8 py-4 text-base font-semibold"
            >
              <Video className="h-5 w-5" /> Iniciar teleconsulta ahora
            </button>
            <Link
              href="/reservar?especialidad=teleconsultas"
              className="btn bg-white/10 hover:bg-white/20 text-white px-8 py-4 text-base font-semibold backdrop-blur"
            >
              Programar para más tarde
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x max-w-5xl">
          <h2 className="heading-2 text-center mb-12">¿Cómo funciona?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                n: 1,
                icon: Stethoscope,
                title: "Selecciona el motivo",
                text: "Elige entre consulta general, pediátrica o de seguimiento.",
              },
              {
                n: 2,
                icon: Clock,
                title: "Conéctate en minutos",
                text: "El primer médico disponible te llama. Sala de espera virtual con tiempo estimado.",
              },
              {
                n: 3,
                icon: ShieldCheck,
                title: "Recibe todo digital",
                text: "Receta, certificado de incapacidad y referencias por correo en minutos.",
              },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.n} className="card p-6 relative">
                  <span className="absolute -top-3 -left-3 h-9 w-9 rounded-full bg-brand-700 text-white font-bold flex items-center justify-center">
                    {s.n}
                  </span>
                  <Icon className="h-8 w-8 text-leaf-600" />
                  <h3 className="mt-4 font-display font-bold text-lg">{s.title}</h3>
                  <p className="mt-2 text-slate-600 text-sm">{s.text}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 card p-8 bg-leaf-50 border-leaf-100 text-center">
            <p className="text-sm text-slate-700">Costo de la teleconsulta</p>
            <p className="font-display text-5xl font-bold text-brand-800 mt-1">$25</p>
            <p className="text-xs text-slate-500 mt-1">
              Cubierto al 100% por la mayoría de seguros · Pago particular acepta tarjeta y Yappy
            </p>
            <button
              onClick={() => {
                setWaitTime(180);
                setStage("queue");
              }}
              className="btn-primary mt-5"
            >
              Iniciar consulta ahora <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
