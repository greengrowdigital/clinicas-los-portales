"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  MapPin,
  Star,
  Stethoscope,
  Clock,
  User,
  Mail,
  Phone,
  ShieldCheck,
  PartyPopper,
  Home,
} from "lucide-react";
import { services, sucursales, doctors, timeSlots, insurances } from "@/lib/data";
import { cn } from "@/lib/utils";

type Step = 1 | 2 | 3 | 4 | 5;

export default function ReservarPage() {
  const [step, setStep] = useState<Step>(1);
  const [data, setData] = useState({
    specialty: services[0].slug,
    sucursal: sucursales[0].slug,
    doctorId: "",
    date: "",
    time: "",
    name: "",
    email: "",
    phone: "",
    insurance: insurances[0].name,
    notes: "",
  });

  const update = (k: keyof typeof data, v: string) => setData({ ...data, [k]: v });
  const next = () => setStep((s) => (s < 5 ? ((s + 1) as Step) : s));
  const prev = () => setStep((s) => (s > 1 ? ((s - 1) as Step) : s));

  const filteredDoctors = doctors.filter((d) =>
    d.specialty.toLowerCase().includes(
      services.find((s) => s.slug === data.specialty)?.name.toLowerCase().split(" ")[0] || ""
    )
  );
  const availableDoctors = filteredDoctors.length > 0 ? filteredDoctors : doctors.slice(0, 3);

  const todayISO = new Date().toISOString().split("T")[0];

  // Generate next 7 days for visual date picker
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      iso: d.toISOString().split("T")[0],
      day: d.getDate(),
      weekday: d.toLocaleDateString("es-PA", { weekday: "short" }),
      month: d.toLocaleDateString("es-PA", { month: "short" }),
    };
  });

  const selectedSucursal = sucursales.find((s) => s.slug === data.sucursal);
  const selectedService = services.find((s) => s.slug === data.specialty);
  const selectedDoctor = doctors.find((d) => d.id === data.doctorId);

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50/50 to-white py-10 md:py-16">
      <div className="container-x max-w-4xl">
        <div className="mb-6">
          <Link href="/" className="text-sm text-slate-500 hover:text-brand-700 inline-flex items-center gap-1">
            <Home className="h-3.5 w-3.5" /> Inicio · <span>Reservar cita</span>
          </Link>
          <h1 className="heading-2 mt-2">Reservar cita médica</h1>
          <p className="mt-2 text-slate-600">Completa los pasos para confirmar tu cita en línea.</p>
        </div>

        {/* Stepper */}
        <div className="mb-8 flex items-center gap-2 overflow-x-auto pb-2">
          {[
            { n: 1, label: "Especialidad" },
            { n: 2, label: "Sucursal" },
            { n: 3, label: "Doctor" },
            { n: 4, label: "Fecha y hora" },
            { n: 5, label: "Confirmar" },
          ].map((s, i) => (
            <div key={s.n} className="flex items-center gap-2 shrink-0">
              <div
                className={cn(
                  "h-9 w-9 rounded-full flex items-center justify-center font-bold text-sm transition-colors",
                  step >= (s.n as Step)
                    ? "bg-brand-700 text-white"
                    : "bg-slate-200 text-slate-500"
                )}
              >
                {step > (s.n as Step) ? <CheckCircle2 className="h-5 w-5" /> : s.n}
              </div>
              <span
                className={cn(
                  "text-sm font-medium hidden md:inline",
                  step >= (s.n as Step) ? "text-slate-900" : "text-slate-500"
                )}
              >
                {s.label}
              </span>
              {i < 4 && (
                <ChevronRight
                  className={cn("h-4 w-4 mx-1", step > (s.n as Step) ? "text-brand-700" : "text-slate-300")}
                />
              )}
            </div>
          ))}
        </div>

        <div className="card p-6 md:p-10">
          {step === 1 && (
            <div>
              <h2 className="font-display text-2xl font-bold mb-1">¿Qué tipo de consulta necesitas?</h2>
              <p className="text-slate-600 text-sm mb-6">Selecciona la especialidad o servicio.</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {services.map((s) => {
                  const Icon = s.icon;
                  const active = data.specialty === s.slug;
                  return (
                    <button
                      key={s.slug}
                      onClick={() => update("specialty", s.slug)}
                      className={cn(
                        "p-4 rounded-2xl border-2 text-left transition-all",
                        active
                          ? "border-brand-700 bg-brand-50"
                          : "border-slate-200 hover:border-brand-300"
                      )}
                    >
                      <Icon className={cn("h-5 w-5 mb-2", active ? "text-brand-700" : "text-slate-500")} />
                      <p className="font-semibold text-sm text-slate-900">{s.name}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="font-display text-2xl font-bold mb-1">¿Cuál sucursal te queda mejor?</h2>
              <p className="text-slate-600 text-sm mb-6">Tenemos 4 ubicaciones en Ciudad de Panamá.</p>
              <div className="grid md:grid-cols-2 gap-3">
                {sucursales.map((s) => {
                  const active = data.sucursal === s.slug;
                  return (
                    <button
                      key={s.slug}
                      onClick={() => update("sucursal", s.slug)}
                      className={cn(
                        "p-5 rounded-2xl border-2 text-left transition-all flex items-start gap-4",
                        active ? "border-brand-700 bg-brand-50" : "border-slate-200 hover:border-brand-300"
                      )}
                    >
                      <div
                        className={cn(
                          "h-11 w-11 rounded-xl flex items-center justify-center shrink-0",
                          active ? "bg-brand-700 text-white" : "bg-slate-100 text-slate-500"
                        )}
                      >
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-display font-bold text-base">{s.name}</p>
                        <p className="text-xs text-slate-600 mt-0.5">{s.address}</p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {s.hasUrgencias && <span className="badge-leaf">24h</span>}
                          {s.hasLab && <span className="badge-leaf">Lab</span>}
                          {s.hasUltrasonido && <span className="badge-leaf">Ultrasonido</span>}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="font-display text-2xl font-bold mb-1">Elige tu doctor</h2>
              <p className="text-slate-600 text-sm mb-6">
                Doctores disponibles para {selectedService?.name} en {selectedSucursal?.name}.
              </p>
              <div className="grid md:grid-cols-2 gap-3">
                {availableDoctors.map((d) => {
                  const active = data.doctorId === d.id;
                  return (
                    <button
                      key={d.id}
                      onClick={() => update("doctorId", d.id)}
                      className={cn(
                        "p-4 rounded-2xl border-2 text-left transition-all flex items-center gap-4",
                        active ? "border-brand-700 bg-brand-50" : "border-slate-200 hover:border-brand-300"
                      )}
                    >
                      <div className="relative h-16 w-16 rounded-xl overflow-hidden bg-slate-200 shrink-0">
                        <Image src={d.image} alt={d.name} fill sizes="64px" className="object-cover" />
                      </div>
                      <div className="flex-1">
                        <p className="font-display font-bold text-base text-slate-900">{d.name}</p>
                        <p className="text-xs text-brand-700 font-medium">{d.specialty}</p>
                        <div className="mt-1.5 flex items-center gap-1 text-xs text-slate-600">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          <span className="font-semibold">{d.rating}</span>
                          <span className="text-slate-400">·</span>
                          <span>{d.experience} años exp.</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
                <button
                  onClick={() => update("doctorId", "any")}
                  className={cn(
                    "p-4 rounded-2xl border-2 border-dashed text-left transition-all flex items-center gap-4",
                    data.doctorId === "any"
                      ? "border-brand-700 bg-brand-50"
                      : "border-slate-300 hover:border-brand-300"
                  )}
                >
                  <div className="h-16 w-16 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                    <Stethoscope className="h-7 w-7 text-slate-500" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-base">Cualquier doctor disponible</p>
                    <p className="text-xs text-slate-600 mt-0.5">Te asignamos el primero disponible</p>
                  </div>
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 className="font-display text-2xl font-bold mb-1">Selecciona fecha y hora</h2>
              <p className="text-slate-600 text-sm mb-6">Disponibilidad en tiempo real.</p>

              <p className="text-xs font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" /> Próximos 7 días
              </p>
              <div className="grid grid-cols-7 gap-2 mb-6">
                {days.map((d) => {
                  const active = data.date === d.iso;
                  return (
                    <button
                      key={d.iso}
                      onClick={() => update("date", d.iso)}
                      className={cn(
                        "p-2.5 rounded-xl border-2 text-center transition-all",
                        active
                          ? "border-brand-700 bg-brand-700 text-white"
                          : "border-slate-200 hover:border-brand-300 bg-white"
                      )}
                    >
                      <p className={cn("text-[10px] uppercase font-semibold", active ? "text-blue-100" : "text-slate-500")}>
                        {d.weekday.slice(0, 3)}
                      </p>
                      <p className={cn("font-display font-bold text-lg", active ? "text-white" : "text-slate-900")}>
                        {d.day}
                      </p>
                      <p className={cn("text-[10px]", active ? "text-blue-100" : "text-slate-500")}>{d.month}</p>
                    </button>
                  );
                })}
              </div>

              <input
                type="date"
                min={todayISO}
                value={data.date}
                onChange={(e) => update("date", e.target.value)}
                className="w-full mb-6 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-medium focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none"
              />

              <p className="text-xs font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
                <Clock className="h-4 w-4" /> Horarios disponibles
              </p>
              <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
                {timeSlots.map((t) => {
                  const active = data.time === t;
                  const taken = ["09:30", "14:00"].includes(t);
                  return (
                    <button
                      key={t}
                      disabled={taken}
                      onClick={() => update("time", t)}
                      className={cn(
                        "py-2.5 rounded-xl text-sm font-semibold transition-all",
                        taken
                          ? "bg-slate-100 text-slate-400 line-through cursor-not-allowed"
                          : active
                          ? "bg-brand-700 text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-brand-100"
                      )}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 5 && (
            <ConfirmStep
              data={data}
              update={update}
              service={selectedService?.name || ""}
              sucursal={selectedSucursal?.name || ""}
              doctor={selectedDoctor?.name || "Cualquier doctor disponible"}
            />
          )}

          {/* Navigation */}
          {step < 5 && (
            <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={prev}
                disabled={step === 1}
                className="btn-ghost disabled:opacity-30"
              >
                <ChevronLeft className="h-4 w-4" />
                Atrás
              </button>
              <button
                onClick={next}
                disabled={
                  (step === 3 && !data.doctorId) ||
                  (step === 4 && (!data.date || !data.time))
                }
                className="btn-primary"
              >
                Continuar
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ConfirmStep({
  data,
  update,
  service,
  sucursal,
  doctor,
}: {
  data: any;
  update: (k: any, v: string) => void;
  service: string;
  sucursal: string;
  doctor: string;
}) {
  const [submitted, setSubmitted] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-8">
        <div className="inline-flex h-20 w-20 rounded-full bg-leaf-100 items-center justify-center mb-5">
          <PartyPopper className="h-10 w-10 text-leaf-600" />
        </div>
        <h2 className="font-display text-3xl font-bold text-slate-900">¡Cita confirmada!</h2>
        <p className="mt-2 text-slate-600">
          Te enviamos los detalles a <span className="font-semibold text-slate-900">{data.email}</span>
        </p>

        <div className="mt-8 max-w-md mx-auto card bg-leaf-50 border-leaf-200 p-6 text-left">
          <p className="text-xs uppercase font-semibold text-leaf-700 tracking-wider">Detalles de tu cita</p>
          <div className="mt-3 space-y-2.5 text-sm">
            <p><span className="text-slate-500">Servicio:</span> <span className="font-semibold">{service}</span></p>
            <p><span className="text-slate-500">Doctor:</span> <span className="font-semibold">{doctor}</span></p>
            <p><span className="text-slate-500">Sucursal:</span> <span className="font-semibold">{sucursal}</span></p>
            <p><span className="text-slate-500">Fecha:</span> <span className="font-semibold">{data.date} a las {data.time}</span></p>
            <p><span className="text-slate-500">Código:</span> <span className="font-mono font-bold text-brand-700">LP-{Math.floor(Math.random() * 99999)}</span></p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-outline">
            Volver al inicio
          </Link>
          <Link href="/portal" className="btn-primary">
            Ver mis citas en el portal
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit}>
      <h2 className="font-display text-2xl font-bold mb-1">Confirma tus datos</h2>
      <p className="text-slate-600 text-sm mb-6">Necesitamos esta información para tu cita.</p>

      <div className="rounded-2xl bg-brand-50 border border-brand-100 p-5 mb-6">
        <p className="text-xs uppercase font-semibold text-brand-800 tracking-wider mb-3">Resumen</p>
        <div className="space-y-1.5 text-sm">
          <p><span className="text-slate-500">Servicio:</span> <span className="font-semibold">{service}</span></p>
          <p><span className="text-slate-500">Doctor:</span> <span className="font-semibold">{doctor}</span></p>
          <p><span className="text-slate-500">Sucursal:</span> <span className="font-semibold">{sucursal}</span></p>
          <p><span className="text-slate-500">Fecha:</span> <span className="font-semibold">{data.date} {data.time}</span></p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Nombre completo" icon={User}>
          <input
            type="text"
            required
            placeholder="María Pérez"
            value={data.name}
            onChange={(e) => update("name", e.target.value)}
            className="w-full bg-transparent outline-none text-sm"
          />
        </Field>
        <Field label="Email" icon={Mail}>
          <input
            type="email"
            required
            placeholder="tu@email.com"
            value={data.email}
            onChange={(e) => update("email", e.target.value)}
            className="w-full bg-transparent outline-none text-sm"
          />
        </Field>
        <Field label="Teléfono" icon={Phone}>
          <input
            type="tel"
            required
            placeholder="(+507) 6000-0000"
            value={data.phone}
            onChange={(e) => update("phone", e.target.value)}
            className="w-full bg-transparent outline-none text-sm"
          />
        </Field>
        <Field label="Aseguradora (opcional)" icon={ShieldCheck}>
          <select
            value={data.insurance}
            onChange={(e) => update("insurance", e.target.value)}
            className="w-full bg-transparent outline-none text-sm"
          >
            <option value="">Pago particular</option>
            {insurances.map((i) => (
              <option key={i.name}>{i.name}</option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-4">
        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
          Motivo de consulta (opcional)
        </label>
        <textarea
          rows={3}
          placeholder="Describe brevemente el motivo..."
          value={data.notes}
          onChange={(e) => update("notes", e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none resize-none"
        />
      </div>

      <button type="submit" className="btn-primary w-full justify-center mt-6 py-3.5">
        Confirmar cita
      </button>

      <p className="text-[11px] text-slate-500 text-center mt-3">
        Al confirmar aceptas nuestra política de privacidad. Recibirás un recordatorio 24h antes.
      </p>
    </form>
  );
}

function Field({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon: any;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-700 mb-1.5">{label}</label>
      <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2.5 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
        <Icon className="h-4 w-4 text-slate-400 shrink-0" />
        {children}
      </div>
    </div>
  );
}
