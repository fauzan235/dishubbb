export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  children?: NavItem[];
}

export interface PostItem {
  slug: string;
  title: string;
  date: string;
  isoDate: string; // YYYY-MM-DD for date-range filtering
  category: "Berita" | "Informasi" | "Pelayanan" | "Popular" | "SKPD";
  tags: string[];
  excerpt: string;
  image: string;
  bodyImage?: string;
  views?: number;
  sourceDomain?: string;
  externalUrl: string;
  paragraphs?: string[];
}

export interface GalleryItem {
  id: string;
  slug: string;
  title: string;
  image: string;
  category: string;
  description: string;
  externalUrl: string;
}

export interface DownloadItem {
  id: string;
  title: string;
  description: string;
  category: string;
  url: string;
}

export interface PageDetail {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  category: string;
  images?: string[];
  paragraphs?: string[];
  bullets?: { heading?: string; items: string[] }[];
  contacts?: {
    title: string;
    address?: string;
    phone?: string;
    fax?: string;
    email?: string;
    instagram?: string;
    website?: string;
    hotlines?: { label: string; value: string }[];
    mapUrl?: string;
    embedQuery?: string;
  }[];
  downloads?: { label: string; url: string }[];
  faqItems?: { q: string; a: string; href: string }[];
  externalUrl: string;
}

export const SITE_INFO = {
  name: "Dinas Perhubungan",
  gov: "Pemerintah Kabupaten Banyumas",
  address: "Jl. Margantara No. 460 Tanjung, Purwokerto",
  phone: "(0281) 637211",
  shortPhone: "637211",
  email: "dinhub@banyumaskab.go.id",
  instagram: "https://www.instagram.com/dishub_bms/?hl=id",
  website: "dinhub.banyumaskab.go.id",
  logo: "/images/logo-bms.png",
  copyright: "© Copyright 2017–2026 DINKOMINFO Kabupaten Banyumas",
};

export const TOP_MENU: NavItem[] = [
  { label: "LPSE Kab. Banyumas", href: "http://lpse.banyumaskab.go.id", external: true },
  { label: "SIAP (Aspirasi & Pengaduan)", href: "http://siap.banyumaskab.go.id", external: true },
  { label: "Sipanjimas", href: "http://perizinan.banyumaskab.go.id", external: true },
  { label: "Kontak", href: "/page/224/alamat-kontak" },
];

export const MAIN_MENU: NavItem[] = [
  {
    label: "DATA PEGAWAI",
    href: "/page/213/data-pegawai",
  },
  {
    label: "Profil",
    href: "/page/220/visi-dan-misi",
    children: [
      { label: "LHKPN Pejabat Struktural", href: "/page/28923/lhkpn-pejabat-struktural" },
      {
        label: "Tugas dan Fungsi",
        href: "#",
        children: [
          { label: "DINAS PERHUBUNGAN KAB. BANYUMAS", href: "/page/28690/dinas-perhubungan-kab-banyumas" },
          { label: "Kepala Dinas", href: "/page/21311/kepala-dinas" },
          { label: "Sekretaris", href: "/page/226/sekretaris" },
          { label: "Kepala UPTD PKB", href: "/page/29018/kepala-uptd-pkb" },
          { label: "Kepala UPTD Sarana & Prasarana", href: "/page/29020/kepala-uptd-sarana-prasarana" },
          { label: "Kasubbag Umum & Kepagawaian", href: "/page/29017/kasubbag-umum-kepagawaian" },
          { label: "Kepala Bidang Lalu Lintas", href: "/page/21560/kepala-bidang-lalu-lintas" },
          { label: "Kasubbag Keuangan", href: "/page/21191/kasubbag-keuangan" },
          { label: "Kasubbag Perencanaan", href: "/page/24933/kasubbag-perencanaan" },
          { label: "Kepala Bidang Angkutan & Keselamatan", href: "/page/30843/kepala-bidang-angkutan-keselamatan" },
          { label: "Kepala Bidang Prasarana", href: "/page/29016/kepala-bidang-prasarana" },
          { label: "Kepala Bidang Dalop & Perparkiran", href: "/page/54312/kepala-bidang-dalop-perparkiran" },
        ],
      },
      { label: "Maklumat Layanan", href: "/page/20794/maklumat-layanan" },
      { label: "Profil Pejabat Struktural", href: "/page/28922/profil-pejabat-struktural" },
      { label: "LHKASN", href: "/page/29118/lhkasn" },
      { label: "Struktur Organisasi", href: "/page/223/struktur-organisasi" },
      { label: "Alamat Kontak", href: "/page/224/alamat-kontak" },
      { label: "Sejarah - Dasar Hukum Pembentukan", href: "/page/221/sejarah-dasar-hukum-pembentukan" },
      { label: "Visi dan Misi", href: "/page/220/visi-dan-misi" },
    ],
  },
  {
    label: "BIDANG",
    href: "/page/21223/atcs",
    children: [
      { label: "ATCS", href: "/page/21223/atcs" },
      { label: "Umum Dan Kepegawaian", href: "/page/24992/umum-dan-kepegawaian" },
      {
        label: "Bidang Lalu Lintas",
        href: "#",
        children: [
          { label: "Seksi Rekayasa Lalu Lintas", href: "/page/24944/seksi-rekayasa-lalu-lintas" },
          { label: "Seksi Manajemen Lalu Lintas", href: "/page/31365/seksi-manajemen-lalu-lintas" },
        ],
      },
      {
        label: "Pengendalian Operasional & Perparkiran",
        href: "#",
        children: [
          { label: "Seksi Pengendalian & Operasional", href: "/page/24945/seksi-pengendalian-operasional" },
          { label: "Seksi Perparkiran", href: "/page/35869/seksi-perparkiran" },
        ],
      },
      { label: "UPTD Pengujian Kendaraan Bermotor", href: "/page/21240/uptd-pengujian-kendaraan-bermotor" },
      { label: "Perencanaan", href: "/page/21312/perencanaan" },
      { label: "Keuangan", href: "/page/29104/keuangan" },
      {
        label: "Bidang Prasarana",
        href: "#",
        children: [
          { label: "Seksi Pengembangan Pemeliharaan Prasarna", href: "/page/28693/seksi-pengembangan-pemeliharaan-prasarna" },
          { label: "Seksi Terminal", href: "/page/35872/seksi-terminal" },
        ],
      },
      { label: "UPTD Pengelola Sarana & Prasarana Perhub", href: "/page/28740/uptd-pengelola-sarana-prasarana-perhub" },
      {
        label: "Bidang Angkutan & Keselamatan",
        href: "#",
        children: [
          { label: "Seksi Angkutan", href: "/page/21313/seksi-angkutan" },
          { label: "Seksi Keselamatan", href: "/page/28698/seksi-keselamatan" },
        ],
      },
    ],
  },
  {
    label: "Menu Publik",
    href: "/site/download",
    children: [
      { label: "RENCANA KERJA OPERASIONAL (RKO)", href: "/page/56693/rencana-kerja-operasional-rko" },
      { label: "Tindak Lanjut Pengaduan", href: "/page/36686/tindak-lanjut-pengaduan" },
      { label: "SURVEY KEPUASAN MASYARAKAT", href: "/page/36477/survey-kepuasan-masyarakat" },
      {
        label: "SOP",
        href: "#",
        children: [
          { label: "SOP PERENCANAAN", href: "/page/38123/sop-perencanaan" },
          { label: "Bidang Lalu Lintas & Angkutan Jalan", href: "/page/25331/bidang-lalu-lintas-angkutan-jalan" },
          { label: "UPTD Pengujian Kendaraan Bermotor", href: "/page/25032/uptd-pengujian-kendaraan-bermotor" },
          { label: "Sekretariat", href: "/page/25328/sekretariat" },
          { label: "SOP Seksi Perparkiran", href: "/page/27181/sop-seksi-perparkiran" },
        ],
      },
      { label: "Bidang Angkutan & Keselamatan", href: "/page/25332/bidang-angkutan-keselamatan" },
      {
        label: "Peraturan",
        href: "#",
        children: [
          { label: "Undang-Undang", href: "/page/248/undang-undang" },
          { label: "Peraturan Pemerintah", href: "/page/249/peraturan-pemerintah" },
          { label: "Keputusan/Peraturan Menteri", href: "/page/250/keputusanperaturan-menteri" },
          { label: "Peraturan Daerah", href: "/page/251/peraturan-daerah" },
          { label: "Keputusan/Peraturan Bupati", href: "/page/252/keputusanperaturan-bupati" },
          { label: "Surat Edaran", href: "/page/253/surat-edaran" },
          { label: "Keputusan Kepala Dinas", href: "/page/54784/keputusan-kepala-dinas" },
        ],
      },
      {
        label: "Kegiatan dan Kinerja",
        href: "#",
        children: [
          { label: "Program/Keg. SEDANG &/AKAN Dijalankan", href: "/page/29035/programkeg-sedang-akan-dijalankan" },
          { label: "Kerangka Acuan Kerja (KAK/TOR)", href: "/page/29034/kerangka-acuan-kerja-kaktor" },
          { label: "Agenda Pelaksanaan Tugas OPD", href: "/page/29033/agenda-pelaksanaan-tugas-opd" },
          { label: "Realisasi Kegiatan Triwulan", href: "/page/29032/realisasi-kegiatan-triwulan" },
          { label: "RENSTRA (RENCANA STRATEGIS)", href: "/page/15165/renstra-rencana-strategis" },
          { label: "Perjanjian Kinerja", href: "/page/31249/perjanjian-kinerja" },
          { label: "RENAKSI (Rencana Aksi)", href: "/page/36267/renaksi-rencana-aksi" },
          { label: "RTP (Rencana Tindak Pengendalian)", href: "/page/30327/rtp-rencana-tindak-pengendalian" },
          { label: "IKU (Indikator Kinerja Utama)", href: "/page/30416/iku-indikator-kinerja-utama" },
          { label: "Laporan Akuntabilitas Kinerja (LKjiP)", href: "/page/27850/laporan-akuntabilitas-kinerja-lkjip" },
          { label: "RKT (RENCANA KERJA TAHUNAN)", href: "/page/31250/rkt-rencana-kerja-tahunan" },
          { label: "CASCADING", href: "/page/55133/cascading" },
          { label: "RENCANA KERJA OPERASIONAL (RKO)", href: "/page/56693/rencana-kerja-operasional-rko" },
          { label: "Pengukuran Kinerja Tahunan", href: "/page/47844/pengukuran-kinerja-tahunan" },
          { label: "RENJA (Rencana Kerja)", href: "/page/20880/renja-rencana-kerja" },
        ],
      },
      {
        label: "Keuangan",
        href: "#",
        children: [
          { label: "NERACA", href: "/page/29031/neraca" },
          { label: "Aset dan Inventaris", href: "/page/29030/aset-dan-inventaris" },
          { label: "Laporan Keuangan Lainnya", href: "/page/29012/laporan-keuangan-lainnya" },
          { label: "CALK (Catatan atas Laporan Keuangan)", href: "/page/29029/calk-catatan-atas-laporan-keuangan" },
          { label: "LRA (Laporan Realisasi Anggaran)", href: "/page/29027/lra-laporan-realisasi-anggaran" },
          { label: "DPA (Dokumen Pelaksanaan Anggaran)", href: "/page/25422/dpa-dokumen-pelaksanaan-anggaran" },
          { label: "RKA (Rencana Kerja dan Anggaran)", href: "/page/29026/rka-rencana-kerja-dan-anggaran" },
        ],
      },
      { label: "Pengadaan Barang & Jasa", href: "/page/29105/pengadaan-barang-jasa" },
      {
        label: "Lelang",
        href: "#",
        children: [
          { label: "ATCS", href: "/page/29765/atcs" },
          { label: "GUARDRAILS", href: "/page/29766/guardrails" },
          { label: "Marka", href: "/page/29767/marka" },
          { label: "Rambu", href: "/page/29768/rambu" },
          { label: "PENGUMUMAN TENDER ULANG PARKIR BULUPITU", href: "/page/33557/pengumuman-tender-ulang-parkir-bulupitu" },
        ],
      },
      { label: "Pengaduan", href: "http://lapakaduan.banyumaskab.go.id/", external: true },
      { label: "Perjanjian Kinerja", href: "/page/31249/perjanjian-kinerja" },
      {
        label: "Informasi",
        href: "#",
        children: [{ label: "Survey Kepuasan Masyarakat", href: "/page/25033/survey-kepuasan-masyarakat" }],
      },
      { label: "Pengumuman", href: "/category/pengumuman" },
    ],
  },
  { label: "Berita", href: "/category/berita" },
  { label: "Galeri", href: "/galeri" },
  {
    label: "PELAYANAN",
    href: "/category/pelayanan",
    children: [
      {
        label: "Perparkiran",
        href: "#",
        children: [
          { label: "Prosedur Pelayanan Parkir", href: "/page/28924/prosedur-pelayanan-parkir" },
          { label: "Prosedur Pelayanan Kasir Parkir", href: "/page/28925/prosedur-pelayanan-kasir-parkir" },
          { label: "TARIF RETRIBUSI PELAYANAN PARKIR", href: "/page/37861/tarif-retribusi-pelayanan-parkir" },
        ],
      },
      {
        label: "Penerangan Jalan Umum",
        href: "#",
        children: [
          { label: "Persyaratan", href: "/page/24999/persyaratan" },
          { label: "Sistem, Mekanisme dan Prosedur", href: "/page/25002/sistem-mekanisme-dan-prosedur" },
        ],
      },
      { label: "Pelayanan Seksi Dalops", href: "/page/24964/pelayanan-seksi-dalops" },
      {
        label: "Pelayanan Perizinan Angkutan",
        href: "#",
        children: [{ label: "Alur, Persyaratan, Tarif", href: "/page/24954/alur-persyaratan-tarif" }],
      },
      {
        label: "Pengujian Kendaraan Bermotor",
        href: "#",
        children: [
          { label: "Persyaratan", href: "/page/25018/persyaratan" },
          { label: "Biaya / Tarif", href: "/page/25021/biaya-tarif" },
          { label: "Sistem, Mekanisme dan Prosedur", href: "/page/25019/sistem-mekanisme-dan-prosedur" },
          { label: "Cara Registrasi & Booking Online PKB", href: "/page/28697/cara-registrasi-booking-online-pkb" },
          { label: "Standart Pelayanan (NEW)", href: "/page/36280/standart-pelayanan-new" },
          { label: "Pamflet", href: "/page/36330/pamflet" },
          { label: "Maklumat Pelayanan (New)", href: "/page/36329/maklumat-pelayanan-new" },
          { label: "Pelayanan Khusus", href: "/page/36371/pelayanan-khusus" },
          { label: "Penyampaian Pengaduan (New)", href: "/page/36443/penyampaian-pengaduan-new" },
          { label: "Penilaian Kerja", href: "/page/36444/penilaian-kerja" },
          { label: "Visi Misi Motto Pelayanan (New)", href: "/page/36445/visi-misi-motto-pelayanan-new" },
          { label: "Sarana dan Prasarana, Fasilitas (New)", href: "/page/36364/sarana-dan-prasarana-fasilitas-new" },
          { label: "Survey Kepuasan Masyarakat (New)", href: "/page/36477/survey-kepuasan-masyarakat-new" },
          { label: "Atribut (New)", href: "/page/36638/atribut-new" },
          { label: "SK Pengelola Pengaduan", href: "/page/36636/sk-pengelola-pengaduan" },
        ],
      },
      { label: "UPTD Pengelola Sarana & Prasarana Perhubungan", href: "/page/34831/uptd-pengelola-sarana-prasarana-perhubungan" },
      { label: "Angkutan dan Keselamatan", href: "/page/34832/angkutan-dan-keselamatan" },
      {
        label: "ANDALALIN (Analisis Dampak Lalu Lintas)",
        href: "#",
        children: [
          { label: "Pamflet", href: "/page/36687/pamflet" },
          { label: "Atribut (New)", href: "/page/36688/atribut-new" },
          { label: "Standart Pelayanan (NEW)", href: "/page/36281/standart-pelayanan-new" },
          { label: "Sarana dan Prasarana, Fasilitas (New)", href: "/page/36792/sarana-dan-prasarana-fasilitas-new" },
          { label: "Sarana Pengaduan (New)", href: "/page/36795/sarana-pengaduan-new" },
          { label: "Sarana pengukuran kepuasaan pelanggan", href: "/page/36809/sarana-pengukuran-kepuasaan-pelanggan" },
        ],
      },
      { label: "PENGADUAN (Lapak Aduan Banyumas)", href: "http://lapakaduan.banyumaskab.go.id/", external: true },
      { label: "SIP BERKELAS (Sistem Informasi Pendaftaran Belajar Keselamatan Lalu Lintas)", href: "/page/52921/sip-berkelas-sistem-informasi-pendaftaran-belajar-keselamatan-lalu-lintas" },
      { label: "Buku Panduan Perhubungan SIMPKB & SIMATRA", href: "/page/52924/buku-panduan-perhubungan-simpkb-simatra" },
    ],
  },
  { label: "LAYANAN ADUAN", href: "/page/29308/layanan-aduan" },
  {
    label: "PPID",
    href: "/page/29824/sop-ppid",
    children: [
      { label: "SOP PPID", href: "/page/29824/sop-ppid" },
      { label: "Serta Merta", href: "/page/18376/serta-merta" },
      { label: "Form Permohonan Informasi", href: "/permohonan" },
      { label: "Form Keberatan", href: "/keberatan" },
      {
        label: "Daftar Informasi Publik",
        href: "#",
        children: [
          { label: "Berkala", href: "/page/19058/berkala" },
          { label: "Setiap Saat", href: "/page/18377/setiap-saat" },
        ],
      },
      { label: "SK PPID", href: "/page/25419/sk-ppid" },
      { label: "SK PENETAPAN DIP DIKECUALIKAN", href: "/page/25846/sk-penetapan-dip-dikecualikan" },
      { label: "SK PENETAPAN DIP", href: "/page/25848/sk-penetapan-dip" },
      { label: "SOP DISABILITAS", href: "/page/58795/sop-disabilitas" },
      { label: "INFORMASI YANG DIKECUALIKAN", href: "/page/28705/informasi-yang-dikecualikan" },
      { label: "Tata Cara Memperoleh Informasi Publik", href: "/page/28920/tata-cara-memperoleh-informasi-publik" },
      { label: "Alur/Skema Pengaduan (Tata Cara)", href: "/page/28921/alurskema-pengaduan-tata-cara" },
      { label: "Profil dan Struktur PPID", href: "/page/29731/profil-dan-struktur-ppid" },
      { label: "Tugas dan Fungsi PPID", href: "/page/29732/tugas-dan-fungsi-ppid" },
      { label: "DATA COVID-19", href: "/page/34490/data-covid-19" },
      { label: "LAPORAN LAYANAN INFORMASI PUBLIK", href: "/page/34830/laporan-layanan-informasi-publik" },
      { label: "SK PENETAPAN STANDART PELAYANAN", href: "/page/36229/sk-penetapan-standart-pelayanan" },
      { label: "SK ADMIN APLIKASI ELEKTRONIK", href: "/page/37806/sk-admin-aplikasi-elektronik" },
      { label: "SK ZONA INTEGRITAS", href: "/page/37807/sk-zona-integritas" },
      { label: "SK TIM UP GRATIFIKASI", href: "/page/37808/sk-tim-up-gratifikasi" },
      { label: "SOP ADMIN Dinas Perhubungan Kab Banyumas", href: "/page/37828/sop-admin-dinas-perhubungan-kab-banyumas" },
      { label: "SOP PENATAUSAHAAN BMD", href: "/page/37844/sop-penatausahaan-bmd" },
      { label: "SK Tim Pengelola Lapak Aduan", href: "/page/43016/sk-tim-pengelola-lapak-aduan" },
      { label: "SK Bupati - PLID", href: "/page/43017/sk-bupati-plid" },
      { label: "PROBIS DINHUB - PETA LEVEL 0", href: "/page/43114/probis-dinhub-peta-level-0" },
      { label: "RENCANA KERJA & RENCANA AKSI PEMBANGUNAN ZONA INTEGRITAS (ZI)", href: "/page/24966/rencana-kerja-rencana-aksi-pembangunan-zona-integritas-zi" },
      { label: "Tata Cara Mengajukan Keberatan atas Permohonan Informasi Publik", href: "/page/56643/tata-cara-mengajukan-keberatan-atas-permohonan-informasi-publik" },
      { label: "Tata cara proses penyelesaian sengketa Informasi Publik", href: "/page/56687/tata-cara-proses-penyelesaian-sengketa-informasi-publik" },
    ],
  },
  { label: "FAQ", href: "/page/52861/faq" },
];

export const HERO_SLIDES: PostItem[] = [
  {
    slug: "peningkatan-kualitas-pelayanan-tata-kelola-inovasi-terhadap-unit-pelaksana-uji-berkala-kendaraan-bermotor",
    title: "Peningkatan Kualitas Pelayanan Tata Kelola Inovasi terhadap Unit Pelaksana Uji Berkala Kendaraan Bermotor",
    date: "Rabu, 23 September 2026",
    isoDate: "2026-09-23",
    category: "Berita",
    tags: ["Berita", "Pelayanan", "Informasi"],
    excerpt:
      "Dalam rangka memberikan motivasi dan apresiasi di Daerah Kabupaten/Kota, Direktur Jenderal Perhubungan Darat memberikan penghargaan kepada unit pelaksana uji berkala kendaraan bermotor terbaik Tingkat Nasional tahun 2026.",
    image: "/images/berita-pkb.jpg",
    bodyImage: "/images/berita-pkb-body.jpg",
    views: 884,
    externalUrl:
      "https://dinhub.banyumaskab.go.id/read/peningkatan-kualitas-pelayanan-tata-kelola-inovasi-terhadap-unit-pelaksana-uji-berkala-kendaraan-bermotor",
    paragraphs: [
      "Dalam rangka memberikan motivasi dan apresiasi di Daerah Kabupaten/Kota, Direktur Jenderal Perhubungan Darat memberikan penghargaan kepada unit pelaksana uji berkala kendaraan bermotor terbaik Tingkat Nasional tahun 2026.",
      "Berdasarkan berita acara tim penilai dari Kementerian Perhubungan, UPTD PKB Kabupaten Banyumas memperoleh Total Nilai 84,5 sehingga memperoleh Penghargaan peringkat 3 terbaik dalam kategori kawasan megapolitan atau metropolitan.",
      "Acara diselenggarakan pada hari Selasa tanggal 22 September 2026 di Gedung Karsa Lt.3 Kementerian Perhubungan beralamat di Jalan Merdeka Barat No. 8 Jakarta.",
    ],
  },
  {
    slug: "statistik-penanganan-aduan-dinas-perhubungan-kab-banyumas",
    title: "Statistik Penanganan Aduan Dinas Perhubungan Kab. Banyumas",
    date: "Senin, 07 September 2026",
    isoDate: "2026-09-07",
    category: "Informasi",
    tags: ["Informasi", "Berita PPID", "Informasi Yang Tersedia Secara Berkala"],
    excerpt:
      "Rekapitulasi dan statistik penanganan aduan masyarakat yang masuk ke Dinas Perhubungan Kabupaten Banyumas melalui berbagai kanal pengaduan resmi.",
    image: "/images/info-statistik-aduan.jpg",
    bodyImage: "/images/info-statistik-body.jpg",
    views: 827,
    externalUrl:
      "https://dinhub.banyumaskab.go.id/read/statistik-penanganan-aduan-dinas-perhubungan-kab-banyumas",
    paragraphs: [
      "Publikasi berkala statistik penanganan aduan masyarakat pada Dinas Perhubungan Kabupaten Banyumas sebagai bentuk transparansi dan akuntabilitas pelayanan publik.",
    ],
  },
  {
    slug: "layanan-pengaduan-satgas-parkir",
    title: "Layanan Pengaduan Satgas Parkir",
    date: "Kamis, 03 September 2026",
    isoDate: "2026-09-03",
    category: "Informasi",
    tags: ["Informasi", "Pelayanan", "Pengumuman"],
    excerpt:
      "Informasi kanal resmi pengaduan terkait ketertiban perparkiran dan tarif retribusi parkir di wilayah Kabupaten Banyumas bersama Satgas Parkir.",
    image: "/images/info-satgas-parkir.jpg",
    bodyImage: "/images/info-satgas-body.jpg",
    views: 1169,
    externalUrl: "https://dinhub.banyumaskab.go.id/read/layanan-pengaduan-satgas-parkir",
    paragraphs: [
      "Masyarakat dapat menyampaikan pengaduan terkait pelayanan dan ketertiban perparkiran di Kabupaten Banyumas melalui kanal resmi Satgas Parkir Dinas Perhubungan Kabupaten Banyumas.",
    ],
  },
  {
    slug: "pelayanan-uptd-pengujian-kendaraan-bermotor",
    title: "Pelayanan UPTD Pengujian Kendaraan Bermotor",
    date: "Kamis, 03 September 2026",
    isoDate: "2026-09-03",
    category: "Informasi",
    tags: ["Informasi", "Pelayanan"],
    excerpt:
      "Informasi layanan uji berkala kendaraan bermotor (KIR) pada UPTD Pengujian Kendaraan Bermotor Dinas Perhubungan Kabupaten Banyumas.",
    image: "/images/info-pkb.jpg",
    bodyImage: "/images/info-pkb-body.jpg",
    views: 807,
    externalUrl: "https://dinhub.banyumaskab.go.id/read/pelayanan-uptd-pengujian-kendaraan-bermotor",
    paragraphs: [
      "Informasi jadwal, alur, dan ketentuan pelayanan pengujian kendaraan bermotor pada UPTD PKB Kabupaten Banyumas di Jl. Sultan Agung, Dusun IV Karangnanas, Sokaraja.",
    ],
  },
];

export const BERITA_POSTS: PostItem[] = [
  HERO_SLIDES[0],
  {
    slug: "stop-gratifikasi",
    title: "Stop Gratifikasi",
    date: "Senin, 24 Agustus 2026",
    isoDate: "2026-08-24",
    category: "Berita",
    tags: ["Berita", "Berita PPID"],
    excerpt:
      "Komitmen Dinas Perhubungan Kabupaten Banyumas menolak segala bentuk gratifikasi dan pungutan liar dalam penyelenggaraan pelayanan publik.",
    image: "/images/berita-gratifikasi.jpg",
    bodyImage: "/images/berita-gratifikasi-body.jpg",
    views: 730,
    externalUrl: "https://dinhub.banyumaskab.go.id/read/stop-gratifikasi",
    paragraphs: [
      "Dinas Perhubungan Kabupaten Banyumas berkomitmen penuh mewujudkan pelayanan publik yang bersih, berintegritas, dan bebas dari gratifikasi maupun pungutan liar.",
    ],
  },
  {
    slug: "dalops-dinhub-kabupaten-banyumas-melakukan-apel-untuk-pengamanan-festival-kentongan-2026",
    title: "DALOPS DINHUB KABUPATEN BANYUMAS MELAKUKAN APEL UNTUK PENGAMANAN FESTIVAL KENTONGAN 2026",
    date: "Senin, 24 Agustus 2026",
    isoDate: "2026-08-24",
    category: "Berita",
    tags: ["Berita", "Agenda Kegiatan"],
    excerpt:
      "Personel Pengendalian Operasional (Dalops) Dinas Perhubungan Kabupaten Banyumas melaksanakan apel kesiapan pengamanan arus lalu lintas Festival Kentongan 2026.",
    image: "/images/berita-kentongan.jpg",
    bodyImage: "/images/berita-kentongan-body.jpg",
    views: 764,
    externalUrl:
      "https://dinhub.banyumaskab.go.id/read/dalops-dinhub-kabupaten-banyumas-melakukan-apel-untuk-pengamanan-festival-kentongan-2026",
    paragraphs: [
      "Personel Pengendalian Operasional (Dalops) Dinas Perhubungan Kabupaten Banyumas melaksanakan apel persiapan pengamanan dan pengaturan rekayasa lalu lintas untuk mendukung kelancaran Festival Kentongan 2026 di Purwokerto.",
    ],
  },
  {
    slug: "penguatan-zona-integritas-dan-spip-menuju-wilayah-bebas-dari-korupsi-wbk",
    title: "PENGUATAN ZONA INTEGRITAS DAN SPIP MENUJU WILAYAH BEBAS DARI KORUPSI (WBK)",
    date: "Senin, 20 Juli 2026",
    isoDate: "2026-07-20",
    category: "Berita",
    tags: ["Berita", "Berita PPID", "Informasi"],
    excerpt:
      "Kegiatan penguatan Zona Integritas (ZI) dan Sistem Pengendalian Intern Pemerintah (SPIP) di lingkungan Dinas Perhubungan Kabupaten Banyumas menuju WBK.",
    image: "/images/berita-wbk.jpg",
    bodyImage: "/images/berita-wbk-body.jpg",
    views: 837,
    externalUrl:
      "https://dinhub.banyumaskab.go.id/read/penguatan-zona-integritas-dan-spip-menuju-wilayah-bebas-dari-korupsi-wbk",
    paragraphs: [
      "Dinas Perhubungan Kabupaten Banyumas melaksanakan penguatan Zona Integritas (ZI) dan Sistem Pengendalian Intern Pemerintah (SPIP) sebagai bagian dari upaya berkelanjutan menuju predikat Wilayah Bebas dari Korupsi (WBK).",
    ],
  },
  {
    slug: "pam-nonton-bareng-final-piala-dunia-2026",
    title: "PAM Nonton Bareng FINAL PIALA DUNIA 2026",
    date: "Senin, 20 Juli 2026",
    isoDate: "2026-07-20",
    category: "Berita",
    tags: ["Berita", "Agenda Kegiatan"],
    excerpt:
      "Pengamanan lalu lintas dan perparkiran oleh petugas Dinas Perhubungan Kabupaten Banyumas pada kegiatan Nonton Bareng Final Piala Dunia 2026.",
    image: "/images/berita-nobar.jpg",
    views: 615,
    externalUrl: "https://dinhub.banyumaskab.go.id/read/pam-nonton-bareng-final-piala-dunia-2026",
    paragraphs: [
      "Petugas Dalops Dinas Perhubungan Kabupaten Banyumas melaksanakan pengamanan arus lalu lintas dan penataan parkir pada acara Nonton Bareng Final Piala Dunia 2026 guna menjaga ketertiban dan keselamatan pengguna jalan.",
    ],
  },
  {
    slug: "uji-kalibrasi-alat-uji-kendaraan-bermotor",
    title: "Uji Kalibrasi Alat Uji Kendaraan Bermotor",
    date: "Rabu, 24 Juni 2026",
    isoDate: "2026-06-24",
    category: "Berita",
    tags: ["Berita", "Pelayanan"],
    excerpt:
      "Pelaksanaan uji kalibrasi peralatan pengujian kendaraan bermotor di UPTD PKB Kabupaten Banyumas untuk menjamin akurasi hasil uji kelaikan jalan.",
    image: "/images/posting-no-image.jpg",
    views: 512,
    externalUrl: "https://dinhub.banyumaskab.go.id/read/uji-kalibrasi-alat-uji-kendaraan-bermotor",
    paragraphs: [
      "UPTD Pengujian Kendaraan Bermotor Dinas Perhubungan Kabupaten Banyumas melaksanakan kalibrasi berkala alat uji untuk memastikan hasil pemeriksaan teknis kendaraan bermotor akurat dan sesuai standar keselamatan Kementerian Perhubungan.",
    ],
  },
];

export const INFORMASI_POSTS: PostItem[] = [
  HERO_SLIDES[1],
  HERO_SLIDES[2],
  HERO_SLIDES[3],
  {
    slug: "dirgahayu-ke-81-jawa-tengah",
    title: "Dirgahayu Ke - 81 JAWA TENGAH",
    date: "Kamis, 20 Agustus 2026",
    isoDate: "2026-08-20",
    category: "Informasi",
    tags: ["Informasi", "Pengumuman"],
    excerpt:
      "Peringatan Hari Jadi ke-81 Provinsi Jawa Tengah bersama jajaran Dinas Perhubungan Kabupaten Banyumas.",
    image: "/images/info-jateng81.jpg",
    views: 492,
    externalUrl: "https://dinhub.banyumaskab.go.id/read/dirgahayu-ke-81-jawa-tengah",
    paragraphs: [
      "Dinas Perhubungan Kabupaten Banyumas mengucapkan Dirgahayu ke-81 Provinsi Jawa Tengah. Terus bersinergi membangun transportasi daerah yang aman, tertib, dan melayani.",
    ],
  },
  {
    slug: "statistik-lapak-aduan",
    title: "Statistik lapak Aduan",
    date: "Selasa, 18 Agustus 2026",
    isoDate: "2026-08-18",
    category: "Informasi",
    tags: ["Informasi", "Informasi Yang Tersedia Secara Berkala"],
    excerpt:
      "Laporan ringkas tindak lanjut aduan masyarakat Kabupaten Banyumas yang diterima melalui kanal Lapak Aduan.",
    image: "/images/info-lapak-aduan.jpg",
    views: 634,
    externalUrl: "https://dinhub.banyumaskab.go.id/read/statistik-lapak-aduan",
    paragraphs: [
      "Ringkasan statistik penanganan aduan masyarakat yang masuk melalui kanal Lapak Aduan Kabupaten Banyumas terkait sektor perhubungan.",
    ],
  },
  {
    slug: "hasil-survey-kepuasan-masyarakat-skm-semester-1-tahun-2026",
    title: "Hasil Survey Kepuasan Masyarakat (SKM) Semester 1 Tahun 2026",
    date: "Rabu, 22 Juli 2026",
    isoDate: "2026-07-22",
    category: "Informasi",
    tags: ["Informasi", "Informasi Yang Tersedia Secara Berkala", "Berita PPID"],
    excerpt:
      "Publikasi hasil Survey Kepuasan Masyarakat (SKM) Semester 1 Tahun 2026 pada unit pelayanan Dinas Perhubungan Kabupaten Banyumas.",
    image: "/images/info-skm-2026.jpg",
    bodyImage: "/images/info-skm-body.jpg",
    views: 727,
    externalUrl:
      "https://dinhub.banyumaskab.go.id/read/hasil-survey-kepuasan-masyarakat-skm-semester-1-tahun-2026",
    paragraphs: [
      "Publikasi resmi hasil Survey Kepuasan Masyarakat (SKM) Semester 1 Tahun 2026 sebagai bahan evaluasi peningkatan mutu pelayanan publik Dinas Perhubungan Kabupaten Banyumas.",
    ],
  },
];

export const PELAYANAN_POSTS: PostItem[] = [
  {
    slug: "persyaratan-pendaftaran-pengujian",
    title: "Persyaratan Pendaftaran Pengujian",
    date: "Kamis, 10 Agustus 2017",
    isoDate: "2017-08-10",
    category: "Pelayanan",
    tags: ["Pelayanan"],
    excerpt: "PERSYARATAN PENDAFTARAN PENGUJIAN — Informasi kelengkapan dokumen pendaftaran uji kendaraan bermotor (KIR).",
    image: "/images/posting-no-image.jpg",
    externalUrl: "https://dinhub.banyumaskab.go.id/read/persyaratan-pendaftaran-pengujian",
    paragraphs: [
      "PERSYARATAN PENDAFTARAN PENGUJIAN KENDARAAN BERMOTOR (PKB) KABUPATEN BANYUMAS:",
      "1. Fotokopi STNK yang masih berlaku dan menunjukkan STNK asli.",
      "2. Buku Uji / Kartu Uji Berkala (BLU-e) bagi kendaraan uji berkala lanjutan.",
      "3. Fotokopi KTP pemilik kendaraan atau surat kuasa bagi yang mewakili.",
      "4. SRUT (Sertifikat Registrasi Uji Tipe) untuk kendaraan baru / uji pertama kali.",
      "5. Melakukan registrasi / booking online PKB dan melunasi retribusi sesuai ketentuan.",
    ],
  },
  {
    slug: "alur-pelaksanaan-pengujian",
    title: "Alur Pelaksanaan Pengujian",
    date: "Kamis, 10 Agustus 2017",
    isoDate: "2017-08-10",
    category: "Pelayanan",
    tags: ["Pelayanan"],
    excerpt: "ALUR PELAKSANAAN PENGUJIAN — Tahapan pemeriksaan teknis kendaraan bermotor di UPTD PKB Kabupaten Banyumas.",
    image: "/images/posting-no-image.jpg",
    externalUrl: "https://dinhub.banyumaskab.go.id/read/alur-pelaksanaan-pengujian",
    paragraphs: [
      "ALUR PELAKSANAAN PENGUJIAN KENDARAAN BERMOTOR:",
      "1. Pendaftaran & verifikasi berkas administrasi di loket pelayanan / booking online.",
      "2. Pembayaran retribusi pengujian kendaraan bermotor melalui loket/bank.",
      "3. Pemeriksaan pra-uji, identitas kendaraan (nomor rangka & mesin), serta dimensi.",
      "4. Pengujian mekanis di jalur uji (emisi gas buang, lampu utama, kincup roda, rem, dan bagian bawah kendaraan).",
      "5. Penilaian hasil uji oleh penguji bersertifikat dan pencetakan bukti lulus uji berkala (BLU-e).",
    ],
  },
  {
    slug: "tarif-retribusi-pengujian-kendaraan-bermotor",
    title: "Tarif Retribusi Pengujian Kendaraan Bermotor",
    date: "Kamis, 10 Agustus 2017",
    isoDate: "2017-08-10",
    category: "Pelayanan",
    tags: ["Pelayanan"],
    excerpt: "Informasi ketentuan tarif retribusi pengujian berkala kendaraan bermotor sesuai Peraturan Daerah Kabupaten Banyumas.",
    image: "/images/posting-no-image.jpg",
    externalUrl: "https://dinhub.banyumaskab.go.id/read/tarif-retribusi-pengujian-kendaraan-bermotor",
    paragraphs: [
      "Informasi tarif retribusi pengujian kendaraan bermotor (PKB) mengacu pada Peraturan Daerah Kabupaten Banyumas yang berlaku mengenai Retribusi Daerah.",
      "Untuk konfirmasi dan layanan informasi PKB lebih lanjut, silakan hubungi (0281) 643944 atau kunjungi UPTD PKB di Jl. Sultan Agung, Dusun IV Karangnanas, Sokaraja.",
    ],
  },
];

export const POPULAR_POSTS: PostItem[] = [
  {
    slug: "kegiatan-hari-batik-nasional-di-kab-banyumas",
    title: "Kegiatan Hari Batik Nasional di Kab. Banyumas",
    date: "Senin, 08 Oktober 2018",
    isoDate: "2018-10-08",
    category: "Popular",
    tags: ["Berita", "Agenda Kegiatan"],
    excerpt: "Partisipasi jajaran Dinas Perhubungan Kabupaten Banyumas dalam peringatan Hari Batik Nasional di Kabupaten Banyumas.",
    image: "/images/pop-batik.jpg",
    views: 17401,
    externalUrl: "https://dinhub.banyumaskab.go.id/read/kegiatan-hari-batik-nasional-di-kab-banyumas",
    paragraphs: [
      "Jajaran pegawai Dinas Perhubungan Kabupaten Banyumas turut memeriahkan peringatan Hari Batik Nasional sebagai bentuk pelestarian budaya dan kearifan lokal Banyumas.",
    ],
  },
  {
    slug: "brt-bakal-dievaluasi-menyeluruh",
    title: "BRT Bakal Dievaluasi Menyeluruh",
    date: "Kamis, 06 September 2018",
    isoDate: "2018-09-06",
    category: "Popular",
    tags: ["Berita", "Informasi"],
    excerpt: "Evaluasi menyeluruh operasional Bus Rapid Transit (BRT) Trans Jateng koridor Purwokerto–Purbalingga untuk meningkatkan kualitas layanan penumpang.",
    image: "/images/pop-brt.jpg",
    views: 6820,
    externalUrl: "https://dinhub.banyumaskab.go.id/read/brt-bakal-dievaluasi-menyeluruh",
    paragraphs: [
      "Dinas Perhubungan melakukan evaluasi menyeluruh terhadap rute, halte, ketepatan waktu, dan tingkat keterisian penumpang BRT Trans Jateng guna memastikan pelayanan angkutan umum massal berjalan optimal.",
    ],
  },
  {
    slug: "tunggu-penumpang-angkot-nekat-langgar-aturan",
    title: "Tunggu Penumpang, Angkot Nekat Langgar Aturan",
    date: "Kamis, 01 Agustus 2019",
    isoDate: "2019-08-01",
    category: "Popular",
    tags: ["Berita"],
    excerpt: "Penertiban angkutan kota yang berhenti sembarangan menunggu penumpang di area larangan berhenti di kawasan perkotaan Purwokerto.",
    image: "/images/pop-angkot.jpg",
    views: 5190,
    externalUrl: "https://dinhub.banyumaskab.go.id/read/tunggu-penumpang-angkot-nekat-langgar-aturan",
    paragraphs: [
      "Tim Dalops Dinas Perhubungan Kabupaten Banyumas melaksanakan pembinaan dan penertiban terhadap pengemudi angkutan kota yang menaikturunkan atau menunggu penumpang di zona larangan parkir/berhenti.",
    ],
  },
  {
    slug: "driver-ojol-mogok-masal",
    title: "Driver Ojol Mogok Masal",
    date: "Kamis, 22 Agustus 2019",
    isoDate: "2019-08-22",
    category: "Popular",
    tags: ["Berita"],
    excerpt: "Pemantauan dan pengamanan lalu lintas oleh Dinas Perhubungan Kabupaten Banyumas saat aksi penyampaian aspirasi pengemudi ojek daring.",
    image: "/images/pop-ojol.jpg",
    views: 4840,
    externalUrl: "https://dinhub.banyumaskab.go.id/read/driver-ojol-mogok-masal",
    paragraphs: [
      "Dinas Perhubungan Kabupaten Banyumas berkoordinasi dengan jajaran terkait untuk menjaga kelancaran arus lalu lintas selama berlangsungnya penyampaian aspirasi pengemudi ojek daring di wilayah Purwokerto.",
    ],
  },
];

export const SKPD_POSTS: PostItem[] = [
  {
    slug: "sd-negeri-1-srowot-gelar-simulasi-mandiri-gempa-bumi-bangun-budaya-sekolah-siaga-bencana",
    title: "SD Negeri 1 Srowot Gelar Simulasi Mandiri Gempa Bumi, Bangun Budaya Sekolah Siaga Bencana",
    date: "Terbaru SKPD",
    isoDate: "2026-12-01",
    category: "SKPD",
    tags: ["Informasi"],
    excerpt: "Portal berita SKPD Pemerintah Kabupaten Banyumas — sdn1srowot.banyumaskab.go.id",
    image: "/images/skpd-srowot.jpg",
    sourceDomain: "sdn1srowot.banyumaskab.go.id",
    externalUrl:
      "https://dinhub.banyumaskab.go.id/read/sd-negeri-1-srowot-gelar-simulasi-mandiri-gempa-bumi-bangun-budaya-sekolah-siaga-bencana",
  },
  {
    slug: "rsud-banyumas-raih-penghargaan-dalam-peringatan-has-tahun-2026",
    title: "RSUD BAnyumas Raih Penghargaan dalam Peringatan HAS Tahun 2026",
    date: "Terbaru SKPD",
    isoDate: "2026-12-01",
    category: "SKPD",
    tags: ["Informasi"],
    excerpt: "Portal berita SKPD Pemerintah Kabupaten Banyumas — rsudbms.banyumaskab.go.id",
    image: "/images/skpd-rsud1.jpg",
    sourceDomain: "rsudbms.banyumaskab.go.id",
    externalUrl:
      "https://dinhub.banyumaskab.go.id/read/rsud-banyumas-raih-penghargaan-dalam-peringatan-has-tahun-2026",
  },
  {
    slug: "hari-anti-korupsi-sedunia-hakordia-tahun-2026",
    title: "HARI ANTI KORUPSI SEDUNIA ( HAKORDIA ) TAHUN 2026",
    date: "Terbaru SKPD",
    isoDate: "2026-12-09",
    category: "SKPD",
    tags: ["Informasi"],
    excerpt: "Portal berita SKPD Pemerintah Kabupaten Banyumas — kalibagorkec.banyumaskab.go.id",
    image: "/images/skpd-hakordia.jpg",
    sourceDomain: "kalibagorkec.banyumaskab.go.id",
    externalUrl:
      "https://dinhub.banyumaskab.go.id/read/hari-anti-korupsi-sedunia-hakordia-tahun-2026",
  },
  {
    slug: "rsud-banyumas-gelar-program-visamas-di-smp-negeri-2-banyumas-bekali-remaja-edukasi-hivaids-dan-cegah-perundungan",
    title:
      "RSUD Banyumas Gelar Program VISAMAS di SMP Negeri 2 Banyumas, Bekali Remaja Edukasi HIV/AIDS dan Cegah Perundungan",
    date: "Terbaru SKPD",
    isoDate: "2026-12-01",
    category: "SKPD",
    tags: ["Informasi"],
    excerpt: "Portal berita SKPD Pemerintah Kabupaten Banyumas — rsudbms.banyumaskab.go.id",
    image: "/images/skpd-rsud2.jpg",
    sourceDomain: "rsudbms.banyumaskab.go.id",
    externalUrl:
      "https://dinhub.banyumaskab.go.id/read/rsud-banyumas-gelar-program-visamas-di-smp-negeri-2-banyumas-bekali-remaja-edukasi-hivaids-dan-cegah-perundungan",
  },
];

export const RELATED_EXTRA_POSTS: PostItem[] = [
  {
    slug: "tugas-penertiban-lalu-lintas-rutin-dilaksanakan-setiap-pagi-di-area-rawan-kemacetan",
    title: "Tugas Penertiban Lalu Lintas Rutin Dilaksanakan Setiap Pagi di Area Rawan Kemacetan",
    date: "Selasa, 21 Januari 2020",
    isoDate: "2020-01-21",
    category: "Berita",
    tags: ["Berita"],
    excerpt: "Pelaksanaan pengaturan dan penertiban arus lalu lintas pagi hari di titik rawan kepadatan Purwokerto.",
    image: "/images/berita-kentongan.jpg",
    externalUrl:
      "https://dinhub.banyumaskab.go.id/read/tugas-penertiban-lalu-lintas-rutin-dilaksanakan-setiap-pagi-di-area-rawan-kemacetan",
  },
  {
    slug: "patroli-sekitaran-tugu-grp-25-okt-2020",
    title: "Patroli Sekitaran Tugu GRP 25 okt 2020",
    date: "Senin, 26 Oktober 2020",
    isoDate: "2020-10-26",
    category: "Berita",
    tags: ["Berita"],
    excerpt: "Patroli rutin pengawasan lalu lintas dan parkir oleh regu Dalops di sekitar Tugu Gada Rujak Polo.",
    image: "/images/berita-nobar.jpg",
    externalUrl: "https://dinhub.banyumaskab.go.id/read/patroli-sekitaran-tugu-grp-25-okt-2020",
  },
  {
    slug: "awak-bus-mikro-mogok-protes-operasional-trans-jateng",
    title: "Awak Bus Mikro Mogok Protes Operasional Trans Jateng",
    date: "Jumat, 29 November 2019",
    isoDate: "2019-11-29",
    category: "Berita",
    tags: ["Berita"],
    excerpt: "Koordinasi dan mediasi terkait aspirasi awak angkutan mikro bus terhadap operasional Trans Jateng.",
    image: "/images/pop-brt.jpg",
    externalUrl: "https://dinhub.banyumaskab.go.id/read/awak-bus-mikro-mogok-protes-operasional-trans-jateng",
  },
];

export const ALL_POSTS: PostItem[] = [
  ...BERITA_POSTS,
  ...INFORMASI_POSTS.filter((p) => !BERITA_POSTS.some((b) => b.slug === p.slug)),
  ...PELAYANAN_POSTS,
  ...POPULAR_POSTS,
  ...SKPD_POSTS,
  ...RELATED_EXTRA_POSTS,
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "25968",
    slug: "kunjungan-pkb",
    title: "KUNJUNGAN PKB",
    image: "/images/galeri-kunjungan-pkb.jpg",
    category: "Pengujian Kendaraan",
    description: "Dokumentasi kunjungan dan peninjauan layanan di UPTD Pengujian Kendaraan Bermotor Kabupaten Banyumas.",
    externalUrl: "https://dinhub.banyumaskab.go.id/foto/25968/kunjungan-pkb",
  },
  {
    id: "21044",
    slug: "kirab-pusaka-hari-jadi-ke-449-kab-banyumas",
    title: "KIRAB PUSAKA HARI JADI KE-449 KAB. BANYUMAS",
    image: "/images/galeri-kirab.jpg",
    category: "Kegiatan Daerah",
    description: "Partisipasi Dinas Perhubungan Kabupaten Banyumas pada Kirab Pusaka Hari Jadi ke-449 Kabupaten Banyumas.",
    externalUrl: "https://dinhub.banyumaskab.go.id/foto/21044/kirab-pusaka-hari-jadi-ke-449-kab-banyumas",
  },
  {
    id: "18433",
    slug: "informasi-publik",
    title: "INFORMASI PUBLIK",
    image: "/images/galeri-informasi-publik.jpg",
    category: "PPID & Keterbukaan",
    description: "Dokumentasi kegiatan keterbukaan informasi publik PPID Dinas Perhubungan Kabupaten Banyumas.",
    externalUrl: "https://dinhub.banyumaskab.go.id/foto/18433/informasi-publik",
  },
  {
    id: "16303",
    slug: "simulasi-gempa",
    title: "Simulasi Gempa",
    image: "/images/galeri-simulasi-gempa.jpg",
    category: "Keselamatan",
    description: "Kegiatan simulasi kesiapsiagaan tanggap darurat bencana gempa bumi di lingkungan kantor Dinas Perhubungan.",
    externalUrl: "https://dinhub.banyumaskab.go.id/foto/16303/simulasi-gempa",
  },
  {
    id: "16153",
    slug: "lpju",
    title: "LPJU",
    image: "/images/posting-no-image.jpg",
    category: "Prasarana Jalan",
    description: "Dokumentasi pemeliharaan dan pemasangan Lampu Penerangan Jalan Umum (LPJU) Kabupaten Banyumas.",
    externalUrl: "https://dinhub.banyumaskab.go.id/foto/16153/lpju",
  },
  {
    id: "15804",
    slug: "atcs",
    title: "ATCS",
    image: "/images/galeri-atcs.jpg",
    category: "Lalu Lintas",
    description: "Ruang kendali Area Traffic Control System (ATCS) Dinas Perhubungan Kabupaten Banyumas.",
    externalUrl: "https://dinhub.banyumaskab.go.id/foto/15804/atcs",
  },
  {
    id: "15801",
    slug: "ulang-tahun-kab-banyumas",
    title: "ULANG TAHUN KAB. BANYUMAS",
    image: "/images/posting-no-image.jpg",
    category: "Kegiatan Daerah",
    description: "Rangkaian peringatan Hari Jadi Kabupaten Banyumas bersama jajaran pemerintah daerah.",
    externalUrl: "https://dinhub.banyumaskab.go.id/foto/15801/ulang-tahun-kab-banyumas",
  },
  {
    id: "15800",
    slug: "hari-kartini",
    title: "HARI KARTINI",
    image: "/images/galeri-kartini.jpg",
    category: "Kegiatan Instansi",
    description: "Peringatan Hari Kartini oleh aparatur Dinas Perhubungan Kabupaten Banyumas.",
    externalUrl: "https://dinhub.banyumaskab.go.id/foto/15800/hari-kartini",
  },
  {
    id: "13788",
    slug: "out-class-kb-roudhotus-shibyan",
    title: "OUT CLASS KB. ROUDHOTUS SHIBYAN",
    image: "/images/galeri-outclass.jpg",
    category: "Edukasi Keselamatan",
    description: "Kunjungan edukasi tertib lalu lintas anak usia dini bersama KB Roudhotus Shibyan.",
    externalUrl: "https://dinhub.banyumaskab.go.id/foto/13788/out-class-kb-roudhotus-shibyan",
  },
  {
    id: "96",
    slug: "terminal",
    title: "TERMINAL",
    image: "/images/galeri-terminal.jpg",
    category: "Prasarana & Terminal",
    description: "Aktivitas operasional pelayanan penumpang dan angkutan di terminal wilayah Kabupaten Banyumas.",
    externalUrl: "https://dinhub.banyumaskab.go.id/foto/96/terminal",
  },
  {
    id: "93",
    slug: "perawatan-rambu-rambu-lalu-lintas",
    title: "Perawatan rambu-rambu lalu lintas",
    image: "/images/galeri-rambu.jpg",
    category: "Lalu Lintas",
    description: "Pemeliharaan dan perbaikan rambu-rambu lalu lintas di ruas jalan Kabupaten Banyumas.",
    externalUrl: "https://dinhub.banyumaskab.go.id/foto/93/perawatan-rambu-rambu-lalu-lintas",
  },
  {
    id: "92",
    slug: "pkb",
    title: "PKB",
    image: "/images/galeri-pkb.jpg",
    category: "Pengujian Kendaraan",
    description: "Fasilitas dan proses pengujian berkala kendaraan bermotor di UPTD PKB Kabupaten Banyumas.",
    externalUrl: "https://dinhub.banyumaskab.go.id/foto/92/pkb",
  },
];

export const DOWNLOAD_FILES: DownloadItem[] = [
  {
    id: "perbup-92-2020",
    title: "Perbup 92 Tahun 2020_Tusi UPTD DISHUB",
    description: "Peraturan Bupati Banyumas Nomor 92 Tahun 2020 tentang Tugas dan Fungsi UPTD Dinas Perhubungan.",
    category: "Regulasi & SOTK",
    url: "https://dinhub.banyumaskab.go.id/cdn/d/cW0vw7xvW4dZ_Vck2xSpLCTxWkOwyOJ90Hv1snm5KWS1-X1ZW5TDPW57hWlWp2VoWgn-7C9xPRh4jlF6QamBVRXP_sMXrNywBs4yXz-fo055WCsHCaoOKYwpB9uLUc53",
  },
  {
    id: "perbup-79-2020",
    title: "Perbup 79 Tahun 2020_SOTK DISHUB",
    description: "Peraturan Bupati Banyumas Nomor 79 Tahun 2020 tentang Kedudukan, Susunan Organisasi, Tugas dan Fungsi serta Tata Kerja Dinas Perhubungan.",
    category: "Regulasi & SOTK",
    url: "https://dinhub.banyumaskab.go.id/cdn/d/1bcJZ5sXSk8lT_BXdw_CeFK_XfwBmT9JrYzVMZJaJnTP5uV51Vl8ztbWxZygZjL_7GGK2J6C33-3irsz8zupCO-FD0yBDxuNLoSpP_hTyvkEqScAIHKrRP-jUXgHQEr7",
  },
  {
    id: "dasar-hukum-pembentukan",
    title: "Dasar Hukum Pembentukan Dinas Perhubungan Kab. Banyumas",
    description: "Dokumen Peraturan Daerah Kabupaten Banyumas terkait penjabaran fungsi dan pembentukan Dinas Perhubungan.",
    category: "Dasar Hukum",
    url: "https://dinhub.banyumaskab.go.id/cdn/d/HzQxS50lGo7-cooNKMmsKsk2yalT3Q-q4tkMxFvSDoEYAJsKre40hmkTvVBVq96DhNAltixggy3usbxQbxqVs1R25rFkRlxhVJ2O5YALw6BCl-YuFRUDw7WY11Pu2-02-2yn0IkG7ECNqXnVaKUcDP-EYvYpBvqq06-dFfvT89Q",
  },
];

export const TAGS: { name: string; slug: string }[] = [
  { name: "Berita PPID", slug: "berita-ppid" },
  { name: "artikel", slug: "artikel" },
  { name: "Informasi Yang Tersedia Secara Berkala", slug: "informasi-yang-tersedia-secara-berkala" },
  { name: "Serta Merta", slug: "serta-merta" },
  { name: "Setiap Saat", slug: "setiap-saat" },
  { name: "profil", slug: "profil" },
  { name: "Pelayanan", slug: "pelayanan" },
  { name: "contoh kategori poting", slug: "contoh-kategori-poting" },
  { name: "Berita", slug: "berita" },
  { name: "Pengumuman", slug: "pengumuman" },
  { name: "Agenda Kegiatan", slug: "agenda-kegiatan" },
  { name: "Undangan", slug: "undangan" },
  { name: "Informasi", slug: "informasi" },
];

export const VISITOR_COUNTER = {
  today: "25",
  week: "232",
  month: "569",
  year: "14.817",
  total: "133.781",
  topPost: {
    title: "Kegiatan Hari Batik Nasional di Kab. Banyumas",
    slug: "kegiatan-hari-batik-nasional-di-kab-banyumas",
    readers: "17.401",
  },
};

export const FOOTER_SKPD = [
  { label: "Sekretariat Daerah", href: "http://setda.banyumaskab.go.id" },
  { label: "BADAN KEPEGAWAIAN PENGEMBANGAN SUMBER DAYA MANUSIA", href: "http://bkpsdm.banyumaskab.go.id" },
  { label: "INSPEKTORAT DAERAH", href: "http://inspektorat.banyumaskab.go.id" },
  { label: "Dinas Pendidikan", href: "http://dindik.banyumaskab.go.id" },
  { label: "Dinas Perumahan dan Kawasan Permukiman", href: "http://dinperkim.banyumaskab.go.id" },
  { label: "Dinas Kependudukan Dan Pencatatan Sipil", href: "http://dindukcapil.banyumaskab.go.id" },
];

export const FOOTER_LINKS = [
  { label: "google", href: "http://www.google.com" },
];

export const FOOTER_DESA = [
  { label: "Desa Samudra Kulon Kecamatan Gumelar", href: "http://samudrakulon.desa.id" },
  { label: "Desa Purbadana Kecamatan Kembaran", href: "http://purbadana.desa.id" },
  { label: "Desa Plangkapan Kecamatan Tambak", href: "http://plangkapan-tambak.desa.id" },
  { label: "Desa Candinegara Kecamatan Pekuncen", href: "http://candinegara.desa.id" },
  { label: "Desa Gumelar Kidul Kecamatan Tambak", href: "http://gumelarkidul-tambak.desa.id" },
  { label: "Desa Klapagading Wetan Kecamatan Wangon", href: "http://klapagadingwetan.wangonkec.banyumaskab.go.id" },
];

export const PAGE_DETAILS: Record<string, PageDetail> = {
  "213": {
    id: "213",
    slug: "data-pegawai",
    title: "Mekanisme Pegawai Dinas Perhubungan Kab. Banyumas",
    category: "Kepegawaian",
    images: ["/images/pegawai-1.jpg", "/images/pegawai-2.jpg"],
    paragraphs: [
      "Informasi mekanisme kepegawaian, pembagian tugas, dan rekapitulasi data aparatur sipil negara (ASN) serta non-ASN di lingkungan Dinas Perhubungan Kabupaten Banyumas.",
    ],
    externalUrl: "https://dinhub.banyumaskab.go.id/page/213/data-pegawai",
  },
  "220": {
    id: "220",
    slug: "visi-dan-misi",
    title: "Visi dan Misi Dinas Perhubungan Kab. Banyumas",
    category: "Profil",
    images: ["/images/visi-misi-1.jpg", "/images/visi-misi-2.jpg"],
    paragraphs: [
      "Visi dan Misi Dinas Perhubungan Kabupaten Banyumas diselaraskan dengan Rencana Pembangunan Jangka Menengah Daerah (RPJMD) Kabupaten Banyumas guna mewujudkan sistem transportasi yang selamat, tertib, lancar, dan terintegrasi.",
    ],
    externalUrl: "https://dinhub.banyumaskab.go.id/page/220/visi-dan-misi",
  },
  "221": {
    id: "221",
    slug: "sejarah-dasar-hukum-pembentukan",
    title: "Sejarah - Dasar Hukum Pembentukan",
    category: "Profil",
    images: ["/images/logo-bms.png"],
    paragraphs: [
      "PERUBAHAN Struktur dan Fungsi Organisasi Dinas Komunikasi dan Informatika di Kabupaten Banyumas saat ini tentu tak lepas dari sejarah awal berdirinya Departemen Penerangan, sebagai cikal bakal fungsi Komunikasi dan informasi pemerintah di Indonesia.",
      "Saat Orde Lama dan Orde Baru, Departemen Penerangan banyak mengatur dan membina pers, media massa, televisi, film, radio, grafika, percetakan dan penerangan umum. Departemen Penerangan sendiri terdiri atas Direktorat Jenderal Penerangan Umum, Direktorat Jenderal Radio, Televisi, Film, Direktorat Jenderal Urusan Penyiaran dan Media Massa, Direktorat Jenderal Pembinaan Pers dan Grafika, serta memiliki instansi vertikal (Kantor Wilayah dan Kantor Dinas) sampai daerah dan juga memegang kendali TVRI, RRI dan Kantor Berita Antara.",
      "Ketika Bapak Abdurahman Wahid menjadi Presiden RI pada tahun 1999, Departemen Penerangan dan Departemen Sosial dibubarkan. Pembubaran itu dilakukan semata-mata untuk efisiensi dan perampingan kabinet pemerintahan, sekaligus dalam rangka implementasi sepenuhnya UU No. 22/1999 tentang otonomi daerah.",
      "Seiring dengan perubahan struktur organisasi pemerintahan pusat berdampak pada daerah kabupaten/kota di Indonesia, khususnya di Kabupaten Banyumas. Melalui Peraturan Daerah Kabupaten Banyumas Nomor 23 Tahun 2000 tentang Pembentukan Susunan Organisasi dan Tata Kerja Daerah Kabupaten Banyumas, fungsi Departemen Penerangan digabung dengan Kantor Pengolahan Data Elektronik (KPDE) menjadi Kantor Data Informasi dan Komunikasi (KDIK). Perubahan nomenklatur struktur organisasi dan tata tugas KDIK tak lama kemudian berubah menjadi Badan Arsip Informasi dan Kehumasan (BAIK). Kemudian pada tanggal 31 Mei 2004 ditetapkan Peraturan Daerah Nomor 9 Tahun 2004 tentang Pembentukan Susunan Organisasi dan Tata Kerja Badan Penelitian Pengembangan, Telematika dan Arsip Daerah (BALITBANGTELARDA) Kabupaten Banyumas.",
      "Perubahan struktur organisasi kembali mengalami perubahan menjadi Dinas Perhubungan, Komunikasi dan Informatika (DINHUBKOMINFO) yang diatur dalam Peraturan Daerah Nomor 26 Tahun 2009. Selanjutnya perubahan struktur Organisasi Perangkat Daerah sampai dengan saat ini berubah menjadi Dinas Perhubungan (DINHUB) Kabupaten Banyumas yang diatur melalui Peraturan Daerah Kabupaten Banyumas Nomor 16 Tahun 2016 tentang Pembentukan dan Susunan Organisasi Perangkat Daerah Kabupaten Banyumas, juncto Peraturan Bupati Nomor 68 Tahun 2016 tentang Kedudukan, Susunan Organisasi, Tugas dan Fungsi serta Tata Kerja Dinas Perhubungan Kabupaten Banyumas.",
      "Dinas Perhubungan Kabupaten Banyumas saat ini mempunyai tugas membantu Bupati dalam melaksanakan urusan pemerintahan bidang Prasarana Lalu Lintas Jalan, Teknik Sarana dan Angkutan, Keselamatan LLAJ, dan Pelayanan Terminal, yang merupakan kewenangan Daerah dan tugas pembantuan yang diberikan kepada Daerah.",
      "Dasar Hukum Pembentukan: Peraturan Daerah Nomor 16 Tahun 2010 Kabupaten Banyumas Tentang Penjabaran Fungsi Dinas Perhubungan Kabupaten Banyumas.",
    ],
    downloads: [
      {
        label: "Unduh Dasar Hukum Pembentukan",
        url: DOWNLOAD_FILES[2].url,
      },
    ],
    externalUrl: "https://dinhub.banyumaskab.go.id/page/221/sejarah-dasar-hukum-pembentukan",
  },
  "223": {
    id: "223",
    slug: "struktur-organisasi",
    title: "Struktur Organisasi",
    category: "Profil",
    images: ["/images/struktur-org.jpg"],
    paragraphs: [
      "Bagan Struktur Organisasi Dinas Perhubungan Kabupaten Banyumas sesuai Peraturan Bupati Banyumas tentang Kedudukan, Susunan Organisasi, Tugas dan Fungsi serta Tata Kerja.",
    ],
    externalUrl: "https://dinhub.banyumaskab.go.id/page/223/struktur-organisasi",
  },
  "224": {
    id: "224",
    slug: "alamat-kontak",
    title: "Alamat Kontak",
    category: "Kontak & Lokasi",
    contacts: [
      {
        title: "KANTOR DINAS PERHUBUNGAN KAB. BANYUMAS",
        address: "Jl. Margantara No. 460 Tanjung Purwokerto",
        instagram: "https://www.instagram.com/dishub_bms/?hl=id",
        email: "dinhub@banyumaskab.go.id",
        website: "dinhub.banyumaskab.go.id",
        phone: "(0281) 637211",
        fax: "(0281) 637211",
        hotlines: [
          { label: "Traffic Light / ATCS", value: "0896-24321458 / 0896-2432-1759" },
          { label: "LPJU", value: "0823-1325-1077" },
        ],
        mapUrl: "https://goo.gl/maps/L7fxpSUagDoJTYVp8",
        embedQuery: "dinas perhubungan kab banyumas",
      },
      {
        title: "UPTD PENGUJIAN KENDARAAN BERMOTOR DINAS PERHUBUNGAN KAB. BANYUMAS",
        address: "Jl. Sultan Agung, Dusun IV Karangnanas, Sokaraja",
        phone: "(0281) 643944",
        mapUrl: "https://goo.gl/maps/oFxZ7nfRpCfTNicJA",
        embedQuery: "uptd pengujian kendaraan bermotor kab banyumas",
      },
    ],
    externalUrl: "https://dinhub.banyumaskab.go.id/page/224/alamat-kontak",
  },
  "20794": {
    id: "20794",
    slug: "maklumat-layanan",
    title: "MAKLUMAT LAYANAN",
    category: "Profil",
    images: ["/images/maklumat.jpg"],
    paragraphs: [
      "Maklumat Pelayanan Dinas Perhubungan Kabupaten Banyumas sebagai pernyataan kesanggupan menyelenggarakan pelayanan sesuai standar pelayanan yang telah ditetapkan.",
    ],
    externalUrl: "https://dinhub.banyumaskab.go.id/page/20794/maklumat-layanan",
  },
  "21223": {
    id: "21223",
    slug: "atcs",
    title: "ATCS Kabupaten Banyumas",
    category: "Bidang",
    images: ["/images/atcs-hero.jpg"],
    paragraphs: [
      "Area Traffic Control System atau yang lebih dikenal dengan istilah ATCS adalah suatu sistem pengendalian lalu lintas berbasis teknologi informasi pada suatu kawasan yang bertujuan untuk mengoptimalkan kinerja jaringan jalan melalui optimasi dan koordinasi pengaturan lampu lalu lintas di setiap persimpangan.",
    ],
    bullets: [
      {
        heading: "Sistem Utama ATCS",
        items: [
          "Server & Workstation, yang berfungsi sebagai pusat operasional untuk memonitor dan mengontrol kondisi lalu lintas dari seluruh persimpangan dalam satu area.",
          "Wall map, yang berfungsi menyediakan informasi status dan kondisi dari Local Controller.",
          "Local Controller (pengontrol persimpangan).",
          "Video Surveillance (CCTV).",
          "Vehicle Detector.",
        ],
      },
      {
        heading: "Fungsi ATCS (Area Traffic Control System)",
        items: [
          "Mengatur waktu sinyal di persimpangan secara responsif dan terkoordinasi.",
          "Dalam keadaan tertentu, memberikan waktu hijau pada kendaraan yang memiliki prioritas (Pemadam Kebakaran, Ambulance, VVIP, Konvoi, dll).",
          "Menyampaikan informasi kondisi lalu lintas dan alternatif lintasan.",
          "Menyediakan rekaman data lalu lintas, kejadian kecelakaan, dan kejadian lainnya di persimpangan.",
        ],
      },
      {
        heading: "Manfaat ATCS (Area Traffic Control System)",
        items: [
          "Terciptanya optimasi kinerja jaringan jalan.",
          "Mewujudkan sistem lalu lintas dan angkutan jalan yang aman, selamat dan berwawasan lingkungan.",
          "Mengurangi jumlah dan beban petugas pengatur lalu lintas di persimpangan.",
        ],
      },
    ],
    externalUrl: "https://dinhub.banyumaskab.go.id/page/21223/atcs",
  },
  "29308": {
    id: "29308",
    slug: "layanan-aduan",
    title: "Layanan Pengaduan",
    category: "Layanan Aduan",
    images: ["/images/aduan-pkb.jpg", "/images/aduan-atcs.jpg", "/images/aduan-lpju.jpg"],
    bullets: [
      {
        heading: "Kanal Kontak Resmi Layanan Aduan",
        items: [
          "Pengujian Kendaraan Bermotor (PKB): (0281) 643944",
          "Rambu Lalu Lintas / Traffic Light / ATCS: 081-1266-2002",
          "Lampu Penerangan Jalan Umum (LPJU): 0811-292-455",
          "Kanal Pengaduan Terintegrasi Kabupaten: lapakaduan.banyumaskab.go.id",
        ],
      },
    ],
    externalUrl: "https://dinhub.banyumaskab.go.id/page/29308/layanan-aduan",
  },
  "52861": {
    id: "52861",
    slug: "faq",
    title: "FAQ (Pertanyaan yang Sering Diajukan)",
    category: "FAQ",
    faqItems: [
      {
        q: "Nomer Aduan Lampu Jalan Mati",
        a: "Layanan pengaduan Lampu Penerangan Jalan Umum (LPJU) dapat disampaikan ke nomor resmi 0811-292-455 atau melalui halaman Layanan Aduan.",
        href: "/page/29308/layanan-aduan",
      },
      {
        q: "Nomer Aduan Lampu traffic light Mati",
        a: "Pengaduan Rambu Lalu Lintas / Traffic Light / ATCS dapat menghubungi nomor resmi 081-1266-2002 (atau kontak ATCS 0896-24321458 / 0896-2432-1759).",
        href: "/page/29308/layanan-aduan",
      },
      {
        q: "Bagaimana Prosedur Ijin Trayek ?",
        a: "Informasi lengkap mengenai alur, persyaratan, dan tarif pelayanan perizinan angkutan dapat dilihat pada menu Pelayanan Perizinan Angkutan.",
        href: "/page/24954/alur-persyaratan-tarif",
      },
      {
        q: "Bagaimana Cara Registrasi & Booking Online PKB ?",
        a: "Panduan registrasi dan pemesanan antrean uji kendaraan bermotor secara daring tersedia pada layanan Pengujian Kendaraan Bermotor (PKB) atau telepon (0281) 643944.",
        href: "/page/28697/cara-registrasi-booking-online-pkb",
      },
      {
        q: "Bagaimana Cara Menyampaikan Pengaduan Layanan PKB ?",
        a: "Pengaduan layanan UPTD Pengujian Kendaraan Bermotor dapat disampaikan melalui telepon (0281) 643944, loket pengaduan UPTD PKB Sokaraja, atau Lapak Aduan Banyumas.",
        href: "/page/36443/penyampaian-pengaduan-new",
      },
    ],
    externalUrl: "https://dinhub.banyumaskab.go.id/page/52861/faq",
  },
};
