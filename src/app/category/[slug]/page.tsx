import React from "react";
import Link from "next/link";
import { ALL_POSTS, TAGS } from "@/data/dinhubData";
import Sidebar from "@/components/Sidebar";
import { CalendarIcon } from "@/components/Icons";

export function generateStaticParams() {
  return TAGS.map((t) => ({ slug: t.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tagObj = TAGS.find((t) => t.slug === slug);
  const label =
    tagObj?.name ||
    slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

  const posts = ALL_POSTS.filter((post) => {
    const catMatch = post.category.toLowerCase() === slug.toLowerCase();
    const tagMatch = post.tags.some(
      (t) => t.toLowerCase().replace(/\s+/g, "-") === slug.toLowerCase()
    );
    return catMatch || tagMatch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-8">
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-6">
          <div className="border-b border-slate-100 pb-4 mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600">
                Arsip Kategori
              </span>
              <h1 className="text-xl font-extrabold text-slate-900">{label}</h1>
            </div>
            <span className="px-3 py-1 rounded-full bg-slate-100 text-xs font-semibold text-slate-700">
              {posts.length} Artikel
            </span>
          </div>

          {posts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="group rounded-xl border border-slate-200/80 overflow-hidden bg-slate-50/40 hover:bg-white hover:border-orange-200 hover:shadow-md transition-all flex flex-col"
                >
                  <Link
                    href={`/read/${post.slug}`}
                    className="block aspect-[16/10] bg-slate-100 overflow-hidden"
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600">
                        {post.category}
                      </span>
                      <h2 className="text-sm font-bold text-slate-900 leading-snug mt-1 mb-2">
                        <Link
                          href={`/read/${post.slug}`}
                          className="hover:text-orange-600 transition-colors"
                        >
                          {post.title}
                        </Link>
                      </h2>
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-slate-100 inline-flex items-center gap-1.5 text-[11px] text-slate-500">
                      <CalendarIcon className="w-3.5 h-3.5 text-orange-500" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center">
              <p className="text-sm text-slate-500 mb-3">
                Tidak ada berita dalam kategori ini.
              </p>
              <Link
                href="/"
                className="inline-block px-4 py-2 rounded-xl bg-orange-600 text-white text-xs font-bold hover:bg-orange-700"
              >
                Kembali ke Beranda
              </Link>
            </div>
          )}
        </section>
      </div>

      <div className="lg:col-span-4">
        <Sidebar />
      </div>
      </div>
    </div>
  );
}
