import Image from "next/image";
import Link from "next/link";

import { ImageCarousel } from "@/app/components/image-carousel";
import { carouselSlides, categories, recommendations, references } from "@/app/lib/site-data";

export default function Home() {
  return (
    <div className="pb-16">
      <section className="bg-white">
        <div className="mx-auto flex min-h-[68vh] w-full max-w-6xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
          <p className="rounded-full bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600 shadow-sm">
            Plantilla de landing page
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
            Estructura tradicional, visual limpia y lista para personalizar
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
            Barra superior con categorias, secciones claras y espacio para imagenes e iconos que
            facilitan la comunicacion visual.
          </p>
          <Link
            href="#seccion-dos"
            className="mt-8 rounded-full bg-slate-900 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-300 transition hover:bg-slate-700"
          >
            Conocer mas
          </Link>
        </div>
      </section>

      <section id="seccion-dos" className="bg-white py-16">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-2 md:items-center lg:px-8">
          <div className="surface-card rounded-3xl p-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Seccion informativa
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900">Texto a la izquierda</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Este bloque esta pensado para presentar propuesta de valor, beneficios o contexto de
              negocio. El contenido se mantiene legible con una jerarquia clara y llamadas a la
              accion visibles.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {categories.slice(0, 3).map((category) => (
                <Link
                  key={category.slug}
                  href={`/categorias/${category.slug}`}
                  className="rounded-full border border-rose-100 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm hover:bg-rose-50"
                >
                  {category.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="surface-card overflow-hidden rounded-3xl p-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white">
              <Image
                src="/placeholders/section-two.svg"
                alt="Espacio para imagen destacada"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-semibold text-slate-900">Carrusel de imagenes</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-slate-600 sm:text-base">
            Espacio para galeria de producto, portafolio o testimonios visuales.
          </p>
          <div className="mt-8">
            <ImageCarousel slides={carouselSlides} />
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="surface-card rounded-3xl p-6 sm:p-8">
            <h2 className="text-2xl font-semibold text-slate-900">Referencias</h2>
            <div className="mt-5 space-y-4">
              {references.map((reference) => (
                <article
                  key={reference.title}
                  className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm"
                >
                  <h3 className="text-sm font-semibold text-slate-800">{reference.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{reference.body}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="surface-card rounded-3xl p-6 sm:p-8">
            <h2 className="text-2xl font-semibold text-slate-900">Recomendaciones</h2>
            <ul className="mt-5 space-y-3">
              {recommendations.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-emerald-100 bg-white p-4 text-sm text-slate-700 shadow-sm"
                >
                  <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
                    i
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="surface-card relative overflow-hidden rounded-3xl">
            <div className="relative min-h-[360px]">
              <Image
                src="/placeholders/overlay-background.svg"
                alt="Fondo para seccion con texto sobre imagen"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-slate-900/55" />
              <div className="relative z-10 flex min-h-[360px] max-w-2xl flex-col justify-center px-6 py-10 text-white sm:px-10">
                <p className="text-xs font-semibold uppercase tracking-wide text-rose-100">
                  Seccion de cierre
                </p>
                <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
                  Texto sobre imagen para reforzar el mensaje principal
                </h2>
                <p className="mt-4 text-sm text-slate-100 sm:text-base">
                  Incluye un llamado final a la accion, algun mensaje de confianza y direccion a
                  categorias o formularios de contacto.
                </p>
                <div className="mt-6">
                  <Link
                    href="/categorias/servicios"
                    className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-slate-800/20 transition hover:bg-rose-50"
                  >
                    Explorar categorias
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
