"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Slide = {
  title: string;
  description: string;
  image: string;
};

type ImageCarouselProps = {
  slides: Slide[];
};

export function ImageCarousel({ slides }: ImageCarouselProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const goTo = (target: number) => {
    if (target < 0) {
      setIndex(slides.length - 1);
      return;
    }

    if (target >= slides.length) {
      setIndex(0);
      return;
    }

    setIndex(target);
  };

  return (
    <div className="rounded-3xl border border-rose-100 bg-white p-4 shadow-lg shadow-rose-100/60 sm:p-6">
      <div className="relative overflow-hidden rounded-2xl">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide) => (
            <article key={slide.title} className="w-full shrink-0">
              <div className="grid gap-4 bg-[#fffdf8] p-4 sm:p-6 md:grid-cols-[1.1fr_1fr] md:items-center">
                <div>
                  <p className="inline-flex rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-rose-700">
                    Galeria visual
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold text-slate-900">{slide.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{slide.description}</p>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-rose-100 bg-rose-50 shadow-sm">
                  <Image src={slide.image} alt={slide.title} fill className="object-cover" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {slides.map((slide, dotIndex) => (
            <button
              key={slide.title}
              type="button"
              aria-label={`Ir a slide ${dotIndex + 1}`}
              onClick={() => goTo(dotIndex)}
              className={`h-2.5 rounded-full transition ${
                index === dotIndex ? "w-8 bg-rose-500" : "w-2.5 bg-rose-200"
              }`}
            />
          ))}
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            className="rounded-lg border border-rose-100 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-rose-50"
          >
            Anterior
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            className="rounded-lg border border-rose-100 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-rose-50"
          >
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
}
