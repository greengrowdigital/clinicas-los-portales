import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog · Clínicas Los Portales",
};

function fmtDate(date: string) {
  return new Date(date).toLocaleDateString("es-PA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <div>
      <section className="bg-gradient-to-br from-brand-50 to-white py-16 md:py-20">
        <div className="container-x text-center max-w-3xl mx-auto">
          <span className="eyebrow">Blog de salud</span>
          <h1 className="heading-1 text-balance">
            Información médica que te empodera
          </h1>
          <p className="mt-5 text-lg text-slate-600">
            Artículos escritos por nuestros médicos. Educación, prevención y consejos prácticos.
          </p>
        </div>
      </section>

      <div className="container-x py-12">
        {/* Featured */}
        <Link
          href={`/blog/${featured.slug}`}
          className="card overflow-hidden grid lg:grid-cols-2 gap-0 mb-10 group"
        >
          <div className="relative aspect-[16/10] lg:aspect-auto bg-slate-200">
            <Image
              src={featured.image}
              alt={featured.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <span className="absolute top-4 left-4 badge bg-leaf-500 text-white">Destacado</span>
          </div>
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <span className="badge-brand w-fit mb-4">{featured.category}</span>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 group-hover:text-brand-700 transition-colors">
              {featured.title}
            </h2>
            <p className="mt-3 text-slate-600">{featured.excerpt}</p>
            <div className="mt-5 flex items-center gap-4 text-xs text-slate-500">
              <span>{fmtDate(featured.date)}</span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" /> {featured.readTime}
              </span>
              <span>Por {featured.author}</span>
            </div>
            <span className="mt-6 inline-flex items-center text-sm font-semibold text-brand-700">
              Leer artículo <ArrowRight className="h-4 w-4 ml-1" />
            </span>
          </div>
        </Link>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-5">
          {rest.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="card overflow-hidden group hover:-translate-y-1 transition-transform duration-300 flex flex-col"
            >
              <div className="relative aspect-[16/10] bg-slate-200">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 badge bg-white/95 backdrop-blur text-brand-800">
                  {p.category}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span>{fmtDate(p.date)}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {p.readTime}
                  </span>
                </div>
                <h3 className="mt-2 font-display font-bold text-lg text-slate-900 group-hover:text-brand-700 transition-colors">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 line-clamp-2 flex-1">{p.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
