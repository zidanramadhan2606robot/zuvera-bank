import type { DepositTenor } from '../utils/finance'

export type ProductId = 'savings' | 'giro' | 'deposito'

/**
 * URL Google Form pengajuan pembukaan rekening ZUVÉRA BANK.
 * Dapat diganti langsung di sini atau melalui environment variable VITE_ACCOUNT_OPENING_FORM_URL.
 */
export const ACCOUNT_OPENING_FORM_URL: string =
  import.meta.env.VITE_ACCOUNT_OPENING_FORM_URL || 'https://forms.gle/zuvera-bank-buka-rekening'

export interface ProductSpec {
  id: ProductId
  slug: string
  path: string
  category: string
  shortCategory: string
  name: string
  tagline: string
  summary: string
  minDeposit: number
  minDepositLabel: string
  minBalance: number | null
  minBalanceLabel: string
  adminFee: number
  adminFeeLabel: string
  adminFeeNote?: string
  interestRatePercent: number
  interestLabel: string
  closingFeeLabel: string
  tenorLabel?: string
  maturityOption?: string
  targetShort: string
  featured?: boolean
  highlights: { label: string; value: string }[]
  rateTiers: { tier: string; rate: string; note?: string }[]
  feeSchedule: { item: string; fee: string }[]
  benefits: string[]
  otherTerms: string[]
  targetAudienceDesc: string
  requirements: string[]
  onboardingSteps: string[]
}

export const PRODUCTS: Record<ProductId, ProductSpec> = {
  savings: {
    id: 'savings',
    slug: 'tabungan',
    path: '/produk/tabungan',
    category: 'Tabungan Perorangan',
    shortCategory: 'TABUNGAN',
    name: 'ZUVÉRA Savings',
    tagline:
      'Rekening harian untuk transaksi rutin, pembayaran QRIS, dan tabungan berbunga harian tanpa potongan bulanan.',
    summary:
      'Tabungan perorangan dengan bunga harian hingga 2,50% p.a., bebas biaya admin untuk saldo rata-rata mulai Rp500.000 atau pelajar, serta gratis 25× transfer BI-FAST setiap bulan.',
    minDeposit: 50_000,
    minDepositLabel: 'Rp50.000',
    minBalance: 25_000,
    minBalanceLabel: 'Rp25.000',
    adminFee: 0,
    adminFeeLabel: 'Rp0 / bln',
    adminFeeNote: 'Rp0 (saldo rata-rata ≥ Rp500rb atau Mahasiswa; di bawah itu Rp2.500/bln)',
    interestRatePercent: 2.5,
    interestLabel: 'Hingga 2,50% / thn',
    closingFeeLabel: 'Rp0 (via aplikasi/web)',
    targetShort: 'Mahasiswa, karyawan, dan rumah tangga yang butuh rekening transaksi harian tanpa potongan admin.',
    featured: true,
    highlights: [
      { label: 'Setoran awal', value: 'Rp50.000' },
      { label: 'Saldo minimum', value: 'Rp25.000' },
      { label: 'Biaya administrasi', value: 'Rp0 (saldo ≥ Rp500rb)' },
      { label: 'Suku bunga', value: '0,50% - 2,50% p.a.' },
      { label: 'Gratis BI-FAST', value: '25× / bulan' },
    ],
    rateTiers: [
      { tier: 'Saldo < Rp1.000.000', rate: '0,50% p.a.', note: 'Mulai dari rupiah pertama' },
      { tier: 'Rp1.000.000 s.d. < Rp50.000.000', rate: '2,00% p.a.', note: 'Dihitung harian, dibayar bulanan' },
      { tier: 'Saldo ≥ Rp50.000.000', rate: '2,50% p.a.', note: 'Tier bunga tertinggi Savings Reguler' },
    ],
    feeSchedule: [
      { item: 'Biaya administrasi bulanan', fee: 'Rp0 (saldo rata-rata ≥ Rp500rb) · Rp2.500 jika di bawah' },
      { item: 'Transfer antarbank BI-FAST', fee: 'Rp0 hingga 25×/bln (selanjutnya Rp2.500)' },
      { item: 'Tarik tunai ATM Bersama / Prima', fee: 'Rp0 hingga 10×/bln (saldo ≥ Rp1 juta)' },
      { item: 'Iuran kartu debit Songket Edition', fee: 'Rp0' },
      { item: 'Penutupan rekening digital', fee: 'Rp0' },
    ],
    benefits: [
      'Bunga dihitung dari saldo harian sejak rupiah pertama dan masuk otomatis ke rekening setiap akhir bulan.',
      'Gratis tarik tunai hingga 10× per bulan di jaringan ATM Prima dan Bersama untuk saldo mulai Rp1.000.000.',
      'Mendukung QRIS domestik serta lintas negara, ditambah kartu debit fisik dan virtual Signature Songket tanpa iuran bulanan.',
      'Pembebasan biaya admin berlaku otomatis bagi mahasiswa maupun nasabah dengan saldo rata-rata minimal Rp500.000.',
    ],
    otherTerms: [
      'Pajak PPh Final 20% berlaku atas bunga simpanan untuk total saldo nasabah di atas Rp7.500.000 sesuai ketentuan perpajakan Indonesia.',
      'Simpanan dijamin Lembaga Penjamin Simpanan (LPS) hingga Rp2.000.000.000 per nasabah per bank selama suku bunga berada dalam batas TBP LPS.',
    ],
    targetAudienceDesc:
      'Mahasiswa, karyawan, dan rumah tangga yang ingin menyimpan dana harian dengan bunga kompetitif tanpa potongan biaya bulanan.',
    requirements: [
      'Warga Negara Indonesia (WNI), usia minimal 17 tahun',
      'e-KTP asli yang masih berlaku',
      'NPWP (opsional bagi wajib pajak)',
      'Nomor HP dan alamat email aktif',
    ],
    onboardingSteps: [
      'Isi data diri singkat dan pilih ZUVÉRA Savings pada formulir pengajuan.',
      'Selesaikan verifikasi e-KTP dan biometrik dari ponsel tanpa datang ke cabang.',
      'Lakukan setoran awal minimal Rp50.000 agar rekening dan kartu virtual langsung aktif.',
    ],
  },
  giro: {
    id: 'giro',
    slug: 'giro',
    path: '/produk/giro',
    category: 'Giro Usaha & Korporasi',
    shortCategory: 'GIRO',
    name: 'ZUVÉRA Business Giro',
    tagline:
      'Rekening operasional untuk memisahkan arus kas usaha dari keuangan pribadi, lengkap dengan akses multi-pengguna.',
    summary:
      'Giro bisnis untuk UMKM hingga PT/CV dengan jasa giro 0,50%-2,25% p.a., bebas biaya admin untuk saldo rata-rata mulai Rp5 juta, serta gratis 50× BI-FAST bisnis setiap bulan.',
    minDeposit: 500_000,
    minDepositLabel: 'Rp500.000',
    minBalance: 250_000,
    minBalanceLabel: 'Rp250.000',
    adminFee: 0,
    adminFeeLabel: 'Rp0 / bln',
    adminFeeNote: 'Rp0 (saldo rata-rata ≥ Rp5 juta; di bawah itu Rp10.000/bln)',
    interestRatePercent: 1.5,
    interestLabel: '0,50% - 2,25% / thn',
    closingFeeLabel: 'Rp25.000',
    targetShort: 'Pemilik UMKM, wiraswasta, CV, PT, dan tim keuangan dengan frekuensi pembayaran rutin tinggi.',
    highlights: [
      { label: 'Setoran awal', value: 'Rp500rb (UMKM) · Rp1 jt (PT/CV)' },
      { label: 'Saldo minimum', value: 'Rp250.000' },
      { label: 'Biaya administrasi', value: 'Rp0 (saldo ≥ Rp5 juta)' },
      { label: 'Jasa giro', value: '0,50% - 2,25% p.a.' },
      { label: 'Gratis BI-FAST Bisnis', value: '50× / bulan' },
    ],
    rateTiers: [
      { tier: 'Saldo < Rp10.000.000', rate: '0,50% p.a.', note: 'Kas operasional harian' },
      { tier: 'Rp10.000.000 s.d. < Rp100.000.000', rate: '1,25% p.a.', note: 'Tier UMKM berkembang' },
      { tier: 'Rp100.000.000 s.d. < Rp1.000.000.000', rate: '1,75% p.a.', note: 'Tier usaha menengah' },
      { tier: 'Saldo ≥ Rp1.000.000.000', rate: '2,25% p.a.', note: 'Tier korporasi dan treasury' },
    ],
    feeSchedule: [
      { item: 'Biaya administrasi bulanan', fee: 'Rp0 (saldo rata-rata ≥ Rp5 juta) · Rp10.000 jika di bawah' },
      { item: 'Transfer BI-FAST Bisnis & Bulk Payroll', fee: 'Rp0 hingga 50×/bln (selanjutnya Rp2.500)' },
      { item: 'Penerbitan buku Cek / Bilyet Giro', fee: 'Rp35.000 / buku (25 lembar)' },
      { item: 'Integrasi QRIS Bisnis Dinamis', fee: 'Sesuai tarif MDR Bank Indonesia (0% UMI)' },
      { item: 'e-Statement CSV/PDF & akses multi-pengguna', fee: 'Rp0' },
    ],
    benefits: [
      'Pembayaran gaji (Bulk Payroll) dan tagihan ke banyak vendor cukup lewat satu unggahan berkas CSV.',
      'Kontrol persetujuan berjenjang Maker-Checker-Approver menjaga pemisahan tugas tim keuangan.',
      'Tetap mendukung penarikan menggunakan Cek dan Bilyet Giro selain kanal transaksi digital 24/7.',
      'Ekspor mutasi e-Statement bulanan dalam format PDF dan CSV untuk mempercepat rekonsiliasi pembukuan.',
    ],
    otherTerms: [
      'Setoran awal Rp500.000 berlaku bagi usaha perorangan ber-NIB; Rp1.000.000 bagi badan usaha CV atau PT.',
      'Jasa giro dikenakan PPh Final 20% sesuai ketentuan perpajakan Indonesia dan dijamin LPS hingga Rp2.000.000.000 per nasabah per bank.',
    ],
    targetAudienceDesc:
      'Pemilik UMKM, wiraswasta, dan badan usaha (CV/PT) yang membutuhkan rekening transaksi terpisah dengan kontrol persetujuan tim.',
    requirements: [
      'e-KTP pengurus/pemilik usaha dan NPWP aktif',
      'Nomor Induk Berusaha (NIB) atau Surat Keterangan Usaha',
      'Akta Pendirian dan SK Kemenkumham (khusus PT/CV)',
      'Email bisnis dan nomor HP penanggung jawab aktif',
    ],
    onboardingSteps: [
      'Siapkan NIB/NPWP lalu isi profil usaha pada formulir pengajuan Business Giro.',
      'Tim Relationship Manager bisnis ZUVÉRA memverifikasi kelengkapan dokumen perusahaan.',
      'Rekening aktif dan Anda dapat langsung mengatur peran Maker-Checker untuk tim keuangan.',
    ],
  },
  deposito: {
    id: 'deposito',
    slug: 'deposito',
    path: '/produk/deposito',
    category: 'Deposito Berjangka',
    shortCategory: 'DEPOSITO',
    name: 'ZUVÉRA Time Deposit',
    tagline:
      'Simpanan berjangka berbunga tetap dengan pencairan fleksibel tanpa potongan dana pokok.',
    summary:
      'e-Deposito dengan suku bunga tetap 3,50%-4,25% p.a. untuk tenor 1 hingga 12 bulan, penempatan mulai Rp1.000.000, bebas biaya admin, dan Rp0 penalti pokok.',
    minDeposit: 1_000_000,
    minDepositLabel: 'Rp1.000.000',
    minBalance: null,
    minBalanceLabel: 'Rp1.000.000',
    adminFee: 0,
    adminFeeLabel: 'Rp0',
    interestRatePercent: 4.25,
    interestLabel: '3,50% - 4,25% / thn',
    closingFeeLabel: 'Rp0 penalti pokok',
    tenorLabel: '1, 3, 6, 12 bln',
    maturityOption: 'Non-ARO / ARO Pokok / ARO+Bunga',
    targetShort: 'Individu, keluarga, maupun kas perusahaan yang mengincar imbal hasil tetap di batas aman LPS.',
    highlights: [
      { label: 'Min. penempatan', value: 'Rp1.000.000' },
      { label: 'Pilihan tenor', value: '1, 3, 6, 12 bln' },
      { label: 'Suku bunga', value: '3,50% - 4,25% p.a.' },
      { label: 'Penalti pencairan dini', value: 'Rp0 potongan pokok' },
      { label: 'Penjaminan', value: '100% Dijamin LPS' },
    ],
    rateTiers: [
      { tier: 'Tenor 1 Bulan', rate: '3,50% p.a.', note: 'Untuk dana cadangan jangka pendek' },
      { tier: 'Tenor 3 Bulan', rate: '3,75% p.a.', note: 'Cocok untuk kas kuartalan' },
      { tier: 'Tenor 6 Bulan', rate: '4,00% p.a.', note: 'Untuk target simpanan semesteran' },
      { tier: 'Tenor 12 Bulan', rate: '4,25% p.a.', note: 'Suku bunga tertinggi di plafon LPS' },
    ],
    feeSchedule: [
      { item: 'Pembukaan dan administrasi e-Deposito', fee: 'Rp0' },
      { item: 'Penerbitan e-Bilyet digital', fee: 'Rp0' },
      { item: 'Penalti pokok pencairan sebelum jatuh tempo', fee: 'Rp0 (pokok kembali 100%)' },
      { item: 'Ubah instruksi jatuh tempo (Non-ARO / ARO)', fee: 'Rp0' },
      { item: 'Fasilitas Back-to-Back Cash Collateral', fee: 'Hingga 90% nilai bilyet' },
    ],
    benefits: [
      'Pencairan sebelum tanggal jatuh tempo mengembalikan 100% dana pokok; hanya bunga pada bulan berjalan yang tidak dibayarkan.',
      'Tiga pilihan instruksi jatuh tempo: Non-ARO, ARO Pokok, atau ARO Pokok + Bunga (compounding).',
      'Bilyet deposito dapat dijadikan agunan fasilitas kredit tunai (Back-to-Back Cash Collateral) hingga 90% tanpa memecah pokok.',
      'e-Bilyet diterbitkan langsung di aplikasi segera setelah penempatan efektif.',
    ],
    otherTerms: [
      'Bunga deposito dikenakan PPh Final 20% sesuai PP No. 123/2015 bagi nasabah dengan total simpanan di atas Rp7.500.000.',
      'Penempatan deposito Rupiah hingga Rp2.000.000.000 per nasabah per bank dijamin penuh oleh LPS.',
    ],
    targetAudienceDesc:
      'Nasabah individu, keluarga, dan pengelola kas perusahaan yang menyimpan dana mengendap dengan bunga tetap dan kepastian jaminan LPS.',
    requirements: [
      'Warga Negara Indonesia (WNI) atau Badan Usaha terdaftar',
      'Memiliki rekening sumber dana ZUVÉRA Savings atau Business Giro',
      'e-KTP yang masih berlaku dan NPWP (bila ada)',
      'Penempatan awal minimal Rp1.000.000',
    ],
    onboardingSteps: [
      'Tentukan nominal penempatan, pilihan tenor (1-12 bulan), dan instruksi jatuh tempo.',
      'Konfirmasi rekening sumber dana pada formulir penempatan e-Deposito.',
      'e-Bilyet terbit otomatis dan bunga mulai terhitung sejak tanggal penempatan efektif.',
    ],
  },
}

export const PRODUCT_LIST: ProductSpec[] = [
  PRODUCTS.savings,
  PRODUCTS.giro,
  PRODUCTS.deposito,
]

export interface SavingsVariant {
  id: string
  name: string
  badge: string
  available: boolean
  description: string
  specs: { label: string; value: string }[]
  audience: string
}

export const SAVINGS_VARIANTS: SavingsVariant[] = [
  {
    id: 'reguler',
    name: 'ZUVÉRA Savings Reguler',
    badge: 'REKENING UTAMA',
    available: true,
    description:
      'Rekening serbaguna untuk gaji, belanja QRIS, dan transfer harian bebas potongan bulanan.',
    specs: [
      { label: 'Setoran awal', value: 'Rp50.000' },
      { label: 'Biaya admin', value: 'Rp0 (saldo ≥ Rp500rb)' },
      { label: 'Suku bunga', value: 'Hingga 2,50% p.a.' },
      { label: 'Gratis BI-FAST', value: '25× / bulan' },
    ],
    audience: 'Karyawan, profesional muda, dan kebutuhan transaksi harian.',
  },
  {
    id: 'impian',
    name: 'ZUVÉRA Impian',
    badge: 'GOAL & AUTODEBIT',
    available: true,
    description:
      'Tabungan berjangka autodebit per kantong tujuan seperti dana darurat, pendidikan, atau perjalanan.',
    specs: [
      { label: 'Setoran rutin', value: 'Mulai Rp100.000 / bln' },
      { label: 'Pilihan tenor', value: '6 - 60 bulan' },
      { label: 'Biaya admin', value: 'Rp0 / bulan' },
      { label: 'Suku bunga', value: '3,25% p.a.' },
    ],
    audience: 'Nasabah yang ingin menabung rutin secara otomatis sesuai target.',
  },
  {
    id: 'prestise',
    name: 'ZUVÉRA Prestise',
    badge: 'PRIORITY WEALTH',
    available: true,
    description:
      'Layanan prioritas dengan kartu fisik Anodized Metal Songket, kurs valas khusus, dan Relationship Manager.',
    specs: [
      { label: 'Min. saldo gabungan', value: 'Rp250.000.000' },
      { label: 'Biaya admin', value: 'Rp0 / bulan' },
      { label: 'Suku bunga', value: '3,50% p.a.' },
      { label: 'BI-FAST & ATM', value: 'Gratis tanpa batas' },
    ],
    audience: 'Nasabah prioritas, eksekutif, dan pemilik usaha mapan.',
  },
  {
    id: 'tunas',
    name: 'ZUVÉRA Tunas',
    badge: 'PELAJAR & MAHASISWA',
    available: true,
    description:
      'Tabungan khusus usia di bawah 23 tahun tanpa setoran awal, tanpa saldo mengendap, dan gratis admin selamanya.',
    specs: [
      { label: 'Setoran awal', value: 'Rp0' },
      { label: 'Saldo minimum', value: 'Rp0' },
      { label: 'Biaya admin', value: 'Rp0 selamanya' },
      { label: 'Suku bunga', value: '2,00% p.a.' },
    ],
    audience: 'Mahasiswa, pelajar, dan anak (< 17 thn dengan kendali orang tua).',
  },
]

export interface CompetitorComparisonRow {
  metric: string
  himbaraAvg: string
  zuveraValue: string
  highlight?: boolean
}

export const HIMBARA_COMPARISON_ROWS: CompetitorComparisonRow[] = [
  {
    metric: 'Bunga Tabungan Reguler',
    himbaraAvg: '0,00% - 0,75% p.a.',
    zuveraValue: '0,50% - 2,50% p.a.',
    highlight: true,
  },
  {
    metric: 'Biaya Admin + Kartu Bulanan',
    himbaraAvg: 'Rp15.000 - Rp22.000 / bln',
    zuveraValue: 'Rp0 (saldo ≥ Rp500rb / Mahasiswa)',
    highlight: true,
  },
  {
    metric: 'Transfer Antarbank BI-FAST',
    himbaraAvg: 'Rp2.500 / transaksi',
    zuveraValue: 'Gratis 25×/bln (Savings) · 50×/bln (Giro)',
  },
  {
    metric: 'Suku Bunga Deposito (12 Bln)',
    himbaraAvg: '2,50% - 3,00% p.a.',
    zuveraValue: '4,25% p.a. (Plafon Maks. LPS)',
    highlight: true,
  },
  {
    metric: 'Pencairan Dini Deposito',
    himbaraAvg: 'Penalti 0,5% - 1,0% pokok',
    zuveraValue: 'Rp0 Penalti Pokok (pokok kembali 100%)',
  },
  {
    metric: 'Jasa Giro Usaha & Admin',
    himbaraAvg: '0,00% - 1,50% · Admin Rp25-35rb',
    zuveraValue: '0,50% - 2,25% · Admin Rp0 (≥ Rp5 jt)',
  },
  {
    metric: 'Perlindungan Dana LPS',
    himbaraAvg: 'Dijamin LPS (maks. Rp2 Miliar)',
    zuveraValue: '100% Dijamin LPS (semua rate ≤ 4,25%)',
  },
]

export const BANK_ADVANTAGES = [
  {
    id: 'lps-yield',
    title: 'Bunga Maksimal dalam Batas LPS',
    description:
      'Suku bunga tabungan, giro, dan deposito hingga 4,25% p.a. seluruhnya masuk dalam batas Tingkat Bunga Penjaminan LPS hingga Rp2 Miliar per nasabah.',
  },
  {
    id: 'zero-leakage',
    title: 'Tanpa Potongan Bulanan',
    description:
      'Biaya admin rekening dan iuran kartu Rp0, ditambah kuota gratis transfer BI-FAST hingga 50× setiap bulan agar saldo tidak berkurang oleh biaya rutin.',
  },
  {
    id: 'transparent',
    title: 'Tarif & Pajak Ditampilkan di Depan',
    description:
      'Setiap jenjang suku bunga, potongan PPh Final 20%, dan syarat pembebasan admin tertulis lengkap sebelum Anda membuka rekening.',
  },
  {
    id: 'digital',
    title: 'Pengajuan & Transaksi 24/7',
    description:
      'Buka rekening lewat e-KYC, tempatkan e-Deposito mulai Rp1 juta, hingga kelola payroll CSV kapan saja tanpa perlu antre di kantor cabang.',
  },
  {
    id: 'customer',
    title: 'Tersedia untuk Pelajar hingga Korporasi',
    description:
      'Mulai dari ZUVÉRA Tunas tanpa saldo mengendap bagi pelajar sampai ZUVÉRA Prestise dan Business Giro untuk kebutuhan bisnis.',
  },
]

export const BANK_IDENTITY = [
  { label: 'Nama institusi', value: 'PT Bank Zuvéra Indonesia Tbk (ZUVÉRA BANK)' },
  { label: 'Tagline institusi', value: 'A Legacy of Trust. A Future of Possibilities.' },
  { label: 'Kategori bank', value: 'Bank Umum Konvensional Digital-First' },
  { label: 'Kantor pusat', value: 'Menara Zuvéra, Jl. Jend. Sudirman, Palembang' },
  { label: 'Layanan nasabah', value: 'ZUVÉRA Care 24/7 · 1500-988 · halo@zuverabank.id' },
  { label: 'Perlindungan dana', value: 'Peserta Penjaminan LPS (maks. Rp2 Miliar · TBP ≤ 4,25% p.a.)' },
]

export const SERVICE_SEGMENTS = [
  {
    id: 'profesional',
    title: 'Profesional Muda',
    description:
      'Rekening harian bebas biaya admin dengan gratis 25× BI-FAST per bulan dan kantong autodebit ZUVÉRA Impian 3,25% p.a.',
  },
  {
    id: 'karyawan',
    title: 'Karyawan & Keluarga',
    description:
      'Gabungan rekening gaji tanpa potongan bulanan dan e-Deposito hingga 4,25% p.a. mulai Rp1 juta tanpa penalti pokok.',
  },
  {
    id: 'mahasiswa',
    title: 'Mahasiswa & Pelajar',
    description:
      'ZUVÉRA Tunas untuk usia di bawah 23 tahun dengan setoran awal Rp0, tanpa saldo mengendap, bebas admin selamanya, dan bunga 2,00% p.a.',
  },
  {
    id: 'prioritas',
    title: 'Nasabah Prioritas (Prestise)',
    description:
      'Layanan khusus untuk saldo gabungan mulai Rp250 juta dengan bunga 3,50% p.a., bebas biaya BI-FAST dan ATM tanpa batas, serta Kartu Metal Songket.',
  },
]

export const DIGITAL_PILLARS = [
  {
    title: 'Pembukaan Rekening & e-KYC Cepat',
    description:
      'Verifikasi e-KTP dan biometrik dilakukan langsung dari ponsel sehingga nasabah perorangan maupun usaha tidak perlu antre di kantor cabang.',
  },
  {
    title: 'Jaringan Pembayaran Nasional & Keamanan Berlapis',
    description:
      'Terhubung ke BI-FAST, QRIS domestik dan lintas negara, serta ATM Prima/Bersama dengan autentikasi biometrik dan persetujuan Maker-Checker.',
  },
  {
    title: 'Pendampingan ZUVÉRA Care 24/7',
    description:
      'Tim layanan nasabah siaga sepanjang hari melalui panggilan 1500-988 dan email halo@zuverabank.id untuk transaksi individu maupun korporasi.',
  },
]

export const DEPOSIT_TIER_CARDS: { tenor: DepositTenor; label: string; rateLabel: string }[] = [
  { tenor: 1, label: '1 bulan', rateLabel: '3,50%' },
  { tenor: 3, label: '3 bulan', rateLabel: '3,75%' },
  { tenor: 6, label: '6 bulan', rateLabel: '4,00%' },
  { tenor: 12, label: '12 bulan', rateLabel: '4,25%' },
]
