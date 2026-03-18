import Link from "next/link";

import { faqs, footerColumns } from "@/app/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-rose-100 bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-10 grid gap-6 lg:grid-cols-2">
          <div id="faq" className="rounded-3xl border border-rose-100 bg-white p-6 shadow-lg shadow-rose-100/60">
            <h3 className="text-xl font-semibold text-slate-900">Preguntas frecuentes</h3>
            <p className="mt-2 text-sm text-slate-600">
              Respuestas rapidas para editar y extender esta landing page.
            </p>
            <div className="mt-4 space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="rounded-xl border border-rose-100 bg-rose-50/40 px-4 py-3"
                >
                  <summary className="cursor-pointer list-none text-sm font-semibold text-slate-800">
                    {faq.question}
                  </summary>
                  <p className="mt-2 text-sm text-slate-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <div
            id="contacto"
            className="rounded-3xl border border-rose-100 bg-white p-6 shadow-lg shadow-rose-100/60"
          >
            <h3 className="text-xl font-semibold text-slate-900">Contacto y apoyo</h3>
            <p className="mt-2 text-sm text-slate-600">
              Espacio reservado para redes, correo, telefono y horario de atencion.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-amber-50 p-4">
                <p className="text-xs uppercase tracking-wide text-slate-500">Correo</p>
                <p className="mt-1 text-sm font-medium text-slate-800">equipo@tuempresa.com</p>
              </div>
              <div className="rounded-2xl bg-teal-50 p-4">
                <p className="text-xs uppercase tracking-wide text-slate-500">Telefono</p>
                <p className="mt-1 text-sm font-medium text-slate-800">+52 (000) 000 0000</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-8 border-t border-rose-100 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-content-center rounded-xl bg-rose-100 text-sm font-bold text-rose-700 shadow-sm">
                LP
              </span>
              <p className="text-base font-semibold text-slate-800">Landing Pastel</p>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              Plantilla de referencia con estructura clara, colores suaves y componentes reutilizables.
            </p>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-800">
                {column.title}
              </h4>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("http") ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-slate-600 hover:text-slate-900"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className="text-sm text-slate-600 hover:text-slate-900">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p id="privacidad" className="mt-8 text-xs text-slate-500">
          © {new Date().getFullYear()} Landing Pastel. Todos los derechos reservados.
        </p>
        <p id="terminos" className="mt-2 text-xs text-slate-400">
          Esta plantilla puede adaptarse a politicas de privacidad y terminos propios.
        </p>
      </div>
    </footer>
  );
}
