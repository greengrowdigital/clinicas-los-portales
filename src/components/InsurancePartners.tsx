import { insurances } from "@/lib/data";

export default function InsurancePartners() {
  return (
    <section className="py-12 border-y border-slate-200 bg-white">
      <div className="container-x">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 mb-8">
          Aliados de seguros y red de cobertura
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4 items-center">
          {insurances.map((i) => (
            <div
              key={i.name}
              className="h-16 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-600 font-display font-bold text-sm hover:border-brand-300 hover:text-brand-700 transition-colors"
              title={i.name}
            >
              {i.logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
