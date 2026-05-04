import { Award, HeartHandshake, Clock4, Users } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "30 años de trayectoria",
    text: "Desde 1996 cuidando la salud de las familias panameñas con el más alto estándar profesional.",
  },
  {
    icon: Users,
    title: "+100 profesionales certificados",
    text: "Médicos generales, especialistas y subespecialistas con formación nacional e internacional.",
  },
  {
    icon: Clock4,
    title: "Disponibles 24/7",
    text: "Urgencias menores las 24 horas en El Dorado, Campo Lindbergh y Cerro Viento, todos los días.",
  },
  {
    icon: HeartHandshake,
    title: "Calidez en cada consulta",
    text: "No eres un número. Te recordamos, te llamamos por tu nombre y te escuchamos sin prisas.",
  },
];

export default function WhyUs() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="eyebrow">¿Por qué Los Portales?</span>
          <h2 className="heading-2">Salud con respaldo, cercanía y tecnología</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {reasons.map((r) => {
            const Icon = r.icon;
            return (
              <div
                key={r.title}
                className="relative p-6 rounded-2xl bg-white border border-slate-200 hover:border-leaf-300 hover:shadow-card transition-all overflow-hidden"
              >
                <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-leaf-50 group-hover:bg-leaf-100" />
                <div className="relative">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-brand-700 to-brand-900 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="mt-5 font-display font-bold text-lg text-slate-900">{r.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{r.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
