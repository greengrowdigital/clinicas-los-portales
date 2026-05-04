import { stats } from "@/lib/data";

export default function StatsBar() {
  return (
    <section className="bg-brand-900 text-white">
      <div className="container-x py-10 md:py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {stats.map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <p className="font-display text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-br from-white to-leaf-300 bg-clip-text text-transparent">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-blue-100">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
