import React from "react";
import { DOWNLOAD_FILES } from "@/data/dinhubData";
import Sidebar from "@/components/Sidebar";
import { DownloadIcon, FileTextIcon } from "@/components/Icons";

export default function DownloadPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-8">
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-6">
          <div className="border-b border-slate-100 pb-4 mb-5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600">
              Dokumen Publik & Regulasi
            </span>
            <h1 className="text-xl font-extrabold text-slate-900">File Download</h1>
          </div>

          <div className="space-y-3">
            {DOWNLOAD_FILES.map((file) => (
              <div
                key={file.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-orange-200 transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                    <FileTextIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600">
                      {file.category}
                    </span>
                    <h2 className="text-sm font-bold text-slate-900">{file.title}</h2>
                    <p className="text-xs text-slate-600 mt-0.5">{file.description}</p>
                  </div>
                </div>
                <a
                  href={file.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-orange-600 text-white text-xs font-bold shrink-0 transition-colors"
                >
                  <DownloadIcon className="w-4 h-4" />
                  <span>Unduh PDF</span>
                </a>
              </div>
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
