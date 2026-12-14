"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FOOTER_DESA,
  FOOTER_LINKS,
  FOOTER_SKPD,
  SITE_INFO,
} from "@/data/dinhubData";
import {
  ArrowUpIcon,
  GlobeIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  XIcon,
} from "./Icons";

export default function SiteFooter() {
  const [aduanOpen, setAduanOpen] = useState(false);

  return (
    <>
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Top Identity Row */}
          <div className="pb-8 mb-8 border-b border-slate-800 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-center gap-3.5">
              <img
                src={SITE_INFO.logo}
                alt="Logo Kabupaten Banyumas"
                className="w-12 h-12 object-contain bg-white/10 rounded-xl p-1.5 shrink-0"
              />
              <div>
                <h2 className="text-base font-bold text-white">{SITE_INFO.name}</h2>
                <p className="text-xs font-medium text-orange-400">{SITE_INFO.gov}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <MapPinIcon className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                {SITE_INFO.address}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <PhoneIcon className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                {SITE_INFO.phone}
              </span>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="inline-flex items-center gap-1.5 hover:text-orange-400 transition-colors"
              >
                <MailIcon className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                {SITE_INFO.email}
              </a>
            </div>
          </div>

          {/* 3 Footer Link Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-sm font-bold text-white mb-4">Website SKPD</h3>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_SKPD.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-2 text-slate-400 hover:text-orange-400 transition-colors"
                    >
                      <GlobeIcon className="w-4 h-4 shrink-0 mt-0.5 text-slate-500" />
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-4">Website Link</h3>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-2 text-slate-400 hover:text-orange-400 transition-colors"
                    >
                      <GlobeIcon className="w-4 h-4 shrink-0 mt-0.5 text-slate-500" />
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
                <li className="pt-3 border-t border-slate-800">
                  <p className="text-xs font-semibold text-slate-300 mb-2">
                    Tautan Cepat
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Link
                      href="/page/224/alamat-kontak"
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-orange-600 text-xs text-slate-200 transition-colors"
                    >
                      Lokasi & Kontak
                    </Link>
                    <Link
                      href="/page/29308/layanan-aduan"
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-orange-600 text-xs text-slate-200 transition-colors"
                    >
                      Layanan Aduan
                    </Link>
                    <Link
                      href="/page/21223/atcs"
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-orange-600 text-xs text-slate-200 transition-colors"
                    >
                      ATCS
                    </Link>
                    <Link
                      href="/site/download"
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-orange-600 text-xs text-slate-200 transition-colors"
                    >
                      Download
                    </Link>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-4">Website Desa</h3>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_DESA.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-2 text-slate-400 hover:text-orange-400 transition-colors"
                    >
                      <GlobeIcon className="w-4 h-4 shrink-0 mt-0.5 text-slate-500" />
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="bg-slate-950/60 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>{SITE_INFO.copyright}</p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("bms-replay-intro"))}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium transition-colors"
              >
                Putar Ulang Intro
              </button>
              <a
                href="#top"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-orange-600 text-slate-200 font-medium transition-colors"
              >
                <span>Back to Top</span>
                <ArrowUpIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Soft Floating Quick Action Dock */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
        {aduanOpen && (
          <div className="w-72 rounded-2xl bg-white border border-slate-200 shadow-xl p-4 text-slate-800 mb-1">
            <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-slate-100">
              <span className="text-xs font-bold text-slate-900">
                Nomor Aduan Resmi
              </span>
              <button
                type="button"
                onClick={() => setAduanOpen(false)}
                aria-label="Tutup hotline"
                className="text-slate-400 hover:text-slate-700"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2 text-xs">
              <div className="p-2 rounded-lg bg-slate-50 flex items-center justify-between">
                <span className="text-slate-600">UPTD PKB</span>
                <strong className="text-slate-900">(0281) 643944</strong>
              </div>
              <div className="p-2 rounded-lg bg-slate-50 flex items-center justify-between">
                <span className="text-slate-600">Traffic Light / ATCS</span>
                <strong className="text-slate-900">081-1266-2002</strong>
              </div>
              <div className="p-2 rounded-lg bg-slate-50 flex items-center justify-between">
                <span className="text-slate-600">LPJU</span>
                <strong className="text-slate-900">0811-292-455</strong>
              </div>
              <Link
                href="/page/29308/layanan-aduan"
                onClick={() => setAduanOpen(false)}
                className="block w-full text-center py-2 rounded-lg bg-orange-600 hover:bg-orange-700 font-semibold text-white transition-colors mt-2"
              >
                Detail Layanan Aduan →
              </Link>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAduanOpen((prev) => !prev)}
            className="px-3.5 py-2 rounded-full bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold shadow-md flex items-center gap-1.5 transition-colors"
          >
            <PhoneIcon className="w-3.5 h-3.5" />
            <span>Aduan</span>
          </button>
          <a
            href="#top"
            aria-label="Kembali ke atas"
            className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-900 text-white flex items-center justify-center shadow-md transition-colors"
          >
            <ArrowUpIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </>
  );
}
