"use client";

import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";

export default function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 1500);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;

  const message = encodeURIComponent(
    "Hola! Vi su sitio web y me gustaría agendar una cita."
  );
  const link = `https://wa.me/50762978518?text=${message}`;

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-5 z-50 w-[calc(100%-2.5rem)] sm:w-[340px] rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden animate-fade-up">
          <div className="bg-[#25D366] p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-white" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="font-semibold text-white">Clínicas Los Portales</p>
              <p className="text-white/90 text-xs flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                Respondemos en minutos
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-white/80 hover:text-white"
              aria-label="Cerrar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="p-4 bg-slate-50">
            <div className="bg-white rounded-xl p-3 text-sm text-slate-700 shadow-sm max-w-[85%]">
              ¡Hola! Soy del equipo de Los Portales. ¿En qué te puedo ayudar hoy?
            </div>
          </div>
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="block bg-[#25D366] hover:bg-[#1fb855] text-white text-center py-3 font-semibold transition-colors"
          >
            Iniciar conversación
          </a>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-5 right-5 z-50 h-14 w-14 rounded-full bg-[#25D366] hover:bg-[#1fb855] shadow-lg shadow-[#25D366]/40 flex items-center justify-center text-white transition-transform hover:scale-105"
        aria-label="WhatsApp"
      >
        {open ? (
          <X className="h-6 w-6" />
        ) : (
          <>
            <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-50 animate-ping" />
            <MessageCircle className="h-6 w-6 relative" />
          </>
        )}
      </button>
    </>
  );
}
