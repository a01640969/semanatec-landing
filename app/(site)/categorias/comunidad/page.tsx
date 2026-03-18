import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Comunidad | Landing Pastel",
  description: "Eventos, foro y mentorias para crecer en comunidad.",
};

export default function ComunidadPage() {
  return (
    <div className="bg-white py-12">
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="surface-card grid gap-6 overflow-hidden rounded-3xl p-5 md:grid-cols-[1.2fr_1fr] md:items-center md:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Categoria</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-900">Comunidad</h1>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Espacios colaborativos para compartir avances, resolver dudas y conectar con expertos.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/"
                className="rounded-full border border-rose-100 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm hover:bg-rose-50"
              >
                Volver al inicio
              </Link>
              <a
                href="#eventos"
                className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-slate-700"
              >
                Ver subcategorias
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-rose-100 bg-rose-50">
            <Image src="/placeholders/carousel-3.svg" alt="Comunidad" fill className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 w-full max-w-6xl space-y-5 px-4 pb-4 sm:px-6 lg:px-8">
        <article id="eventos" className="surface-card rounded-3xl p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-slate-900">Eventos</h2>
          <p className="mt-3 text-sm text-slate-600">
            Sesiones virtuales y presenciales para aprendizaje y networking.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            <li>Calendario mensual con sesiones tematicas.</li>
            <li>Ponentes invitados con experiencia practica.</li>
            <li>Espacios de networking guiado.</li>
          </ul>
        </article>

        <article id="foro" className="surface-card rounded-3xl p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-slate-900">Foro</h2>
          <p className="mt-3 text-sm text-slate-600">
            Conversaciones por tema para resolver dudas de forma colaborativa.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            <li>Moderacion activa y curacion de contenido.</li>
            <li>Respuestas destacadas por utilidad.</li>
            <li>Etiquetas para ordenar temas y contexto.</li>
          </ul>
        </article>

        <article id="mentorias" className="surface-card rounded-3xl p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-slate-900">Mentorias</h2>
          <p className="mt-3 text-sm text-slate-600">
            Acompanamiento personalizado para equipos en etapa de crecimiento.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            <li>Sesiones 1 a 1 con objetivos claros.</li>
            <li>Plan de trabajo trimestral.</li>
            <li>Seguimiento con bitacora de progreso.</li>
          </ul>
        </article>
      </section>
    </div>
  );
}
