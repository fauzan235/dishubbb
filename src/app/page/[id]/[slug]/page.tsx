import React, { Suspense } from "react";
import Link from "next/link";
import { MAIN_MENU, NavItem, PAGE_DETAILS } from "@/data/dinhubData";
import Sidebar from "@/components/Sidebar";
import ShareButtons from "@/components/ShareButtons";
import FaqAccordion from "@/components/FaqAccordion";
import {
  DownloadIcon,
  ExternalLinkIcon,
  FileTextIcon,
  GlobeIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/Icons";

export function generateStaticParams() {
  return Object.values(PAGE_DETAILS).map((p) => ({
    id: p.id,
    slug: p.slug,
  }));
}

function findMenuLabelByHref(href: string): string | null {
  function search(items: NavItem[]): string | null {
    for (const item of items) {
      if (item.href === href) return item.label;
      if (item.children) {
        const found = search(item.children);
        if (found) return found;
      }
    }
    return null;
  }
  return search(MAIN_MENU);
}

function formatSlugTitle(slug: string): string {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

async function DynamicPageContent({
  params,
}: {
  params: Promise<{ id: string; slug: string }>;
}) {
  const { id, slug } = await params;
  const detail = PAGE_DETAILS[id];
  const fallbackTitle =
    findMenuLabelByHref(`/page/${id}/${slug}`) || formatSlugTitle(slug);
  const officialUrl =
    detail?.externalUrl || `https://dinhub.banyumaskab.go.id/page/${id}/${slug}`;
  const title = detail?.title || fallbackTitle;
  const category = detail?.category || "Informasi Publik";

  return (
    <article className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-7">
      <nav className="text-xs text-slate-500 mb-4 flex flex-wrap items-center gap-1.5">
        <Link href="/" className="hover:text-orange-600">
          Beranda
        </Link>
        <span>/</span>
        <span>{category}</span>
        <span>/</span>
        <span className="text-slate-700 font-medium">{title}</span>
      </nav>

      <span className="inline-block px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-700 text-[11px] font-bold uppercase tracking-wider mb-2">
        {category}
      </span>
      <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug mb-5 pb-4 border-b border-slate-100">
        {title}
      </h1>

      {detail?.images && detail.images.length > 0 && (
        <div className="space-y-4 mb-6">
          {detail.images.map((img, i) => (
            <div
              key={i}
              className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50 flex justify-center"
            >
              <img
                src={img}
                alt={`${title} ${i + 1}`}
                className="max-w-full h-auto object-contain"
              />
            </div>
          ))}
        </div>
      )}

      {detail?.paragraphs && detail.paragraphs.length > 0 && (
        <div className="space-y-3.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed text-justify mb-6">
          {detail.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      )}

      {detail?.bullets && detail.bullets.length > 0 && (
        <div className="space-y-5 mb-6">
          {detail.bullets.map((group, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-slate-50 border border-slate-200/80 p-4"
            >
              {group.heading && (
                <h2 className="text-sm font-bold text-slate-900 mb-2.5 flex items-center gap-2">
                  <span className="w-1.5 h-4 rounded-full bg-orange-600" />
                  {group.heading}
                </h2>
              )}
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                {group.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {detail?.contacts && detail.contacts.length > 0 && (
        <div className="space-y-6 mb-6">
          {detail.contacts.map((contact, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-3"
            >
              <h2 className="text-base font-extrabold text-slate-900 border-b border-slate-200 pb-2">
                {contact.title}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
                {contact.address && (
                  <p className="flex items-start gap-2">
                    <MapPinIcon className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Alamat:</strong> {contact.address}
                    </span>
                  </p>
                )}
                {contact.phone && (
                  <p className="flex items-start gap-2">
                    <PhoneIcon className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Telepon:</strong> {contact.phone}
                      {contact.fax ? ` · Fax: ${contact.fax}` : ""}
                    </span>
                  </p>
                )}
                {contact.email && (
                  <p className="flex items-start gap-2">
                    <MailIcon className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Email:</strong>{" "}
                      <a
                        href={`mailto:${contact.email}`}
                        className="text-orange-600 hover:underline"
                      >
                        {contact.email}
                      </a>
                    </span>
                  </p>
                )}
                {contact.website && (
                  <p className="flex items-start gap-2">
                    <GlobeIcon className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Website:</strong> {contact.website}
                    </span>
                  </p>
                )}
              </div>

              {contact.instagram && (
                <p className="text-xs text-slate-600">
                  Instagram:{" "}
                  <a
                    href={contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-600 hover:underline font-medium"
                  >
                    @dishub_bms
                  </a>
                </p>
              )}

              {contact.hotlines && (
                <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                    Layanan Pengaduan
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                    {contact.hotlines.map((h) => (
                      <div key={h.label}>
                        <span className="font-semibold text-slate-900">{h.label}:</span>{" "}
                        <span>{h.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {contact.mapUrl && (
                <div className="pt-1">
                  <a
                    href={contact.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition-colors"
                  >
                    <MapPinIcon className="w-3.5 h-3.5" />
                    <span>LIHAT LEBIH DEKAT LOKASI</span>
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {detail?.faqItems && detail.faqItems.length > 0 && (
        <div className="mb-6">
          <FaqAccordion items={detail.faqItems} />
        </div>
      )}

      {detail?.downloads && detail.downloads.length > 0 && (
        <div className="space-y-2 mb-6">
          {detail.downloads.map((dl) => (
            <a
              key={dl.label}
              href={dl.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-orange-600 text-white text-xs font-bold transition-colors"
            >
              <DownloadIcon className="w-4 h-4" />
              <span>{dl.label}</span>
            </a>
          ))}
        </div>
      )}

      {!detail && (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
              <FileTextIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Dokumen & Informasi: {title}
              </h2>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                Halaman ini merupakan bagian dari layanan informasi publik dan dokumentasi resmi Dinas Perhubungan Kabupaten Banyumas. Untuk mengakses lampiran atau arsip terbaru dari server utama PPID/Dinhub Banyumas, gunakan tombol di bawah ini.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition-colors"
            >
              <span>Buka Dokumen di Portal Resmi</span>
              <ExternalLinkIcon className="w-3.5 h-3.5" />
            </a>
            <Link
              href="/site/download"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-orange-300 text-slate-700 text-xs font-bold transition-colors"
            >
              <span>Lihat Daftar File Download</span>
            </Link>
          </div>
        </div>
      )}

      <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
        <a
          href={officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600 hover:text-orange-700"
        >
          <span>Lihat halaman sumber di dinhub.banyumaskab.go.id</span>
          <ExternalLinkIcon className="w-3.5 h-3.5" />
        </a>
      </div>

      <ShareButtons url={officialUrl} title={title} />
    </article>
  );
}

export default function DynamicPage({
  params,
}: {
  params: Promise<{ id: string; slug: string }>;
}) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-8">
        <Suspense
          fallback={
            <div className="bg-white rounded-2xl border border-slate-200/80 p-8 text-sm text-slate-500">
              Memuat halaman...
            </div>
          }
        >
          <DynamicPageContent params={params} />
        </Suspense>
      </div>

      <div className="lg:col-span-4">
        <Sidebar />
      </div>
      </div>
    </div>
  );
}
