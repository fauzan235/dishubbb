"use client";

import React, { useState } from "react";
import { GALLERY_ITEMS, GalleryItem } from "@/data/dinhubData";
import { ExternalLinkIcon, XIcon } from "./Icons";

export default function GalleryGrid() {
  const categories = ["Semua", ...Array.from(new Set(GALLERY_ITEMS.map((g) => g.category)))];
  const [selectedCat, setSelectedCat] = useState("Semua");
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  const items =
    selectedCat === "Semua"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === selectedCat);

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-5">
        {categories.map((cat) => {
          const active = selectedCat === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                active
                  ? "bg-orange-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-orange-50 hover:text-orange-700"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <article
            key={item.id}
            onClick={() => setActivePhoto(item)}
            className="group rounded-xl overflow-hidden border border-slate-200/80 bg-slate-50 cursor-pointer hover:border-orange-300 hover:shadow-md transition-all"
          >
            <div className="aspect-[4/3] bg-slate-200 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-3.5 bg-white">
              <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600">
                {item.category}
              </span>
              <h2 className="text-xs font-bold text-slate-900 leading-snug mt-0.5 line-clamp-2 group-hover:text-orange-600 transition-colors">
                {item.title}
              </h2>
            </div>
          </article>
        ))}
      </div>

      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600">
                  {activePhoto.category}
                </span>
                <h3 className="text-sm font-bold text-slate-900">{activePhoto.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Tutup foto"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <XIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-slate-900 flex items-center justify-center max-h-[65vh] overflow-hidden">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="max-h-[65vh] w-auto object-contain"
              />
            </div>
            <div className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-slate-50">
              <p className="text-xs text-slate-600">{activePhoto.description}</p>
              <a
                href={activePhoto.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-orange-600 shrink-0 justify-center"
              >
                <span>Album Asli</span>
                <ExternalLinkIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
