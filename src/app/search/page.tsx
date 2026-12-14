import React, { Suspense } from "react";
import Link from "next/link";
import {
  ALL_POSTS,
  DOWNLOAD_FILES,
  GALLERY_ITEMS,
  PAGE_DETAILS,
} from "@/data/dinhubData";
import Sidebar from "@/components/Sidebar";
import { CalendarIcon, DownloadIcon, SearchIcon } from "@/components/Icons";

async function SearchResults({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim().toLowerCase();

  const matchingPosts = query
    ? ALL_POSTS.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.excerpt.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      )
    : ALL_POSTS;

  const matchingPages = query
    ? Object.values(PAGE_DETAILS).filter(
        (pg) =>
          pg.title.toLowerCase().includes(query) ||
          pg.category.toLowerCase().includes(query)
      )
    : [];

  const matchingDownloads = query
    ? DOWNLOAD_FILES.filter(
        (d) =>
          d.title.toLowerCase().includes(query) ||
          d.description.toLowerCase().includes(query)
      )
    : [];

  const matchingGallery = query
    ? GALLERY_ITEMS.filter(
        (g) =>
          g.title.toLowerCase().includes(query) ||
          g.category.toLowerCase().includes(query)
      )
    : [];

  const totalCount =
    matchingPosts.length +
    matchingPages.length +
    matchingDownloads.length +
    matchingGallery.length;

  return (
    <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-6">
      <div className="border-b border-slate-100 pb-4 mb-5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600 inline-flex items-center gap-1">
            <SearchIcon className="w-3.5 h-3.5" />
            Hasil Pencarian
          </span>
          <h1 className="text-xl font-extrabold text-slate-900">
            {q ? `Kata kunci: "${q}"` : "Semua Konten Portal"}
          </h1>
        </div>
        <span className="px-3 py-1 rounded-full bg-slate-100 text-xs font-semibold text-slate-700">
          {totalCount} Hasil
        </span>
      </div>

      {totalCount === 0 ? (
        <div className="py-10 text-center text-sm text-slate-500">
          Tidak ditemukan hasil untuk kata kunci <strong>&ldquo;{q}&rdquo;</strong>.
        </div>
      ) : (
        <div className="space-y-6">
          {matchingPages.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Halaman & Layanan ({matchingPages.length})
              </h2>
              <div className="space-y-2">
                {matchingPages.map((pg) => (
                  <Link
                    key={pg.id}
                    href={`/page/${pg.id}/${pg.slug}`}
                    className="block p-3.5 rounded-xl border border-slate-200 hover:border-orange-300 hover:bg-orange-50/40 transition-colors"
                  >
                    <span className="text-[10px] font-bold uppercase text-orange-600">
                      {pg.category}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900">{pg.title}</h3>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchingPosts.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Berita, Informasi & Pelayanan ({matchingPosts.length})
              </h2>
              <div className="space-y-3">
                {matchingPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/read/${post.slug}`}
                    className="flex items-start gap-3.5 p-3 rounded-xl border border-slate-200 hover:border-orange-300 hover:bg-orange-50/30 transition-colors"
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-20 h-16 rounded-lg object-cover shrink-0 bg-slate-100"
                    />
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase text-orange-600">
                        {post.category}
                      </span>
                      <h3 className="text-sm font-bold text-slate-900 line-clamp-2">
                        {post.title}
                      </h3>
                      <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-500">
                        <CalendarIcon className="w-3 h-3 text-orange-500" />
                        {post.date}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchingDownloads.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                File Download ({matchingDownloads.length})
              </h2>
              <div className="space-y-2">
                {matchingDownloads.map((dl) => (
                  <a
                    key={dl.id}
                    href={dl.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 hover:border-orange-300 transition-colors"
                  >
                    <span className="text-sm font-bold text-slate-900">{dl.title}</span>
                    <DownloadIcon className="w-4 h-4 text-orange-600 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {matchingGallery.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Galeri ({matchingGallery.length})
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {matchingGallery.map((g) => (
                  <Link
                    key={g.id}
                    href="/galeri"
                    className="rounded-xl overflow-hidden border border-slate-200 hover:border-orange-300"
                  >
                    <img
                      src={g.image}
                      alt={g.title}
                      className="w-full aspect-[4/3] object-cover"
                    />
                    <p className="p-2 text-xs font-bold text-slate-800 line-clamp-1">
                      {g.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-8">
        <Suspense
          fallback={
            <div className="bg-white rounded-2xl border border-slate-200/80 p-8 text-sm text-slate-500">
              Mencari konten...
            </div>
          }
        >
          <SearchResults searchParams={searchParams} />
        </Suspense>
      </div>

      <div className="lg:col-span-4">
        <Sidebar />
      </div>
      </div>
    </div>
  );
}
