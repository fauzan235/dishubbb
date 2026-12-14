"use client";

import React, { useState } from "react";
import { ShieldCheckIcon } from "./Icons";

export default function PpidForm({ mode }: { mode: "permohonan" | "keberatan" }) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center space-y-3">
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
          <ShieldCheckIcon className="w-6 h-6" />
        </div>
        <h2 className="text-base font-bold text-emerald-900">
          {mode === "permohonan"
            ? "Simulasi Permohonan Informasi Dicatat"
            : "Simulasi Pengajuan Keberatan Dicatat"}
        </h2>
        <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto leading-relaxed">
          Tampilan antarmuka formulir PPID telah siap. Hubungkan endpoint backend untuk menyimpan dan memproses pengajuan secara langsung.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-colors"
        >
          Buat Pengajuan Baru
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Nama Lengkap Pemohon *
          </label>
          <input
            type="text"
            required
            placeholder="Masukkan nama sesuai KTP"
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-orange-500"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            NIK / Nomor Identitas *
          </label>
          <input
            type="text"
            required
            placeholder="16 digit NIK"
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-orange-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Alamat Email *
          </label>
          <input
            type="email"
            required
            placeholder="nama@email.com"
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-orange-500"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Nomor Telepon / WhatsApp *
          </label>
          <input
            type="tel"
            required
            placeholder="08xxxxxxxxxx"
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-orange-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1">
          Alamat Lengkap *
        </label>
        <input
          type="text"
          required
          placeholder="Jalan, RT/RW, Desa/Kelurahan, Kecamatan, Kabupaten"
          className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-orange-500"
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1">
          {mode === "permohonan"
            ? "Rincian Informasi yang Dibutuhkan *"
            : "Nomor Registrasi & Alasan Pengajuan Keberatan *"}
        </label>
        <textarea
          rows={4}
          required
          placeholder={
            mode === "permohonan"
              ? "Jelaskan secara spesifik dokumen atau informasi publik yang diminta..."
              : "Sebutkan nomor permohonan informasi sebelumnya dan alasan pengajuan keberatan..."
          }
          className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-orange-500"
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1">
          {mode === "permohonan"
            ? "Tujuan Penggunaan Informasi *"
            : "Keterangan Tambahan"}
        </label>
        <textarea
          rows={2}
          required={mode === "permohonan"}
          placeholder="Contoh: Penelitian akademis, pengawasan publik, atau keperluan administrasi"
          className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-orange-500"
        />
      </div>

      <button
        type="submit"
        className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold transition-colors"
      >
        {mode === "permohonan"
          ? "Kirim Permohonan Informasi"
          : "Kirim Pengajuan Keberatan"}
      </button>
    </form>
  );
}
