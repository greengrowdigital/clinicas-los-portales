"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, Facebook, Instagram, Twitter } from "lucide-react";
import { sucursales } from "@/lib/data";

export default function ContactoPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Consulta general",
    message: "",
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <section className="bg-gradient-to-br from-brand-50 to-white py-16 md:py-20">
        <div className="container-x text-center max-w-3xl mx-auto">
          <span className="eyebrow">Contáctenos</span>
          <h1 className="heading-1 text-balance">Estamos para ayudarte</h1>
          <p className="mt-5 text-lg text-slate-600">
            Escríbenos, llámanos o pásate por cualquiera de nuestras 4 sucursales.
          </p>
        </div>
      </section>

      <div className="container-x py-12 grid lg:grid-cols-5 gap-8">
        {/* Form */}
        <div className="lg:col-span-3">
          <div className="card p-6 md:p-8">
            <h2 className="heading-3">Envíanos un mensaje</h2>
            <p className="mt-2 text-slate-600 text-sm">
              Te respondemos en menos de 4 horas en horario laboral.
            </p>

            {submitted ? (
              <div className="mt-8 p-6 rounded-2xl bg-leaf-50 border border-leaf-200 text-center">
                <CheckCircle2 className="h-12 w-12 text-leaf-600 mx-auto" />
                <p className="mt-3 font-display font-bold text-xl text-slate-900">¡Mensaje enviado!</p>
                <p className="mt-2 text-slate-600">
                  Hemos recibido tu mensaje. Te contactaremos pronto al correo o teléfono que indicaste.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      subject: "Consulta general",
                      message: "",
                    });
                  }}
                  className="mt-5 text-brand-700 font-semibold text-sm hover:underline"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-6 grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Nombre completo</label>
                  <input
                    type="text"
                    required
                    placeholder="María Pérez"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="tu@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Teléfono</label>
                  <input
                    type="tel"
                    placeholder="(+507) 6000-0000"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Asunto</label>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-medium focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none"
                  >
                    <option>Consulta general</option>
                    <option>Reservar cita</option>
                    <option>Información sobre seguros</option>
                    <option>Empresas y convenios</option>
                    <option>Reclamos y sugerencias</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Mensaje</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Cuéntanos cómo podemos ayudarte..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none resize-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <button type="submit" className="btn-primary w-full justify-center py-3.5">
                    <Send className="h-4 w-4" />
                    Enviar mensaje
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="lg:col-span-2 space-y-4">
          <div className="card p-6">
            <h3 className="font-display font-bold text-lg text-slate-900">Contacto directo</h3>
            <div className="mt-4 space-y-4">
              <a
                href="tel:+5076297-8518"
                className="flex items-center gap-3 hover:text-brand-700 transition-colors"
              >
                <div className="h-10 w-10 rounded-xl bg-brand-50 flex items-center justify-center">
                  <Phone className="h-5 w-5 text-brand-700" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">WhatsApp / Llamadas</p>
                  <p className="font-semibold text-slate-900">(+507) 6297-8518</p>
                </div>
              </a>
              <a
                href="mailto:info@clinicaslosportales.com"
                className="flex items-center gap-3 hover:text-brand-700 transition-colors"
              >
                <div className="h-10 w-10 rounded-xl bg-brand-50 flex items-center justify-center">
                  <Mail className="h-5 w-5 text-brand-700" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Correo</p>
                  <p className="font-semibold text-slate-900 text-sm">info@clinicaslosportales.com</p>
                </div>
              </a>
            </div>

            <div className="mt-5 pt-5 border-t border-slate-100">
              <p className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-3">
                Síguenos
              </p>
              <div className="flex gap-2">
                <a href="#" className="h-9 w-9 rounded-full bg-slate-100 hover:bg-brand-100 flex items-center justify-center text-slate-700 hover:text-brand-700 transition-colors">
                  <Facebook className="h-4 w-4" />
                </a>
                <a href="#" className="h-9 w-9 rounded-full bg-slate-100 hover:bg-brand-100 flex items-center justify-center text-slate-700 hover:text-brand-700 transition-colors">
                  <Instagram className="h-4 w-4" />
                </a>
                <a href="#" className="h-9 w-9 rounded-full bg-slate-100 hover:bg-brand-100 flex items-center justify-center text-slate-700 hover:text-brand-700 transition-colors">
                  <Twitter className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-display font-bold text-lg text-slate-900">Sucursales</h3>
            <ul className="mt-4 space-y-3">
              {sucursales.map((s) => (
                <li key={s.slug} className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-lg bg-leaf-50 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="h-4 w-4 text-leaf-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">{s.name}</p>
                    <p className="text-xs text-slate-500">{s.phones[0]}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
