import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recursos | Landing Pastel",
  description: "Guias y referencias para implementar buenas practicas.",
};

export default function RecursosPage() {
  return (
    <div className="bg-white py-12">
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="surface-card grid gap-6 overflow-hidden rounded-3xl p-5 md:grid-cols-[1.2fr_1fr] md:items-center md:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Categoria</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-900">Recursos</h1>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Material para aprender, implementar y escalar procesos con una base documentada.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/"
                className="rounded-full border border-rose-100 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm hover:bg-rose-50"
              >
                Volver al inicio
              </Link>
              <a
                href="#guias"
                className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-slate-700"
              >
                Ver subcategorias
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-rose-100 bg-rose-50">
            <Image src="/placeholders/carousel-2.svg" alt="Recursos" fill className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 w-full max-w-6xl space-y-5 px-4 pb-4 sm:px-6 lg:px-8">
        <article id="guias" className="surface-card rounded-3xl p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-slate-900">Guias</h2>
          <p className="mt-3 text-sm text-slate-600">
            Documentacion paso a paso para equipos tecnicos y de negocio.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            <li>Checklist de inicio por proyecto.</li>
            <li>Arquitectura sugerida para despliegue.</li>
            <li>Matriz de roles y responsabilidades.</li>
          </ul>
        </article>

        <article id="casos-de-uso" className="surface-card rounded-3xl p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-slate-900">Casos de uso</h2>
          <p className="mt-3 text-sm text-slate-600">
            Escenarios reales para guiar decisiones y priorizar mejoras.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            <li>Ejemplos por industria y equipo.</li>
            <li>Metricas de comparacion antes y despues.</li>
            <li>Lecciones aprendidas y recomendaciones.</li>
          </ul>
        </article>

        <article id="biblioteca" className="surface-card rounded-3xl p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-slate-900">Biblioteca</h2>
          <p className="mt-3 text-sm text-slate-600">
            Repositorio central con activos visuales y plantillas reutilizables.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            <li>Iconos y elementos de interfaz.</li>
            <li>Recursos descargables para equipos.</li>
            <li>Versiones organizadas por fecha y uso.</li>
          </ul>
        </article>
      </section>
    </div>
  );
}
