"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, UserCircle2, CalendarPlus } from "lucide-react";
import Logo from "./Logo";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/servicios" },
  { label: "Sucursales", href: "/sucursales" },
  { label: "Doctores", href: "/doctores" },
  { label: "Promociones", href: "/promociones" },
  { label: "Blog", href: "/blog" },
  { label: "Contacto", href: "/contacto" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-all duration-300",
        scrolled
          ? "bg-white/85 backdrop-blur-md shadow-soft border-b border-slate-200/60"
          : "bg-white border-b border-slate-200/40"
      )}
    >
      <div className="container-x flex items-center justify-between h-[72px]">
        <Link href="/" aria-label="Inicio">
          <Logo />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-brand-700 transition-colors rounded-md"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Link
            href="/portal"
            className="flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-brand-700 px-3 py-2"
          >
            <UserCircle2 className="h-4 w-4" />
            Soy Portales
          </Link>
          <Link href="/reservar" className="btn-primary text-sm py-2.5">
            <CalendarPlus className="h-4 w-4" />
            Reservar cita
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 -mr-2 text-slate-700"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-slate-200 bg-white">
          <div className="container-x py-4 space-y-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-brand-50 hover:text-brand-700 rounded-lg"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 mt-3 border-t border-slate-200 grid grid-cols-2 gap-2">
              <Link
                href="/portal"
                onClick={() => setOpen(false)}
                className="btn-outline text-sm py-2.5"
              >
                Soy Portales
              </Link>
              <Link
                href="/reservar"
                onClick={() => setOpen(false)}
                className="btn-primary text-sm py-2.5"
              >
                Reservar cita
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
