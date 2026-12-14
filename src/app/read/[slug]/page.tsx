import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ALL_POSTS, RELATED_EXTRA_POSTS } from "@/data/dinhubData";
import Sidebar from "@/components/Sidebar";
import ShareButtons from "@/components/ShareButtons";
import { CalendarIcon, ExternalLinkIcon, EyeIcon } from "@/components/Icons";

export function generateStaticParams() {
  return ALL_POSTS.map((post) => ({ slug: post.slug }));
}

export default async function ReadArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = ALL_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-8 space-y-6">
        <article className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-7">
          {/* Breadcrumb */}
          <nav className="text-xs text-slate-500 mb-4 flex flex-wrap items-center gap-1.5">
            <Link href="/" className="hover:text-orange-600">
              Beranda
            </Link>
            <span>/</span>
            <Link
              href={`/category/${post.category.toLowerCase()}`}
              className="hover:text-orange-600"
            >
              {post.category}
            </Link>
            <span>/</span>
            <span className="text-slate-700 font-medium line-clamp-1">{post.title}</span>
          </nav>

          {/* Featured Image */}
          <div className="rounded-xl overflow-hidden bg-slate-100 mb-5 border border-slate-200/70">
            <img
              src={post.image}
              alt={post.title}
              className="w-full max-h-[420px] object-cover"
            />
          </div>

          {/* Meta & Title */}
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-700 text-[11px] font-bold uppercase tracking-wider">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
              <CalendarIcon className="w-3.5 h-3.5 text-orange-500" />
              {post.date}
            </span>
            {post.views !== undefined && (
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <EyeIcon className="w-3.5 h-3.5 text-orange-500" />
                Dibaca sebanyak <strong className="text-slate-800">{post.views}</strong> kali
              </span>
            )}
          </div>

          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug mb-4">
            {post.title}
          </h1>

          {/* Article Body */}
          <div className="space-y-4 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
            {post.bodyImage && (
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50 my-4">
                <img
                  src={post.bodyImage}
                  alt={post.title}
                  className="w-full h-auto object-contain"
                />
              </div>
            )}

            {post.paragraphs && post.paragraphs.length > 0 ? (
              post.paragraphs.map((p, idx) => <p key={idx}>{p}</p>)
            ) : (
              <p>{post.excerpt}</p>
            )}

            {post.sourceDomain && (
              <p className="text-xs text-slate-500">
                Sumber SKPD: <strong>{post.sourceDomain}</strong>
              </p>
            )}
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <a
              href={post.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600 hover:text-orange-700"
            >
              <span>Lihat sumber asli di dinhub.banyumaskab.go.id</span>
              <ExternalLinkIcon className="w-3.5 h-3.5" />
            </a>
          </div>

          <ShareButtons url={post.externalUrl} title={post.title} />
        </article>

        {/* Related Posts */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-6">
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-900 pb-3 mb-4 border-b border-slate-100 flex items-center gap-2">
            <span className="w-1.5 h-4 rounded-full bg-orange-600" />
            Related Posts
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {RELATED_EXTRA_POSTS.map((rel) => (
              <article key={rel.slug} className="group">
                <Link
                  href={`/read/${rel.slug}`}
                  className="block aspect-[16/10] rounded-xl overflow-hidden bg-slate-100 mb-2 border border-slate-200/70"
                >
                  <img
                    src={rel.image}
                    alt={rel.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </Link>
                <h3 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2">
                  <Link
                    href={`/read/${rel.slug}`}
                    className="hover:text-orange-600 transition-colors"
                  >
                    {rel.title}
                  </Link>
                </h3>
                <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-500">
                  <CalendarIcon className="w-3 h-3 text-orange-500" />
                  {rel.date}
                </span>
              </article>
            ))}
          </div>
        </section>
      </div>

      <div className="lg:col-span-4">
        <Sidebar />
      </div>
      </div>
    </div>
  );
}
