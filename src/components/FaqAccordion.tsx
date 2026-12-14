"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDownIcon } from "./Icons";

interface FaqItem {
  q: string;
  a: string;
  href: string;
}

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.q}
            className="rounded-xl border border-slate-200 bg-slate-50/60 overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left font-bold text-sm text-slate-900 hover:bg-orange-50/70 transition-colors"
            >
              <span>{item.q}</span>
              <ChevronDownIcon
                className={`w-4 h-4 shrink-0 text-orange-600 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-4 pb-4 pt-1 text-sm text-slate-700 border-t border-slate-200/60 bg-white">
                <p className="leading-relaxed mb-2.5">{item.a}</p>
                <Link
                  href={item.href}
                  className="inline-flex items-center text-xs font-semibold text-orange-600 hover:text-orange-700"
                >
                  Buka halaman terkait →
                </Link>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
