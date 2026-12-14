"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GALLERY_ITEMS, PELAYANAN_POSTS, GalleryItem } from "@/data/dinhubData";
import {
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  FileTextIcon,
  PhoneIcon,
  XIcon,
} from "./Icons";

export default function ServiceAndGallerySection() {
  const featuredGallery = GALLERY_ITEMS.slice(0, 8);
  const [galleryOffset, setGalleryOffset] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visibleCount = 3;
  const maxOffset = Math.max(0, featuredGallery.length - visibleCount);

  return (
    <div className="space-y-6">
      {/* Quick Hotline Strip for Citizens */}
      <section
        aria-label="Kanal Layanan Cepat"
        className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-800 rounded-2xl p-4 sm:p-5 text-white border border-slate-800 shadow-sm"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3.5">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-orange-400">
              Kanal Pengaduan & Informasi Cepat
            </span>
            <h2 className="text-sm sm:text-base font-bold text-white">
              Layanan Resmi Dinas Perhubungan Kab. Banyumas
            </h2>
          </div>
          <Link
            href="/page/29308/layanan-aduan"
            className="text-xs font-semibold text-orange-300 hover:text-orange-200 whitespace-nowrap"
          >
            Lihat Detail Aduan →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <p className="text-[11px] text-slate-300 font-medium">Uji Kendaraan (PKB)</p>
            <p className="text-sm font-bold text-white mt-0.5 inline-flex items-center gap-1.5">
              <PhoneIcon className="w-3.5 h-3.5 text-orange-400" />
              (0281) 643944
            </p>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <p className="text-[11px] text-slate-300 font-medium">
              Rambu / Traffic Light / ATCS
            </p>
            <p className="text-sm font-bold text-white mt-0.5 inline-flex items-center gap-1.5">
              <PhoneIcon className="w-3.5 h-3.5 text-orange-400" />
              081-1266-2002
            </p>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <p className="text-[11px] text-slate-300 font-medium">Lampu Jalan (LPJU)</p>
            <p className="text-sm font-bold text-white mt-0.5 inline-flex items-center gap-1.5">
              <PhoneIcon className="w-3.5 h-3.5 text-orange-400" />
              0811-292-455
            </p>
          </div>
        </div>
      </section>

      {/* SECTION: PELAYANAN */}
      <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
          <h2 className="text-base font-extrabold uppercase tracking-wide text-slate-900 flex items-center gap-2">
            <span className="w-1.5 h-5 rounded-full bg-orange-600" />
            Pelayanan
          </h2>
          <Link
            href="/category/pelayanan"
            className="text-xs font-semibold text-orange-600 hover:text-orange-700"
          >
            Semua Pelayanan →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {PELAYANAN_POSTS.map((item) => (
            <article
              key={item.slug}
              className="group rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-white hover:border-orange-200 hover:shadow-md transition-all overflow-hidden flex flex-col"
            >
              <Link
                href={`/read/${item.slug}`}
                className="block aspect-[16/10] bg-slate-100 overflow-hidden relative"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-900/80 text-white text-[10px] font-semibold">
                  <FileTextIcon className="w-3 h-3 text-orange-400" />
                  PKB
                </span>
              </Link>
              <div className="p-3.5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 leading-snug mb-1.5">
                    <Link
                      href={`/read/${item.slug}`}
                      className="hover:text-orange-600 transition-colors"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {item.excerpt}
                  </p>
                </div>
                <div className="mt-3 pt-2.5 border-t border-slate-100 inline-flex items-center gap-1.5 text-[11px] text-slate-500">
                  <CalendarIcon className="w-3 h-3 text-orange-500" />
                  <span>{item.date}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION: GALLERY */}
      <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
          <h2 className="text-base font-extrabold uppercase tracking-wide text-slate-900 flex items-center gap-2">
            <span className="w-1.5 h-5 rounded-full bg-orange-600" />
            Gallery
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setGalleryOffset((prev) => Math.max(0, prev - 1))}
              disabled={galleryOffset === 0}
              aria-label="Galeri sebelumnya"
              className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-orange-50 hover:text-orange-600 disabled:opacity-40 transition-colors"
            >
              <ChevronLeftIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setGalleryOffset((prev) => Math.min(maxOffset, prev + 1))}
              disabled={galleryOffset >= maxOffset}
              aria-label="Galeri berikutnya"
              className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-orange-50 hover:text-orange-600 disabled:opacity-40 transition-colors"
            >
              <ChevronRightIcon className="w-4 h-4" />
            </button>
            <Link
              href="/galeri"
              className="ml-1 text-xs font-semibold text-orange-600 hover:text-orange-700"
            >
              Semua ({GALLERY_ITEMS.length}) →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {featuredGallery
            .slice(galleryOffset, galleryOffset + visibleCount)
            .map((item) => (
              <div
                key={item.id}
                className="group rounded-xl overflow-hidden border border-slate-200/80 bg-slate-50 cursor-pointer hover:border-orange-300 transition-all"
                onClick={() => setLightboxItem(item)}
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100 relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-90" />
                  <div className="absolute bottom-0 inset-x-0 p-3">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-orange-300">
                      {item.category}
                    </span>
                    <h3 className="text-xs font-bold text-white leading-snug line-clamp-2 mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600">
                  {lightboxItem.category}
                </span>
                <h3 className="text-sm font-bold text-slate-900">{lightboxItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Tutup pratinjau"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <XIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-slate-900 flex items-center justify-center max-h-[65vh] overflow-hidden">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="max-h-[65vh] w-auto object-contain"
              />
            </div>
            <div className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-slate-50">
              <p className="text-xs text-slate-600">{lightboxItem.description}</p>
              <Link
                href="/galeri"
                className="px-3 py-1.5 rounded-lg bg-orange-600 text-white text-xs font-semibold hover:bg-orange-700 shrink-0 text-center"
              >
                Buka Galeri Lengkap
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
