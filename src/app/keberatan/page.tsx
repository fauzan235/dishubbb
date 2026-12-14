import React from "react";
import Sidebar from "@/components/Sidebar";
import PpidForm from "@/components/PpidForm";

export default function KeberatanPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-8">
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-7">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-700 text-[11px] font-bold uppercase tracking-wider mb-2">
            PPID Pembantu Dinhub Banyumas
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2">
            Form Pengajuan Keberatan Informasi Publik
          </h1>
          <p className="text-sm text-slate-600 mb-6 pb-4 border-b border-slate-100">
            Formulir ini digunakan apabila pemohon informasi publik mengajukan keberatan atas tanggapan atau penolakan permohonan informasi oleh PPID.
          </p>

          <PpidForm mode="keberatan" />
        </section>
      </div>

      <div className="lg:col-span-4">
        <Sidebar />
      </div>
      </div>
    </div>
  );
}
