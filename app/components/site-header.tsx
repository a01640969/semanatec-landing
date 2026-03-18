"use client";

import Link from "next/link";
import { useState } from "react";

import { categories } from "@/app/lib/site-data";

export function SiteHeader() {
  const [lockedHoverCategory, setLockedHoverCategory] = useState<string | null>(null);

  return (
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
                  isHoverLocked ? "" : "group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100"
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
          )})}
        </nav>

        <details className="relative md:hidden">
          <summary className="cursor-pointer rounded-xl border border-rose-100 px-3 py-2 text-sm font-medium text-slate-700">
            Menu
          </summary>
          <div className="absolute right-0 mt-2 w-[88vw] max-w-sm rounded-2xl border border-rose-100 bg-white p-4 shadow-xl shadow-rose-100/60">
            <ul className="space-y-3">
              {categories.map((category) => (
                <li key={category.slug} className="rounded-xl border border-rose-100 p-3">
                  <Link
                    href={`/categorias/${category.slug}`}
                    className="block text-sm font-semibold text-slate-800"
                  >
                    {category.title}
                  </Link>
                  <ul className="mt-2 space-y-1 pl-3">
                    {category.subcategories.map((subcategory) => (
                      <li key={subcategory.slug}>
                        <Link
                          href={`/categorias/${category.slug}#${subcategory.slug}`}
                          className="text-sm text-slate-600"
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
        </details>
      </div>
    </header>
  );
}
