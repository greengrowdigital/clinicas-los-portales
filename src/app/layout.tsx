import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EmergencyBar from "@/components/EmergencyBar";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ChatWidget from "@/components/ChatWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Clínicas Los Portales — Tu entrada a la salud · Panamá",
  description:
    "Atención médica integral 24/7 en Panamá. Medicina general, especialidades, laboratorio, urgencias menores, teleconsulta y hospitalización corta. 4 sucursales: El Dorado, Cerro Viento, Campo Lindbergh y San Francisco. Más de 30 años cuidando a tu familia.",
  keywords: [
    "clínica Panamá",
    "clínica 24 horas",
    "médico Panamá",
    "teleconsulta",
    "laboratorio clínico",
    "urgencias menores",
    "Los Portales",
  ],
  openGraph: {
    title: "Clínicas Los Portales — Tu entrada a la salud",
    description:
      "Más de 100 profesionales · 4 sucursales · Atención 24/7 · Reserva tu cita en línea.",
    type: "website",
    locale: "es_PA",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="font-sans bg-white text-slate-900 antialiased">
        <EmergencyBar />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
        <ChatWidget />
      </body>
    </html>
  );
}
