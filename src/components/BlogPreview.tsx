import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import { blogPosts } from "@/lib/data";

function fmtDate(date: string) {
  return new Date(date).toLocaleDateString("es-PA", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function BlogPreview() {
  const posts = blogPosts.slice(0, 3);

  return (
    <section className="section">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="eyebrow">Desde el blog</span>
            <h2 className="heading-2">Información de salud confiable</h2>
            <p className="mt-4 text-slate-600 text-lg">
              Artículos escritos por nuestros médicos para que tomes mejores decisiones de salud.
            </p>
          </div>
          <Link href="/blog" className="btn-ghost text-brand-700 self-start whitespace-nowrap">
            Ver todos
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="card overflow-hidden group hover:-translate-y-1 transition-transform duration-300 flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 badge bg-white/95 backdrop-blur text-brand-800 font-semibold">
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
                <h3 className="mt-2 font-display font-bold text-lg text-slate-900 group-hover:text-brand-700 transition-colors line-clamp-2">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 line-clamp-2 flex-1">{p.excerpt}</p>
                <p className="mt-4 text-xs text-slate-500">Por {p.author}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
