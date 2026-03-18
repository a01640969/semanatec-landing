import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Productos | Landing Pastel",
  description: "Productos digitales con enfoque en productividad.",
};

export default function ProductosPage() {
  return (
    <div className="bg-white py-12">
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="surface-card grid gap-6 overflow-hidden rounded-3xl p-5 md:grid-cols-[1.2fr_1fr] md:items-center md:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Categoria</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-900">Productos</h1>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Herramientas listas para usar, con interfaces claras y procesos orientados a
              resultados.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/"
                className="rounded-full border border-rose-100 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm hover:bg-rose-50"
              >
                Volver al inicio
              </Link>
              <a
                href="#plataforma-web"
                className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-slate-700"
              >
                Ver subcategorias
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-rose-100 bg-rose-50">
            <Image src="/placeholders/carousel-1.svg" alt="Productos" fill className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 w-full max-w-6xl space-y-5 px-4 pb-4 sm:px-6 lg:px-8">
        <article id="plataforma-web" className="surface-card rounded-3xl p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-slate-900">Plataforma web</h2>
          <p className="mt-3 text-sm text-slate-600">
            Panel de control para operar procesos con visualizaciones claras y accionables.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            <li>Dashboards con metricas clave.</li>
            <li>Filtros personalizados por equipo.</li>
            <li>Reportes descargables para seguimiento.</li>
          </ul>
        </article>

        <article id="modulo-movil" className="surface-card rounded-3xl p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-slate-900">Modulo movil</h2>
          <p className="mt-3 text-sm text-slate-600">
            Experiencia adaptada para usuarios que trabajan desde cualquier dispositivo.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            <li>Vistas optimizadas para pantalla pequena.</li>
            <li>Alertas inteligentes por evento.</li>
            <li>Sincronizacion automatica en segundo plano.</li>
          </ul>
        </article>

        <article id="automatizaciones" className="surface-card rounded-3xl p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-slate-900">Automatizaciones</h2>
          <p className="mt-3 text-sm text-slate-600">
            Flujos repetitivos convertidos en procesos automaticos y auditables.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            <li>Reglas por evento y condiciones.</li>
            <li>Plantillas reutilizables por area.</li>
            <li>Bitacora de ejecucion y control.</li>
          </ul>
        </article>
      </section>
    </div>
  );
}
