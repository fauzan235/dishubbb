"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BERITA_POSTS,
  DOWNLOAD_FILES,
  INFORMASI_POSTS,
  POPULAR_POSTS,
  SKPD_POSTS,
  TAGS,
  VISITOR_COUNTER,
} from "@/data/dinhubData";
import { CalendarIcon, DownloadIcon, GlobeIcon, UsersIcon } from "./Icons";

type TabKey = "popular" | "recent" | "skpd";

export default function Sidebar() {
  const [activeTab, setActiveTab] = useState<TabKey>("popular");

  const recentPosts = [
    BERITA_POSTS[0],
    INFORMASI_POSTS[0],
    INFORMASI_POSTS[1],
    INFORMASI_POSTS[2],
  ];

  const activeItems =
    activeTab === "popular"
      ? POPULAR_POSTS
      : activeTab === "recent"
      ? recentPosts
      : SKPD_POSTS;

  return (
    <aside className="space-y-6">
      {/* Widget 1: Tabbed Popular / Terbaru / SKPD */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="grid grid-cols-3 bg-slate-900 text-xs font-bold">
          {(
            [
              { key: "popular", label: "Popular" },
              { key: "recent", label: "Terbaru" },
              { key: "skpd", label: "SKPD" },
            ] as const
          ).map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`py-3 text-center transition-colors border-b-2 ${
                  isActive
                    ? "bg-white text-orange-600 border-orange-600"
                    : "text-slate-300 border-transparent hover:text-white hover:bg-slate-800"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <ul className="divide-y divide-slate-100 p-4">
          {activeItems.map((item) => (
            <li
              key={`${activeTab}-${item.slug}`}
              className="py-3 first:pt-0 last:pb-0 flex items-start gap-3 group"
            >
              <Link
                href={`/read/${item.slug}`}
                className="w-16 h-14 rounded-lg overflow-hidden bg-slate-100 shrink-0 border border-slate-200/70"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </Link>
              <div className="min-w-0">
                <h3 className="text-xs font-bold text-slate-800 leading-snug line-clamp-2">
                  <Link
                    href={`/read/${item.slug}`}
                    className="hover:text-orange-600 transition-colors"
                  >
                    {item.title}
                  </Link>
                </h3>
                <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-500">
                  {activeTab === "skpd" ? (
                    <>
                      <GlobeIcon className="w-3 h-3 text-orange-500 shrink-0" />
                      <span className="truncate">{item.sourceDomain}</span>
                    </>
                  ) : (
                    <>
                      <CalendarIcon className="w-3 h-3 text-orange-500 shrink-0" />
                      <span>{item.date}</span>
                    </>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Widget 2: Download */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5">
        <h3 className="text-sm font-extrabold uppercase tracking-wide text-slate-900 pb-3 mb-3 border-b border-slate-100 flex items-center gap-2">
          <span className="w-1.5 h-4 rounded-full bg-orange-600" />
          Download
        </h3>
        <ul className="space-y-2.5">
          {DOWNLOAD_FILES.slice(0, 2).map((file) => (
            <li key={file.id}>
              <a
                href={file.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 hover:bg-orange-50 border border-slate-200/70 hover:border-orange-200 transition-colors group"
              >
                <DownloadIcon className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <span className="text-xs font-semibold text-slate-700 group-hover:text-orange-700 leading-snug">
                  {file.title}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <Link
          href="/site/download"
          className="mt-3 inline-block text-xs font-semibold text-orange-600 hover:text-orange-700"
        >
          Lihat semua file download →
        </Link>
      </div>

      {/* Widget 3: Tags */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5">
        <h3 className="text-sm font-extrabold uppercase tracking-wide text-slate-900 pb-3 mb-3 border-b border-slate-100 flex items-center gap-2">
          <span className="w-1.5 h-4 rounded-full bg-orange-600" />
          Tags
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {TAGS.map((tag) => (
            <Link
              key={tag.slug}
              href={`/category/${tag.slug}`}
              className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-orange-600 text-[11px] font-medium text-slate-700 hover:text-white transition-colors"
            >
              {tag.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Widget 4: Counter Pengunjung */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5">
        <h3 className="text-sm font-extrabold uppercase tracking-wide text-slate-900 pb-3 mb-3 border-b border-slate-100 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-4 rounded-full bg-orange-600" />
            Counter
          </span>
          <UsersIcon className="w-4 h-4 text-slate-400" />
        </h3>

        <dl className="divide-y divide-slate-100 text-xs">
          <div className="py-2 flex items-center justify-between">
            <dt className="font-semibold text-slate-600">Hari ini</dt>
            <dd className="font-bold text-slate-900">{VISITOR_COUNTER.today} Pengunjung</dd>
          </div>
          <div className="py-2 flex items-center justify-between">
            <dt className="font-semibold text-slate-600">Minggu ini</dt>
            <dd className="font-bold text-slate-900">{VISITOR_COUNTER.week} Pengunjung</dd>
          </div>
          <div className="py-2 flex items-center justify-between">
            <dt className="font-semibold text-slate-600">Bulan ini</dt>
            <dd className="font-bold text-slate-900">{VISITOR_COUNTER.month} Pengunjung</dd>
          </div>
          <div className="py-2 flex items-center justify-between">
            <dt className="font-semibold text-slate-600">Tahun ini</dt>
            <dd className="font-bold text-slate-900">{VISITOR_COUNTER.year} Pengunjung</dd>
          </div>
          <div className="py-2.5 flex items-center justify-between bg-orange-50/70 -mx-2 px-2 rounded-lg mt-1">
            <dt className="font-extrabold text-orange-800 uppercase text-[11px]">
              Total Pengunjung
            </dt>
            <dd className="font-extrabold text-orange-700">{VISITOR_COUNTER.total} Pengunjung</dd>
          </div>
        </dl>

        <div className="mt-3 pt-3 border-t border-slate-100 text-xs">
          <span className="font-bold text-slate-700">Post Terpopuler: </span>
          <Link
            href={`/read/${VISITOR_COUNTER.topPost.slug}`}
            className="text-orange-600 hover:underline font-medium"
          >
            {VISITOR_COUNTER.topPost.title}
          </Link>
          <span className="block mt-1 font-bold text-slate-800">
            {VISITOR_COUNTER.topPost.readers} Pembaca
          </span>
        </div>
      </div>
    </aside>
  );
}
