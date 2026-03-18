import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-20 text-center sm:px-6">
      <div className="surface-card rounded-3xl p-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">404</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Pagina no encontrada</h1>
        <p className="mt-3 text-sm text-slate-600">La ruta que buscas no existe o fue movida.</p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-700"
        >
          Regresar al inicio
        </Link>
      </div>
    </section>
  );
}
