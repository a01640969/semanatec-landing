"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { categories } from "@/app/lib/site-data";

export function SiteHeader() {
  const [lockedHoverCategory, setLockedHoverCategory] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isMobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-rose-100/70 bg-white/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-content-center rounded-xl bg-rose-100 text-sm font-bold text-rose-700 shadow-sm">
              LP
            </span>
            <span className="text-base font-semibold text-slate-800">Landing Pastel</span>
          </Link>

          <nav className="relative hidden items-center gap-2 md:flex" aria-label="Categorias principales">
            {categories.map((category) => {
              const isHoverLocked = lockedHoverCategory === category.slug;

              return (
                <div
                  key={category.slug}
                  className="group relative"
                  onMouseLeave={() => {
                    setLockedHoverCategory((current) =>
                      current === category.slug ? null : current,
                    );
                  }}
                >
                  <Link
                    href={`/categorias/${category.slug}`}
                    className="inline-flex items-center rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-rose-50 hover:text-slate-950"
                    onClick={() => setLockedHoverCategory(category.slug)}
                  >
                    {category.title}
                  </Link>

                  <div
                    className={`pointer-events-none invisible fixed left-0 top-16 z-50 w-screen border-y border-rose-100 bg-white p-4 opacity-0 shadow-xl shadow-rose-100/60 transition-all duration-200 ${
                      isHoverLocked
                        ? ""
                        : "group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100"
                    }`}
                  >
                    <div aria-hidden="true" className="absolute -top-4 left-0 h-4 w-full" />
                    <div className="mx-auto w-full max-w-6xl">
                      <p className="px-2 pb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Subcategorias
                      </p>
                      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                        {category.subcategories.map((subcategory) => (
                          <li key={subcategory.slug}>
                            <Link
                              href={`/categorias/${category.slug}#${subcategory.slug}`}
                              className="block h-full rounded-xl border border-rose-100 px-4 py-3 text-sm text-slate-700 transition hover:bg-rose-50 hover:text-slate-900"
                              onClick={() => setLockedHoverCategory(category.slug)}
                            >
                              <span className="block font-semibold">{subcategory.title}</span>
                              <span className="mt-1 block text-xs text-slate-500">
                                {subcategory.description}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          <button
            type="button"
            className="rounded-xl border border-rose-100 px-3 py-2 text-sm font-medium text-slate-700 md:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu-modal"
          >
            Menu
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[999] md:hidden ${
          isMobileMenuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!isMobileMenuOpen}
      >
        <div
          id="mobile-menu-modal"
          role="dialog"
          aria-modal="true"
          className={`absolute inset-0 flex h-full w-full flex-col bg-white p-4 transition-transform duration-300 ease-out sm:p-6 ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="mb-6 flex items-center justify-between">
            <span className="text-base font-semibold text-slate-800">Navegacion</span>
            <button
              type="button"
              className="rounded-xl border border-rose-100 px-3 py-2 text-sm font-medium text-slate-700"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Cerrar
            </button>
          </div>

          <ul className="space-y-3 overflow-y-auto pb-4">
            {categories.map((category) => (
              <li key={category.slug} className="rounded-xl border border-rose-100 p-3">
                <Link
                  href={`/categorias/${category.slug}`}
                  className="block text-sm font-semibold text-slate-800"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {category.title}
                </Link>
                <ul className="mt-2 space-y-1 pl-3">
                  {category.subcategories.map((subcategory) => (
                    <li key={subcategory.slug}>
                      <Link
                        href={`/categorias/${category.slug}#${subcategory.slug}`}
                        className="text-sm text-slate-600"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {subcategory.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
