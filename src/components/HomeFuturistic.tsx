"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  BERITA_POSTS,
  DOWNLOAD_FILES,
  FOOTER_DESA,
  FOOTER_SKPD,
  GALLERY_ITEMS,
  HERO_SLIDES,
  INFORMASI_POSTS,
  PELAYANAN_POSTS,
  POPULAR_POSTS,
  SITE_INFO,
  SKPD_POSTS,
  TAGS,
  TOP_MENU,
  VISITOR_COUNTER,
  GalleryItem,
} from "@/data/dinhubData";
import {
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  DownloadIcon,
  ExternalLinkIcon,
  EyeIcon,
  FileTextIcon,
  GlobeIcon,
  MapPinIcon,
  PhoneIcon,
  SearchIcon,
  ShieldCheckIcon,
  UsersIcon,
  XIcon,
} from "./Icons";

function AnimatedNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1000;
          const start = performance.now();

          function tick(now: number) {
            const elapsed = now - start;
            const progress = Math.min(1, elapsed / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setVal(Math.round(target * eased));
            if (progress < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {val.toLocaleString("id-ID")}
      {suffix}
    </span>
  );
}

const BANNER_SLIDES = [
  {
    eyebrow: "SELAMAT DATANG",
    title: "DINAS PERHUBUNGAN KABUPATEN BANYUMAS",
    subtitle:
      "Melayani masyarakat Banyumas dalam penyelenggaraan prasarana lalu lintas, pengujian kendaraan bermotor, angkutan, keselamatan jalan, dan perparkiran.",
    image: "/images/galeri-atcs.jpg",
    ctaLabel: "Lihat Layanan",
    ctaHref: "#layanan",
  },
  {
    eyebrow: "KABAR TERKINI",
    title: HERO_SLIDES[0].title,
    subtitle: HERO_SLIDES[0].excerpt,
    image: HERO_SLIDES[0].image,
    ctaLabel: "Baca Berita",
    ctaHref: `/read/${HERO_SLIDES[0].slug}`,
  },
  {
    eyebrow: "INFORMASI PUBLIK",
    title: HERO_SLIDES[1].title,
    subtitle: HERO_SLIDES[1].excerpt,
    image: HERO_SLIDES[1].image,
    ctaLabel: "Lihat Statistik",
    ctaHref: `/read/${HERO_SLIDES[1].slug}`,
  },
  {
    eyebrow: "PENGADUAN & PELAYANAN",
    title: HERO_SLIDES[2].title,
    subtitle: HERO_SLIDES[2].excerpt,
    image: HERO_SLIDES[2].image,
    ctaLabel: "Layanan Aduan",
    ctaHref: "/page/29308/layanan-aduan",
  },
];

export default function HomeFuturistic() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [aboutTab, setAboutTab] = useState<"profil" | "visimisi" | "atcs">("profil");
  const [serviceTab, setServiceTab] = useState<"semua" | "pkb" | "lalin" | "ppid">("semua");
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const [newsTab, setNewsTab] = useState<"berita" | "informasi" | "popular" | "skpd">("berita");
  const [tglAwal, setTglAwal] = useState("");
  const [tglAkhir, setTglAkhir] = useState("");
  const [appliedRange, setAppliedRange] = useState<{ start: string; end: string } | null>(null);

  const deckPhotos = GALLERY_ITEMS.slice(0, 6);
  const [deckIdx, setDeckIdx] = useState(0);
  const [explorerTab, setExplorerTab] = useState<"galeri" | "download" | "tags">("galeri");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [ecoTab, setEcoTab] = useState<"portal" | "skpd" | "desa">("portal");

  useEffect(() => {
    const t = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 6500);
    return () => clearInterval(t);
  }, []);

  function copyHotline(num: string) {
    navigator.clipboard?.writeText(num).catch(() => {});
    setCopiedPhone(num);
    setTimeout(() => setCopiedPhone(null), 2000);
  }

  const filteredBerita = useMemo(() => {
    if (!appliedRange) return BERITA_POSTS;
    return BERITA_POSTS.filter((p) => {
      const a = appliedRange.start ? p.isoDate >= appliedRange.start : true;
      const b = appliedRange.end ? p.isoDate <= appliedRange.end : true;
      return a && b;
    });
  }, [appliedRange]);

  const activePosts =
    newsTab === "berita"
      ? filteredBerita
      : newsTab === "informasi"
      ? INFORMASI_POSTS
      : newsTab === "popular"
      ? POPULAR_POSTS
      : SKPD_POSTS;

  const serviceCards = [
    ...PELAYANAN_POSTS.map((p) => ({
      id: p.slug,
      cat: "pkb" as const,
      tag: "UPTD PKB",
      title: p.title,
      desc: p.excerpt,
      image: p.image,
      href: `/read/${p.slug}`,
    })),
    {
      id: "atcs-banyumas",
      cat: "lalin" as const,
      tag: "Lalu Lintas",
      title: "ATCS Kabupaten Banyumas",
      desc: "Sistem pengendalian lalu lintas terkoordinasi di persimpangan dengan pantauan CCTV dan prioritas kendaraan darurat.",
      image: "/images/atcs-hero.jpg",
      href: "/page/21223/atcs",
    },
    {
      id: "satgas-parkir",
      cat: "lalin" as const,
      tag: "Perparkiran",
      title: "Layanan Pengaduan Satgas Parkir",
      desc: "Pelaporan ketertiban parkir, tarif retribusi parkir, dan pengawasan juru parkir Kabupaten Banyumas.",
      image: "/images/info-satgas-parkir.jpg",
      href: "/read/layanan-pengaduan-satgas-parkir",
    },
    {
      id: "layanan-aduan-terpadu",
      cat: "lalin" as const,
      tag: "Pengaduan",
      title: "Pengaduan LPJU, Traffic Light & PKB",
      desc: "Kanal aduan lampu jalan mati (0811-292-455), ATCS (081-1266-2002), dan PKB ((0281) 643944).",
      image: "/images/aduan-pkb.jpg",
      href: "/page/29308/layanan-aduan",
    },
    {
      id: "ppid-permohonan",
      cat: "ppid" as const,
      tag: "PPID",
      title: "Form Permohonan Informasi Publik",
      desc: "Pengajuan permohonan informasi publik secara daring sesuai UU Keterbukaan Informasi Publik.",
      image: "/images/galeri-informasi-publik.jpg",
      href: "/permohonan",
    },
    {
      id: "maklumat-layanan",
      cat: "ppid" as const,
      tag: "Standar Pelayanan",
      title: "Maklumat Layanan & SKM 2026",
      desc: "Komitmen mutu pelayanan publik dan hasil Survey Kepuasan Masyarakat Semester 1 Tahun 2026.",
      image: "/images/info-skm-2026.jpg",
      href: "/page/20794/maklumat-layanan",
    },
  ];

  const visibleServices =
    serviceTab === "semua"
      ? serviceCards
      : serviceCards.filter((s) => s.cat === serviceTab);

  const currentHero = BANNER_SLIDES[heroIdx];

  return (
    <div className="w-full">
      {/* =======================================================
          1. SOFT FULLSCREEN HERO BANNER (Sidoarjo-style clean framing)
         ======================================================= */}
      <section className="relative min-h-[86vh] flex items-center justify-center bg-slate-900 text-white overflow-hidden pt-28 pb-16">
        <img
          src={currentHero.image}
          alt={currentHero.title}
          className="absolute inset-0 w-full h-full object-cover opacity-45 transition-opacity duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/75 via-slate-900/55 to-slate-900/85" />

        {/* Subtle Hero Arrows */}
        <button
          type="button"
          onClick={() =>
            setHeroIdx((prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length)
          }
          aria-label="Slide sebelumnya"
          className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/30 hover:bg-orange-600 border border-white/20 items-center justify-center transition-colors"
        >
          <ChevronLeftIcon className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => setHeroIdx((prev) => (prev + 1) % BANNER_SLIDES.length)}
          aria-label="Slide berikutnya"
          className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/30 hover:bg-orange-600 border border-white/20 items-center justify-center transition-colors"
        >
          <ChevronRightIcon className="w-5 h-5" />
        </button>

        {/* Centered Editorial Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex justify-center mb-5">
            <img
              src={SITE_INFO.logo}
              alt="Logo Kabupaten Banyumas"
              className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-md"
            />
          </div>

          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-orange-300 mb-3">
            {currentHero.eyebrow}
          </p>

          <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight text-white drop-shadow-sm">
            {currentHero.title}
          </h1>

          <p className="mt-4 text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            {currentHero.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={currentHero.ctaHref}
              className="px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold shadow-sm transition-colors"
            >
              {currentHero.ctaLabel}
            </Link>
            <Link
              href="/page/224/alamat-kontak"
              className="px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-sm font-medium backdrop-blur-sm transition-colors"
            >
              Alamat & Kontak
            </Link>
          </div>

          {/* Minimal Slide Indicators */}
          <div className="mt-10 flex items-center justify-center gap-2">
            {BANNER_SLIDES.map((s, idx) => (
              <button
                key={s.title}
                type="button"
                onClick={() => setHeroIdx(idx)}
                aria-label={`Pilih slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === heroIdx
                    ? "w-8 bg-orange-500"
                    : "w-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================
          2. PROFIL & TENTANG DINAS (#about)
         ======================================================= */}
      <section id="about" className="py-16 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Image Frame */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50">
                <img
                  src={
                    aboutTab === "profil"
                      ? "/images/galeri-atcs.jpg"
                      : aboutTab === "visimisi"
                      ? "/images/visi-misi-1.jpg"
                      : "/images/atcs-hero.jpg"
                  }
                  alt="Dinas Perhubungan Kabupaten Banyumas"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>
            </div>

            {/* Right Description + Interactive Tabs */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                  Dinas Perhubungan
                  <span className="block text-orange-600">Kabupaten Banyumas</span>
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { key: "profil", label: "Tugas & Dasar Hukum" },
                    { key: "visimisi", label: "Visi & Misi" },
                    { key: "atcs", label: "ATCS Banyumas" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setAboutTab(t.key)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      aboutTab === t.key
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-orange-50 hover:text-orange-700"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {aboutTab === "profil" && (
                <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                  <p>
                    Dinas Perhubungan Kabupaten Banyumas dibentuk berdasarkan{" "}
                    <strong>Peraturan Daerah Kabupaten Banyumas Nomor 16 Tahun 2016</strong>{" "}
                    juncto <strong>Peraturan Bupati Nomor 68 Tahun 2016</strong> untuk membantu Bupati dalam melaksanakan urusan pemerintahan bidang perhubungan yang menjadi kewenangan daerah.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {[
                      "Prasarana Lalu Lintas Jalan",
                      "Teknik Sarana & Angkutan",
                      "Keselamatan LLAJ",
                      "Pelayanan Terminal & Parkir",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 text-xs font-medium text-slate-700"
                      >
                        <ShieldCheckIcon className="w-4 h-4 text-orange-600 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {aboutTab === "visimisi" && (
                <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                  <p>
                    Visi dan Misi Dinas Perhubungan Kabupaten Banyumas diselaraskan dengan arah pembangunan daerah guna mewujudkan transportasi yang selamat, tertib, lancar, serta pelayanan publik menuju Zona Integritas WBK.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Link
                      href="/page/220/visi-dan-misi"
                      className="px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold transition-colors"
                    >
                      Lihat Visi & Misi
                    </Link>
                    <Link
                      href="/page/221/sejarah-dasar-hukum-pembentukan"
                      className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                    >
                      Sejarah & Dasar Hukum
                    </Link>
                  </div>
                </div>
              )}

              {aboutTab === "atcs" && (
                <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                  <p>
                    <strong>Area Traffic Control System (ATCS)</strong> mengoptimalkan kinerja jaringan jalan di persimpangan secara responsif melalui kamera pemantau (CCTV), wall map, local controller, serta pemberian prioritas kendaraan darurat.
                  </p>
                  <Link
                    href="/page/21223/atcs"
                    className="inline-block px-4 py-2 rounded-lg bg-slate-900 hover:bg-orange-600 text-white text-xs font-semibold transition-colors"
                  >
                    Selengkapnya tentang ATCS →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================
          3. STATISTIK PENGUNJUNG (Clean Soft Navy Band)
         ======================================================= */}
      <section className="py-12 bg-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { label: "Pengunjung Hari Ini", value: 25 },
              { label: "Minggu Ini", value: 232 },
              { label: "Bulan Ini", value: 569 },
              { label: "Tahun Ini", value: 14817 },
              { label: "Total Pengunjung", value: 133781 },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-white/5 border border-white/10 p-4 text-center"
              >
                <UsersIcon className="w-5 h-5 mx-auto mb-2 text-orange-400" />
                <p className="text-[11px] font-medium text-slate-300">{stat.label}</p>
                <p className="text-2xl font-bold text-white mt-1">
                  <AnimatedNumber target={stat.value} />
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-300">
            <span>
              Post Terpopuler:{" "}
              <Link
                href={`/read/${VISITOR_COUNTER.topPost.slug}`}
                className="text-orange-300 hover:underline font-semibold"
              >
                {VISITOR_COUNTER.topPost.title}
              </Link>
            </span>
            <span className="font-semibold text-white">
              <AnimatedNumber target={17401} suffix=" Pembaca" />
            </span>
          </div>
        </div>
      </section>

      {/* =======================================================
          4. LAYANAN DINAS PERHUBUNGAN (Clean Interactive Cards)
         ======================================================= */}
      <section id="layanan" className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Layanan di Dinas Perhubungan Kabupaten Banyumas
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Informasi layanan pengujian kendaraan bermotor, lalu lintas, perparkiran, dan keterbukaan informasi publik.
            </p>
          </div>

          {/* Soft Hotline Quick-Copy Strip */}
          <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { title: "UPTD Pengujian Kendaraan (PKB)", num: "(0281) 643944" },
              { title: "Rambu / Traffic Light / ATCS", num: "081-1266-2002" },
              { title: "Lampu Penerangan Jalan (LPJU)", num: "0811-292-455" },
            ].map((h) => (
              <button
                key={h.num}
                type="button"
                onClick={() => copyHotline(h.num)}
                className="flex items-center justify-between p-4 rounded-xl bg-white hover:border-orange-300 border border-slate-200 shadow-xs transition-all text-left group"
              >
                <div>
                  <span className="block text-[11px] text-slate-500">{h.title}</span>
                  <span className="text-sm font-bold text-slate-900 inline-flex items-center gap-1.5 mt-0.5">
                    <PhoneIcon className="w-3.5 h-3.5 text-orange-600" />
                    {h.num}
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-slate-100 group-hover:bg-orange-50 text-[11px] font-semibold text-slate-600 group-hover:text-orange-700 transition-colors">
                  {copiedPhone === h.num ? "Tersalin ✓" : "Salin"}
                </span>
              </button>
            ))}
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-7">
            {(
              [
                { key: "semua", label: "Semua Layanan" },
                { key: "pkb", label: "Pengujian Kendaraan (PKB)" },
                { key: "lalin", label: "ATCS, Parkir & Aduan" },
                { key: "ppid", label: "PPID & Standar Layanan" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setServiceTab(tab.key)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                  serviceTab === tab.key
                    ? "bg-orange-600 text-white"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-orange-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleServices.map((srv) => (
              <article
                key={srv.id}
                className="group rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-md hover:border-orange-200 transition-all flex flex-col"
              >
                <Link
                  href={srv.href}
                  className="block aspect-[16/10] bg-slate-100 overflow-hidden relative"
                >
                  <img
                    src={srv.image}
                    alt={srv.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md bg-slate-900/75 text-[10px] font-semibold text-white">
                    {srv.tag}
                  </span>
                </Link>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug mb-1.5 group-hover:text-orange-600 transition-colors">
                      <Link href={srv.href}>{srv.title}</Link>
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                      {srv.desc}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <Link
                      href={srv.href}
                      className="inline-flex items-center text-xs font-semibold text-orange-600 hover:text-orange-700"
                    >
                      Selengkapnya →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================
          5. BERITA & INFORMASI TERKINI
         ======================================================= */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Berita & Informasi Terkini
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Publikasi kegiatan, informasi layanan, dan berita lintas SKPD Kabupaten Banyumas.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200/80">
              {(
                [
                  { key: "berita", label: "Berita (6)" },
                  { key: "informasi", label: "Informasi (6)" },
                  { key: "popular", label: "Popular (4)" },
                  { key: "skpd", label: "SKPD (4)" },
                ] as const
              ).map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setNewsTab(t.key)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    newsTab === t.key
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {newsTab === "berita" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (tglAwal || tglAkhir) {
                  setAppliedRange({ start: tglAwal, end: tglAkhir });
                }
              }}
              className="mb-6 p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-end gap-3"
            >
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Dari Tanggal
                </label>
                <input
                  type="date"
                  value={tglAwal}
                  onChange={(e) => setTglAwal(e.target.value)}
                  required
                  className="px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-orange-500"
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
                  className="px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-orange-500"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold transition-colors"
              >
                <SearchIcon className="w-3.5 h-3.5" />
                <span>Cari</span>
              </button>
              {appliedRange && (
                <button
                  type="button"
                  onClick={() => {
                    setTglAwal("");
                    setTglAkhir("");
                    setAppliedRange(null);
                  }}
                  className="px-3.5 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold transition-colors"
                >
                  Reset
                </button>
              )}
            </form>
          )}

          {activePosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {activePosts.map((post) => (
                <article
                  key={`${newsTab}-${post.slug}`}
                  className="group rounded-2xl border border-slate-200/90 bg-white hover:border-orange-200 hover:shadow-md transition-all overflow-hidden flex flex-col"
                >
                  <Link
                    href={`/read/${post.slug}`}
                    className="block aspect-[16/10] bg-slate-100 overflow-hidden relative"
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900/75 text-[11px] font-medium text-white">
                      <CalendarIcon className="w-3 h-3 text-orange-400" />
                      {post.sourceDomain ? post.sourceDomain : post.date}
                    </span>
                  </Link>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-orange-600 transition-colors">
                        <Link href={`/read/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p className="mt-2 text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        {post.views !== undefined && (
                          <>
                            <EyeIcon className="w-3.5 h-3.5 text-slate-400" />
                            {post.views.toLocaleString("id-ID")}
                          </>
                        )}
                      </span>
                      <Link
                        href={`/read/${post.slug}`}
                        className="font-semibold text-orange-600 hover:text-orange-700"
                      >
                        Baca →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center text-sm text-slate-500">
              Tidak ada berita pada rentang tanggal tersebut.
            </div>
          )}
        </div>
      </section>

      {/* =======================================================
          6. DOKUMENTASI KEGIATAN (Soft Sidoarjo Stacked Photo Deck + Explorer)
         ======================================================= */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Dokumentasi Kegiatan & Arsip Publik
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Galeri foto kegiatan, dokumen peraturan bupati, dan kategori informasi publik.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Sidoarjo-inspired Stacked Photo Deck (soft white photo borders) */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-72 h-72 sm:w-80 sm:h-80">
                {deckPhotos.map((item, idx) => {
                  const offset = (idx - deckIdx + deckPhotos.length) % deckPhotos.length;
                  const rotations = [0, 7, -6, 10, -8, 4];
                  const rot = rotations[offset % rotations.length];
                  const z = deckPhotos.length - offset;
                  const scale = Math.max(0.85, 1 - offset * 0.03);
                  const tx = offset * 6;
                  const ty = offset * 4;

                  return (
                    <div
                      key={item.id}
                      onClick={() => {
                        if (offset === 0) {
                          setLightboxItem(item);
                        } else {
                          setDeckIdx(idx);
                        }
                      }}
                      style={{
                        zIndex: z,
                        transform: `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${scale})`,
                      }}
                      className="absolute inset-0 rounded-xl overflow-hidden border-[6px] border-white shadow-lg cursor-pointer transition-all duration-500 bg-slate-200"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <p className="text-xs font-bold text-white line-clamp-1">
                          {item.title}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setDeckIdx((prev) => (prev - 1 + deckPhotos.length) % deckPhotos.length)
                  }
                  className="px-3.5 py-2 rounded-lg bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 border border-slate-200 transition-colors"
                >
                  ← Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxItem(deckPhotos[deckIdx])}
                  className="px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-xs font-semibold text-white transition-colors"
                >
                  Lihat Foto
                </button>
                <button
                  type="button"
                  onClick={() => setDeckIdx((prev) => (prev + 1) % deckPhotos.length)}
                  className="px-3.5 py-2 rounded-lg bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 border border-slate-200 transition-colors"
                >
                  Berikutnya →
                </button>
              </div>
            </div>

            {/* Right: Soft White Explorer Card */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-100">
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { key: "galeri", label: `Galeri (${GALLERY_ITEMS.length})` },
                        { key: "download", label: `Download (${DOWNLOAD_FILES.length})` },
                        { key: "tags", label: `Tags (${TAGS.length})` },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.key}
                        type="button"
                        onClick={() => setExplorerTab(t.key)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          explorerTab === t.key
                            ? "bg-slate-900 text-white"
                            : "bg-slate-100 text-slate-600 hover:bg-orange-50 hover:text-orange-700"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                  <Link
                    href={explorerTab === "download" ? "/site/download" : "/galeri"}
                    className="text-xs font-semibold text-orange-600 hover:text-orange-700"
                  >
                    Lihat Semua →
                  </Link>
                </div>

                {explorerTab === "galeri" && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[340px] overflow-y-auto custom-scrollbar pr-1">
                    {GALLERY_ITEMS.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setLightboxItem(g)}
                        className="group rounded-xl overflow-hidden bg-slate-50 border border-slate-200 hover:border-orange-300 text-left transition-all"
                      >
                        <div className="aspect-[4/3] overflow-hidden">
                          <img
                            src={g.image}
                            alt={g.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform"
                          />
                        </div>
                        <p className="p-2 text-[11px] font-semibold text-slate-700 line-clamp-1">
                          {g.title}
                        </p>
                      </button>
                    ))}
                  </div>
                )}

                {explorerTab === "download" && (
                  <div className="space-y-3">
                    {DOWNLOAD_FILES.map((file) => (
                      <a
                        key={file.id}
                        href={file.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 hover:bg-orange-50/70 border border-slate-200 hover:border-orange-200 transition-all"
                      >
                        <div className="flex items-start gap-3">
                          <FileTextIcon className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs font-bold text-slate-900">{file.title}</p>
                            <p className="text-[11px] text-slate-500 mt-0.5">{file.description}</p>
                          </div>
                        </div>
                        <DownloadIcon className="w-4 h-4 text-slate-500 shrink-0" />
                      </a>
                    ))}
                  </div>
                )}

                {explorerTab === "tags" && (
                  <div className="flex flex-wrap gap-2">
                    {TAGS.map((tag) => (
                      <Link
                        key={tag.slug}
                        href={`/category/${tag.slug}`}
                        className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-orange-600 text-xs font-medium text-slate-700 hover:text-white transition-colors"
                      >
                        {tag.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================
          7. TAUTAN PORTAL DAERAH, SKPD & DESA
         ======================================================= */}
      <section className="py-12 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Portal Terkait Kabupaten Banyumas
              </h2>
              <p className="text-xs text-slate-500">
                Akses layanan daerah, situs SKPD, dan situs desa di Kabupaten Banyumas.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { key: "portal", label: "Portal Layanan" },
                  { key: "skpd", label: "Website SKPD (6)" },
                  { key: "desa", label: "Website Desa (6)" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setEcoTab(tab.key)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    ecoTab === tab.key
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-orange-50 hover:text-orange-700"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ecoTab === "portal" && (
              <>
                {TOP_MENU.map((item) =>
                  item.external ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-orange-300 hover:bg-white transition-all"
                    >
                      <span className="text-xs font-bold text-slate-800">{item.label}</span>
                      <ExternalLinkIcon className="w-4 h-4 text-orange-600 shrink-0" />
                    </a>
                  ) : (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-orange-300 hover:bg-white transition-all"
                    >
                      <span className="text-xs font-bold text-slate-800">{item.label}</span>
                      <MapPinIcon className="w-4 h-4 text-orange-600 shrink-0" />
                    </Link>
                  )
                )}
                <a
                  href="http://lapakaduan.banyumaskab.go.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-orange-300 hover:bg-white transition-all"
                >
                  <span className="text-xs font-bold text-slate-800">
                    Lapak Aduan Banyumas
                  </span>
                  <ExternalLinkIcon className="w-4 h-4 text-orange-600 shrink-0" />
                </a>
                <Link
                  href="/permohonan"
                  className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-orange-300 hover:bg-white transition-all"
                >
                  <span className="text-xs font-bold text-slate-800">
                    PPID Permohonan Informasi
                  </span>
                  <ShieldCheckIcon className="w-4 h-4 text-orange-600 shrink-0" />
                </Link>
              </>
            )}

            {ecoTab === "skpd" &&
              FOOTER_SKPD.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-orange-300 hover:bg-white transition-all"
                >
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800">
                    <GlobeIcon className="w-4 h-4 text-slate-500 shrink-0" />
                    {s.label}
                  </span>
                  <ExternalLinkIcon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </a>
              ))}

            {ecoTab === "desa" &&
              FOOTER_DESA.map((d) => (
                <a
                  key={d.label}
                  href={d.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-orange-300 hover:bg-white transition-all"
                >
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800">
                    <GlobeIcon className="w-4 h-4 text-slate-500 shrink-0" />
                    {d.label}
                  </span>
                  <ExternalLinkIcon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </a>
              ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-[80] bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4"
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
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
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
                onClick={() => setLightboxItem(null)}
                className="px-3.5 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold shrink-0 text-center"
              >
                Semua Galeri
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
