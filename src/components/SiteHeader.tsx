"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MAIN_MENU, SITE_INFO, TOP_MENU, NavItem } from "@/data/dinhubData";
import {
  ChevronDownIcon,
  ChevronRightIcon,
  ExternalLinkIcon,
  MenuIcon,
  SearchIcon,
  XIcon,
} from "./Icons";

function DesktopDropdownItem({
  item,
  onNavigate,
}: {
  item: NavItem;
  onNavigate: () => void;
}) {
  const [subOpen, setSubOpen] = useState(false);

  if (item.children && item.children.length > 0) {
    return (
      <div className="border-b border-slate-100 last:border-b-0">
        <button
          type="button"
          onClick={() => setSubOpen((prev) => !prev)}
          className="w-full flex items-center justify-between px-3.5 py-2 text-left text-[13px] font-medium text-slate-700 hover:bg-orange-50 hover:text-orange-700 transition-colors"
        >
          <span>{item.label}</span>
          <ChevronRightIcon
            className={`w-3.5 h-3.5 shrink-0 text-slate-400 transition-transform ${
              subOpen ? "rotate-90 text-orange-600" : ""
            }`}
          />
        </button>
        {subOpen && (
          <div className="bg-slate-50 pl-4 pr-2 py-1 space-y-0.5 border-t border-slate-100">
            {item.children.map((sub) => (
              <Link
                key={sub.label}
                href={sub.href}
                onClick={onNavigate}
                className="block px-2.5 py-1.5 rounded text-xs text-slate-600 hover:bg-orange-100/70 hover:text-orange-700 transition-colors"
              >
                {sub.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
        className="flex items-center justify-between px-3.5 py-2 text-[13px] font-medium text-slate-700 hover:bg-orange-50 hover:text-orange-700 border-b border-slate-100 last:border-b-0 transition-colors"
      >
        <span>{item.label}</span>
        <ExternalLinkIcon className="w-3.5 h-3.5 shrink-0 text-slate-400" />
      </a>
    );
  }

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className="block px-3.5 py-2 text-[13px] font-medium text-slate-700 hover:bg-orange-50 hover:text-orange-700 border-b border-slate-100 last:border-b-0 transition-colors"
    >
      {item.label}
    </Link>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({});
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      router.push(`/search?q=${encodeURIComponent(q)}`);
      setSearchOpen(false);
      setMobileOpen(false);
    }
  }

  function toggleMobileItem(key: string) {
    setMobileExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  const isLightHeader = !isHome || scrolled || mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isLightHeader
            ? "bg-white/95 backdrop-blur-md text-slate-800 border-b border-slate-200/90 shadow-sm"
            : "bg-gradient-to-b from-slate-900/75 via-slate-900/40 to-transparent text-white"
        }`}
      >
        {/* Top Utility Strip */}
        <div
          className={`border-b text-[11px] transition-colors ${
            isLightHeader
              ? "border-slate-100 bg-slate-50/90 text-slate-600"
              : "border-white/15 bg-black/20 text-slate-200"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2 py-1.5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {TOP_MENU.map((item) =>
                item.external ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-orange-600 transition-colors inline-flex items-center gap-1"
                  >
                    <span>{item.label}</span>
                    <ExternalLinkIcon className="w-2.5 h-2.5 opacity-60" />
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="hover:text-orange-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </div>

            <div className="hidden md:flex items-center gap-3 text-[11px]">
              <span>
                Telp: <strong>{SITE_INFO.phone}</strong>
              </span>
              <span className="opacity-40">|</span>
              <span>
                ATCS: <strong>081-1266-2002</strong>
              </span>
              <span className="opacity-40">|</span>
              <span>
                LPJU: <strong>0811-292-455</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div ref={navRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 h-16">
            {/* Brand Logo */}
            <Link href="/" className="flex items-center gap-3 shrink-0">
              <img
                src={SITE_INFO.logo}
                alt="Logo Pemerintah Kabupaten Banyumas"
                className="w-10 h-10 object-contain"
              />
              <div className="leading-tight">
                <span
                  className={`block text-sm font-bold ${
                    isLightHeader ? "text-slate-900" : "text-white"
                  }`}
                >
                  Dinas Perhubungan
                </span>
                <span className="block text-[11px] font-semibold text-orange-500">
                  Kabupaten Banyumas
                </span>
              </div>
            </Link>

            {/* Desktop Menu */}
            <nav aria-label="Menu Utama" className="hidden xl:flex items-center gap-0.5">
              <Link
                href="/"
                className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  isHome
                    ? isLightHeader
                      ? "text-orange-600 bg-orange-50"
                      : "text-orange-300 bg-white/10"
                    : isLightHeader
                    ? "text-slate-700 hover:text-orange-600 hover:bg-slate-100"
                    : "text-white hover:bg-white/10"
                }`}
              >
                Beranda
              </Link>

              {MAIN_MENU.map((item) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const isOpen = activeDropdown === item.label;

                if (!hasChildren) {
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                        isLightHeader
                          ? "text-slate-700 hover:text-orange-600 hover:bg-slate-100"
                          : "text-white/95 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(item.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setActiveDropdown((prev) => (prev === item.label ? null : item.label))
                      }
                      className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                        isOpen
                          ? "bg-orange-600 text-white"
                          : isLightHeader
                          ? "text-slate-700 hover:text-orange-600 hover:bg-slate-100"
                          : "text-white/95 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDownIcon
                        className={`w-3 h-3 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && item.children && (
                      <div
                        className={`absolute top-full left-0 mt-1 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-50 max-h-[70vh] overflow-y-auto custom-scrollbar ${
                          item.children.length > 14 ? "w-80" : "w-72"
                        }`}
                      >
                        {item.children.map((child) => (
                          <DesktopDropdownItem
                            key={child.label}
                            item={child}
                            onNavigate={() => setActiveDropdown(null)}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Search & Mobile Trigger */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Buka Pencarian"
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                  isLightHeader
                    ? "bg-slate-100 hover:bg-orange-50 text-slate-700 hover:text-orange-700 border-slate-200"
                    : "bg-white/15 hover:bg-white/25 text-white border-white/20"
                }`}
              >
                <SearchIcon className="w-4 h-4" />
                <span className="hidden sm:inline">Cari</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label="Buka Menu Navigasi"
                className="xl:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold transition-colors"
              >
                {mobileOpen ? <XIcon className="w-4 h-4" /> : <MenuIcon className="w-4 h-4" />}
                <span>Menu</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="xl:hidden bg-white text-slate-800 border-t border-slate-200 max-h-[75vh] overflow-y-auto shadow-lg">
            <nav className="max-w-7xl mx-auto px-4 py-3 space-y-1">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-semibold hover:bg-orange-50 hover:text-orange-700"
              >
                Beranda
              </Link>
              {MAIN_MENU.map((item) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const isExpanded = !!mobileExpanded[item.label];

                if (!hasChildren) {
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-2.5 rounded-lg text-sm font-semibold hover:bg-orange-50 hover:text-orange-700"
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <div key={item.label} className="rounded-lg bg-slate-50 border border-slate-200/70">
                    <button
                      type="button"
                      onClick={() => toggleMobileItem(item.label)}
                      className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-left hover:text-orange-600"
                    >
                      <span>{item.label}</span>
                      <ChevronDownIcon
                        className={`w-4 h-4 transition-transform ${
                          isExpanded ? "rotate-180 text-orange-600" : ""
                        }`}
                      />
                    </button>
                    {isExpanded && item.children && (
                      <div className="px-3 pb-2.5 space-y-1 border-t border-slate-200/70 pt-1.5">
                        {item.children.map((child) => {
                          const childKey = `${item.label}-${child.label}`;
                          const childExpanded = !!mobileExpanded[childKey];

                          if (child.children && child.children.length > 0) {
                            return (
                              <div key={child.label} className="pl-2">
                                <button
                                  type="button"
                                  onClick={() => toggleMobileItem(childKey)}
                                  className="w-full flex items-center justify-between py-1.5 text-xs font-medium text-slate-700 hover:text-orange-600"
                                >
                                  <span>{child.label}</span>
                                  <ChevronRightIcon
                                    className={`w-3.5 h-3.5 transition-transform ${
                                      childExpanded ? "rotate-90 text-orange-600" : ""
                                    }`}
                                  />
                                </button>
                                {childExpanded && (
                                  <div className="pl-3 space-y-1 border-l border-slate-300 ml-1">
                                    {child.children.map((sub) => (
                                      <Link
                                        key={sub.label}
                                        href={sub.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="block py-1 text-xs text-slate-600 hover:text-orange-600"
                                      >
                                        {sub.label}
                                      </Link>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          }

                          return child.external ? (
                            <a
                              key={child.label}
                              href={child.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block pl-2 py-1.5 text-xs text-slate-700 hover:text-orange-600"
                            >
                              {child.label} ↗
                            </a>
                          ) : (
                            <Link
                              key={child.label}
                              href={child.href}
                              onClick={() => setMobileOpen(false)}
                              className="block pl-2 py-1.5 text-xs text-slate-700 hover:text-orange-600"
                            >
                              {child.label}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      {/* Clean Search Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[70] bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSearchOpen(false)}
        >
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Tutup pencarian"
            className="absolute top-6 right-6 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors"
          >
            <XIcon className="w-5 h-5" />
          </button>

          <div
            className="w-full max-w-xl bg-white rounded-2xl p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs font-semibold text-slate-500 mb-2">
              Cari informasi di Dinas Perhubungan Kab. Banyumas
            </p>
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ketik kata kunci berita, PKB, parkir, ATCS..."
                className="w-full bg-slate-50 border border-slate-200 focus:border-orange-500 rounded-xl px-4 py-3 pr-14 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white"
              />
              <button
                type="submit"
                aria-label="Cari sekarang"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white transition-colors"
              >
                <SearchIcon className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-slate-400">Kata kunci:</span>
              {["PKB", "Parkir", "ATCS", "Gratifikasi", "SKM 2026"].map((kw) => (
                <button
                  key={kw}
                  type="button"
                  onClick={() => {
                    router.push(`/search?q=${encodeURIComponent(kw)}`);
                    setSearchOpen(false);
                  }}
                  className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-orange-100 text-slate-700 hover:text-orange-700 transition-colors"
                >
                  {kw}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
