"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { HERO_SLIDES } from "@/data/dinhubData";
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "./Icons";

export default function HeroCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[active];

  return (
    <section
      aria-label="Sorotan Utama"
      className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden"
    >
      <div className="relative aspect-[16/9] sm:aspect-[21/10] w-full bg-slate-900 overflow-hidden group">
        <img
          src={current.image}
          alt={current.title}
          className="w-full h-full object-cover transition-transform duration-500"
        />
        {/* Elegant dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />

        {/* Slide Arrows */}
        <button
          type="button"
          onClick={() =>
            setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
          }
          aria-label="Slide sebelumnya"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/45 hover:bg-orange-600 text-white flex items-center justify-center backdrop-blur-sm transition-colors opacity-80 group-hover:opacity-100"
        >
          <ChevronLeftIcon className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => setActive((prev) => (prev + 1) % HERO_SLIDES.length)}
          aria-label="Slide berikutnya"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/45 hover:bg-orange-600 text-white flex items-center justify-center backdrop-blur-sm transition-colors opacity-80 group-hover:opacity-100"
        >
          <ChevronRightIcon className="w-5 h-5" />
        </button>

        {/* Caption */}
        <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-orange-600 text-white">
              {current.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-slate-300">
              <CalendarIcon className="w-3.5 h-3.5 text-orange-400" />
              {current.date}
            </span>
          </div>
          <h2 className="text-base sm:text-xl font-bold text-white leading-snug line-clamp-2">
            <Link
              href={`/read/${current.slug}`}
              className="hover:text-orange-300 transition-colors"
            >
              {current.title}
            </Link>
          </h2>
          {current.excerpt && (
            <p className="hidden sm:block text-xs sm:text-sm text-slate-200/90 mt-1.5 line-clamp-2 max-w-2xl">
              {current.excerpt}
            </p>
          )}
        </div>
      </div>

      {/* Slide Switcher Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-slate-100 bg-slate-50/70">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === active;
          return (
            <button
              key={slide.slug}
              type="button"
              onClick={() => setActive(idx)}
              className={`p-3 text-left transition-colors relative ${
                isActive
                  ? "bg-white text-slate-900"
                  : "text-slate-600 hover:bg-white/70 hover:text-slate-900"
              }`}
            >
              {isActive && (
                <span className="absolute top-0 inset-x-0 h-0.5 bg-orange-600" />
              )}
              <span className="block text-[10px] font-bold uppercase tracking-wider text-orange-600 mb-0.5">
                0{idx + 1} · {slide.category}
              </span>
              <span className="block text-xs font-semibold line-clamp-2 leading-snug">
                {slide.title}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
