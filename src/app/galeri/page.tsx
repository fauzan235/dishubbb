import React from "react";
import Sidebar from "@/components/Sidebar";
import GalleryGrid from "@/components/GalleryGrid";
import { GALLERY_ITEMS } from "@/data/dinhubData";

export default function GaleriPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-8">
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-6">
          <div className="border-b border-slate-100 pb-4 mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600">
                Dokumentasi Kegiatan
              </span>
              <h1 className="text-xl font-extrabold text-slate-900">
                Galeri Foto Dinas Perhubungan Kab. Banyumas
              </h1>
            </div>
            <span className="px-3 py-1 rounded-full bg-slate-100 text-xs font-semibold text-slate-700">
              {GALLERY_ITEMS.length} Album
            </span>
          </div>

          <GalleryGrid />
        </section>
      </div>

      <div className="lg:col-span-4">
        <Sidebar />
      </div>
      </div>
    </div>
  );
}
