"use client";

import { useState } from "react";
import { Mail, CheckCircle2, ArrowRight } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setDone(true);
    setTimeout(() => {
      setDone(false);
      setEmail("");
    }, 4000);
  };

  return (
    <section className="py-16">
      <div className="container-x">
        <div className="rounded-3xl bg-gradient-to-br from-leaf-500 to-leaf-700 p-8 md:p-12 text-white relative overflow-hidden">
          <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="badge bg-white/15 text-white backdrop-blur mb-4">
                <Mail className="h-3 w-3" /> Newsletter de salud
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
                Consejos de salud cada semana, directo a tu bandeja.
              </h2>
              <p className="mt-3 text-leaf-50 text-base">
                Tips médicos, recordatorios estacionales y promociones exclusivas — sin spam, prometido.
              </p>
            </div>

            {!done ? (
              <form onSubmit={submit} className="flex gap-2 bg-white p-2 rounded-full shadow-lg">
                <input
                  type="email"
                  required
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-transparent px-4 py-2 text-slate-800 placeholder-slate-400 outline-none"
                />
                <button
                  type="submit"
                  className="btn bg-brand-800 hover:bg-brand-900 text-white px-5 py-2.5 font-semibold"
                >
                  Suscribir
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <div className="bg-white/15 backdrop-blur border border-white/20 rounded-2xl p-5 flex items-center gap-3">
                <CheckCircle2 className="h-8 w-8 text-white shrink-0" />
                <div>
                  <p className="font-semibold">¡Listo! Revisa tu correo.</p>
                  <p className="text-leaf-100 text-sm">
                    Te enviamos un email para confirmar tu suscripción.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
