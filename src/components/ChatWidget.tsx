"use client";

import { useState, useRef, useEffect } from "react";
import { Bot, Send, Sparkles, X } from "lucide-react";

type Msg = { role: "bot" | "user"; text: string };

const quickReplies = [
  "¿Tienen consultas hoy?",
  "Quiero verificar mi seguro",
  "¿Cuánto cuesta una teleconsulta?",
  "Agendar pediatra",
];

const botResponses: Record<string, string> = {
  default:
    "Te puedo ayudar con: agendar citas, verificar disponibilidad, consultar precios o conectarte con un asesor humano. ¿Qué necesitas?",
  cita: "¡Claro! Tengo disponibilidad hoy a las 3:30 PM en El Dorado y mañana a las 9:00 AM en San Francisco. ¿Cuál te conviene?",
  seguro:
    "Trabajamos con Pan American Life, Mapfre, Assa, Acerta, Nacional de Seguros y otros. ¿Cuál es el tuyo?",
  precio:
    "Una teleconsulta tiene un costo de $25. La consulta presencial general $35. Las especialidades varían entre $45-$80. ¿Quieres agendar?",
  pediatra:
    "Perfecto, la Dra. Carmen Vásquez tiene cita disponible mañana 10:00 AM en San Francisco. ¿Te la reservo?",
};

function botReply(input: string): string {
  const t = input.toLowerCase();
  if (/cita|agend|hoy|disponib/.test(t)) return botResponses.cita;
  if (/seguro|cobertura/.test(t)) return botResponses.seguro;
  if (/precio|cost|cuánto|cuanto/.test(t)) return botResponses.precio;
  if (/pediatr|niñ/.test(t)) return botResponses.pediatra;
  return botResponses.default;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "bot",
      text: "¡Hola! Soy Dr. Asistente, el bot de Los Portales 🤖 ¿En qué te puedo ayudar?",
    },
  ]);
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { role: "bot", text: botReply(text) }]);
      setTyping(false);
    }, 900);
  };

  return (
    <>
      {open && (
        <div className="fixed bottom-5 left-5 z-50 w-[calc(100%-2.5rem)] sm:w-[380px] h-[540px] rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col animate-fade-up">
          <div className="bg-gradient-to-br from-brand-700 to-brand-900 p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-white/15 flex items-center justify-center">
              <Bot className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-white flex items-center gap-1.5">
                Dr. Asistente
                <Sparkles className="h-3.5 w-3.5 text-leaf-300" />
              </p>
              <p className="text-white/80 text-xs">Asistente médico virtual · IA</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-white/80 hover:text-white"
              aria-label="Cerrar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 text-sm rounded-2xl ${
                    m.role === "user"
                      ? "bg-brand-700 text-white rounded-br-sm"
                      : "bg-white text-slate-800 shadow-sm rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-white px-3.5 py-3 rounded-2xl shadow-sm flex gap-1">
                  <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce" />
                  <span
                    className="h-2 w-2 rounded-full bg-slate-400 animate-bounce"
                    style={{ animationDelay: "0.15s" }}
                  />
                  <span
                    className="h-2 w-2 rounded-full bg-slate-400 animate-bounce"
                    style={{ animationDelay: "0.3s" }}
                  />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {messages.length <= 2 && (
            <div className="px-4 pt-2 pb-1 flex flex-wrap gap-1.5 bg-slate-50 border-t border-slate-200">
              {quickReplies.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="text-xs px-3 py-1.5 rounded-full bg-white border border-slate-200 hover:border-brand-500 hover:text-brand-700 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="border-t border-slate-200 p-3 bg-white flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu mensaje..."
              className="flex-1 text-sm px-3 py-2 rounded-full bg-slate-100 border-0 focus:ring-2 focus:ring-brand-500 outline-none"
            />
            <button
              type="submit"
              className="h-9 w-9 rounded-full bg-brand-700 hover:bg-brand-800 text-white flex items-center justify-center transition-colors"
              aria-label="Enviar"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-5 left-5 z-50 h-14 px-5 rounded-full bg-white hover:bg-slate-50 shadow-xl border border-slate-200 flex items-center gap-2 text-slate-800 font-medium transition-transform hover:scale-105"
          aria-label="Abrir chat"
        >
          <span className="relative flex h-9 w-9 rounded-full bg-gradient-to-br from-brand-700 to-brand-900 items-center justify-center">
            <Bot className="h-5 w-5 text-white" />
            <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-leaf-500 border-2 border-white" />
          </span>
          <span className="hidden sm:inline">Chatea con Dr. Asistente</span>
        </button>
      )}
    </>
  );
}
