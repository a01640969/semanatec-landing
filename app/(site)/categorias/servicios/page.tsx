import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Servicios | Landing Pastel",
  description: "Servicios de consultoria, implementacion y soporte.",
};

export default function ServiciosPage() {
  return (
    <div className="bg-white py-12">
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="surface-card grid gap-6 overflow-hidden rounded-3xl p-5 md:grid-cols-[1.2fr_1fr] md:items-center md:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Categoria</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-900">Servicios</h1>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Soluciones pensadas para equipos que buscan mejorar su operacion digital con procesos
              claros y soporte continuo.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/"
                className="rounded-full border border-rose-100 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm hover:bg-rose-50"
              >
                Volver al inicio
              </Link>
              <a
                href="#consultoria"
                className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-slate-700"
              >
                Ver subcategorias
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-rose-100 bg-rose-50">
            <Image src="/placeholders/section-two.svg" alt="Servicios" fill className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 w-full max-w-6xl space-y-5 px-4 pb-4 sm:px-6 lg:px-8">
        <article id="consultoria" className="surface-card rounded-3xl p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-slate-900">Consultoria</h2>
          <p className="mt-3 text-sm text-slate-600">
            Acompanamiento estrategico para definir prioridades y objetivos del proyecto.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            <li>Diagnostico inicial del estado actual.</li>
            <li>Mapa de oportunidades por impacto y esfuerzo.</li>
            <li>Plan de accion por etapas con indicadores.</li>
          </ul>
        </article>

        <article id="implementacion" className="surface-card rounded-3xl p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-slate-900">Implementacion</h2>
          <p className="mt-3 text-sm text-slate-600">
            Ejecucion tecnica enfocada en calidad, tiempos de entrega y escalabilidad.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            <li>Configuracion de plataforma y entornos.</li>
            <li>Integraciones clave con herramientas existentes.</li>
            <li>Seguimiento semanal de entregables.</li>
          </ul>
        </article>

        <article id="soporte" className="surface-card rounded-3xl p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-slate-900">Soporte</h2>
          <p className="mt-3 text-sm text-slate-600">
            Servicio continuo para mantener estabilidad y evolucion del proyecto.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            <li>Canales de ayuda para incidencias.</li>
            <li>Actualizaciones programadas y controladas.</li>
            <li>Reporte mensual de mejoras implementadas.</li>
          </ul>
        </article>
      </section>
    </div>
  );
}
