"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { BERITA_POSTS, INFORMASI_POSTS } from "@/data/dinhubData";
import { CalendarIcon, SearchIcon } from "./Icons";

export default function NewsAndInfoSection() {
  const [tglAwal, setTglAwal] = useState("");
  const [tglAkhir, setTglAkhir] = useState("");
  const [appliedRange, setAppliedRange] = useState<{ start: string; end: string } | null>(
    null
  );

  const filteredBerita = useMemo(() => {
    if (!appliedRange) return BERITA_POSTS;
    return BERITA_POSTS.filter((post) => {
      const afterStart = appliedRange.start ? post.isoDate >= appliedRange.start : true;
      const beforeEnd = appliedRange.end ? post.isoDate <= appliedRange.end : true;
      return afterStart && beforeEnd;
    });
  }, [appliedRange]);

  function handleFilterSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (tglAwal || tglAkhir) {
      setAppliedRange({ start: tglAwal, end: tglAkhir });
    }
  }

  function handleResetFilter() {
    setTglAwal("");
    setTglAkhir("");
    setAppliedRange(null);
  }

  const featuredBerita = filteredBerita[0];
  const otherBerita = filteredBerita.slice(1);

  const featuredInfo = INFORMASI_POSTS[0];
  const otherInfo = INFORMASI_POSTS.slice(1);

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* KOLOM 1: BERITA */}
      <article className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 flex flex-col">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
          <h2 className="text-base font-extrabold uppercase tracking-wide text-slate-900 flex items-center gap-2">
            <span className="w-1.5 h-5 rounded-full bg-orange-600" />
            <Link href="/category/berita" className="hover:text-orange-600 transition-colors">
              Berita
            </Link>
          </h2>
          <Link
            href="/category/berita"
            className="text-xs font-semibold text-orange-600 hover:text-orange-700"
          >
            Semua Berita →
          </Link>
        </div>

        {/* Form Filter Range Tanggal */}
        <form
          onSubmit={handleFilterSubmit}
          className="mb-4 p-3 rounded-xl bg-slate-50 border border-slate-200/70"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Dari Tanggal
              </label>
              <input
                type="date"
                value={tglAwal}
                onChange={(e) => setTglAwal(e.target.value)}
                required
                className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-orange-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Sampai Tanggal
              </label>
              <input
                type="date"
                value={tglAkhir}
                onChange={(e) => setTglAkhir(e.target.value)}
                required
                className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-orange-500"
              />
            </div>
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold transition-colors"
            >
              <SearchIcon className="w-3.5 h-3.5" />
              <span>Cari</span>
            </button>
            {appliedRange && (
              <button
                type="button"
                onClick={handleResetFilter}
                className="px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold transition-colors"
              >
                Reset
              </button>
            )}
          </div>
        </form>

        {featuredBerita ? (
          <>
            {/* Featured Post */}
            <div className="group mb-4 pb-4 border-b border-slate-100">
              <Link
                href={`/read/${featuredBerita.slug}`}
                className="block rounded-xl overflow-hidden aspect-[16/10] bg-slate-100 mb-3"
              >
                <img
                  src={featuredBerita.image}
                  alt={featuredBerita.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </Link>
              <h3 className="text-[15px] font-bold text-slate-900 leading-snug mb-1.5">
                <Link
                  href={`/read/${featuredBerita.slug}`}
                  className="hover:text-orange-600 transition-colors"
                >
                  {featuredBerita.title}
                </Link>
              </h3>
              <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-2">
                {featuredBerita.excerpt}
              </p>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                <CalendarIcon className="w-3.5 h-3.5 text-orange-500" />
                <span>{featuredBerita.date}</span>
              </div>
            </div>

            {/* Other Posts */}
            <ul className="space-y-3">
              {otherBerita.map((post) => (
                <li key={post.slug} className="flex items-start gap-3 group">
                  <Link
                    href={`/read/${post.slug}`}
                    className="w-16 h-14 rounded-lg overflow-hidden bg-slate-100 shrink-0 border border-slate-200/70"
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-slate-800 leading-snug line-clamp-2">
                      <Link
                        href={`/read/${post.slug}`}
                        className="hover:text-orange-600 transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h4>
                    <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-500">
                      <CalendarIcon className="w-3 h-3 text-orange-500" />
                      {post.date}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="py-10 text-center text-sm text-slate-500">
            Tidak ada berita pada rentang tanggal yang dipilih.
          </div>
        )}
      </article>

      {/* KOLOM 2: INFORMASI */}
      <article className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 flex flex-col">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
          <h2 className="text-base font-extrabold uppercase tracking-wide text-slate-900 flex items-center gap-2">
            <span className="w-1.5 h-5 rounded-full bg-slate-900" />
            <Link href="/category/informasi" className="hover:text-orange-600 transition-colors">
              Informasi
            </Link>
          </h2>
          <Link
            href="/category/informasi"
            className="text-xs font-semibold text-orange-600 hover:text-orange-700"
          >
            Semua Informasi →
          </Link>
        </div>

        {/* Featured Post */}
        <div className="group mb-4 pb-4 border-b border-slate-100">
          <Link
            href={`/read/${featuredInfo.slug}`}
            className="block rounded-xl overflow-hidden aspect-[16/10] bg-slate-100 mb-3"
          >
            <img
              src={featuredInfo.image}
              alt={featuredInfo.title}
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
            />
          </Link>
          <h3 className="text-[15px] font-bold text-slate-900 leading-snug mb-1.5">
            <Link
              href={`/read/${featuredInfo.slug}`}
              className="hover:text-orange-600 transition-colors"
            >
              {featuredInfo.title}
            </Link>
          </h3>
          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-2">
            {featuredInfo.excerpt}
          </p>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
            <CalendarIcon className="w-3.5 h-3.5 text-orange-500" />
            <span>{featuredInfo.date}</span>
          </div>
        </div>

        {/* Other Info Posts */}
        <ul className="space-y-3">
          {otherInfo.map((post) => (
            <li key={post.slug} className="flex items-start gap-3 group">
              <Link
                href={`/read/${post.slug}`}
                className="w-16 h-14 rounded-lg overflow-hidden bg-slate-100 shrink-0 border border-slate-200/70"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </Link>
              <div className="min-w-0">
                <h4 className="text-xs font-bold text-slate-800 leading-snug line-clamp-2">
                  <Link
                    href={`/read/${post.slug}`}
                    className="hover:text-orange-600 transition-colors"
                  >
                    {post.title}
                  </Link>
                </h4>
                <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-500">
                  <CalendarIcon className="w-3 h-3 text-orange-500" />
                  {post.date}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
}
