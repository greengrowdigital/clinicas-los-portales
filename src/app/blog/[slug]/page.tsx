import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowLeft, Share2 } from "lucide-react";
import { blogPosts } from "@/lib/data";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const date = new Date(post.date).toLocaleDateString("es-PA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article>
      <div className="container-x max-w-3xl py-12 md:py-16">
        <Link href="/blog" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-brand-700 mb-6">
          <ArrowLeft className="h-4 w-4" /> Volver al blog
        </Link>

        <span className="badge-brand mb-4">{post.category}</span>
        <h1 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight text-balance">
          {post.title}
        </h1>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
          <span>Por <span className="font-semibold text-slate-900">{post.author}</span></span>
          <span>{date}</span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {post.readTime} de lectura
          </span>
          <button className="ml-auto inline-flex items-center gap-1.5 text-brand-700 hover:underline">
            <Share2 className="h-4 w-4" /> Compartir
          </button>
        </div>

        <div className="mt-8 relative aspect-[16/9] rounded-2xl overflow-hidden bg-slate-200">
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 800px"
            className="object-cover"
          />
        </div>

        <div className="mt-10 max-w-none">
          <p className="text-xl text-slate-700 leading-relaxed font-medium">
            {post.excerpt}
          </p>

          <h2 className="font-display text-2xl font-bold mt-10 mb-3 text-slate-900">¿Por qué importa?</h2>
          <p className="text-slate-700 leading-relaxed">
            En Clínicas Los Portales creemos que la información clara es el primer paso para tomar mejores decisiones de salud. Llevamos más de 30 años atendiendo familias panameñas y conocemos las preguntas que más se repiten en consulta.
          </p>

          <h2 className="font-display text-2xl font-bold mt-8 mb-3 text-slate-900">Lo que debes saber</h2>
          <ul className="space-y-2 text-slate-700">
            <li>Las decisiones informadas reducen complicaciones y costos a largo plazo.</li>
            <li>Acudir a controles preventivos es más efectivo que tratar enfermedades avanzadas.</li>
            <li>Tu médico de cabecera puede coordinar todo tu cuidado entre especialidades.</li>
          </ul>

          <h2 className="font-display text-2xl font-bold mt-8 mb-3 text-slate-900">¿Cómo te ayudamos?</h2>
          <p className="text-slate-700 leading-relaxed">
            Si tienes dudas o quieres una evaluación profesional, agenda una cita con nuestros médicos. Estamos en 4 sucursales en Ciudad de Panamá y atendemos también por teleconsulta.
          </p>
        </div>

        <div className="mt-12 p-6 rounded-2xl bg-brand-50 border border-brand-100 text-center">
          <p className="font-display text-lg font-bold text-slate-900">
            ¿Listo para una consulta con un especialista?
          </p>
          <Link href="/reservar" className="btn-primary mt-4">
            Reservar cita ahora
          </Link>
        </div>
      </div>
    </article>
  );
}
