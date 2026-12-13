import type { CreditRateScheme } from '../utils/finance'
import { ACCOUNT_OPENING_FORM_URL, type ProductId } from './products'

/**
 * URL Google Form pengajuan kredit ZUVÉRA BANK.
 * Dapat diarahkan ke formulir kredit terpisah lewat VITE_CREDIT_APPLICATION_FORM_URL,
 * atau otomatis menggunakan formulir pengajuan utama ZUVÉRA BANK.
 */
export const CREDIT_APPLICATION_FORM_URL: string =
  import.meta.env.VITE_CREDIT_APPLICATION_FORM_URL || ACCOUNT_OPENING_FORM_URL

export type CreditCategory = 'konsumtif' | 'produktif'

export type CreditProductId =
  | 'griya'
  | 'flexi'
  | 'cashline'
  | 'cendekia'
  | 'usaha'
  | 'modal-kerja'
  | 'investasi'
  | 'invoice'

export interface CreditProductSpec {
  id: CreditProductId
  slug: CreditProductId
  path: string
  category: CreditCategory
  categoryLabel: string
  shortCategory: string
  name: string
  tagline: string
  summary: string
  featured?: boolean
  minAmount: number
  maxAmount: number
  plafonLabel: string
  minTenorMonths: number
  maxTenorMonths: number
  tenorLabel: string
  defaultAmount: number
  defaultTenor: number
  amountPresets: { label: string; value: number }[]
  tenorPresets: number[]
  rateScheme: CreditRateScheme
  ratePercent: number
  rateLabel: string
  rateSubnote: string
  floatingCapPercent?: number
  provisionPercent: number
  adminFeeFlat: number
  collateralLabel: string
  ecosystemLink: {
    productId: ProductId
    productName: string
    path: string
    benefit: string
  }
  targetShort: string
  targetAudienceDesc: string
  highlights: { label: string; value: string }[]
  rateTiers: { tier: string; rate: string; note?: string }[]
  feeSchedule: { item: string; fee: string }[]
  benefits: string[]
  otherTerms: string[]
  requirements: string[]
  applicationSteps: string[]
}

export const CREDIT_PRODUCTS: Record<CreditProductId, CreditProductSpec> = {
  griya: {
    id: 'griya',
    slug: 'griya',
    path: '/produk/kredit/griya',
    category: 'konsumtif',
    categoryLabel: 'Kredit Konsumtif · Hunian',
    shortCategory: 'KPR & TAKE-OVER',
    name: 'ZUVÉRA Griya',
    tagline:
      'KPR pembelian rumah, apartemen, dan take-over dengan bunga fixed awal serta batas atas floating yang transparan.',
    summary:
      'Pembiayaan hunian Rp150 juta hingga Rp5 Miliar untuk tenor 5–20 tahun dengan bunga fixed 4,99% (3 thn) atau 5,75% (5 thn), lalu floating transparan BI-Rate + 2,75% dengan batas atas maksimal 9,50% p.a.',
    featured: true,
    minAmount: 150_000_000,
    maxAmount: 5_000_000_000,
    plafonLabel: 'Rp150 jt – Rp5 Miliar',
    minTenorMonths: 60,
    maxTenorMonths: 240,
    tenorLabel: '5 – 20 tahun',
    defaultAmount: 650_000_000,
    defaultTenor: 180,
    amountPresets: [
      { label: 'Rp350 jt', value: 350_000_000 },
      { label: 'Rp650 jt', value: 650_000_000 },
      { label: 'Rp1,5 M', value: 1_500_000_000 },
    ],
    tenorPresets: [60, 120, 180, 240],
    rateScheme: 'anuitas',
    ratePercent: 4.99,
    rateLabel: 'Fixed 4,99% · Cap 9,50% p.a.',
    rateSubnote: 'Fixed 3 thn 4,99% · Setelahnya BI-Rate + 2,75% (maks. 9,50%)',
    floatingCapPercent: 9.5,
    provisionPercent: 0.75,
    adminFeeFlat: 750_000,
    collateralLabel: 'SHM / SHGB properti dibiayai',
    ecosystemLink: {
      productId: 'savings',
      productName: 'ZUVÉRA Savings & Prestise',
      path: '/produk/tabungan',
      benefit: 'Diskon suku bunga 0,25% p.a. bagi nasabah payroll ZUVÉRA Savings atau anggota Prestise.',
    },
    targetShort: 'Profesional muda, karyawan tetap, dan keluarga yang membeli rumah pertama atau take-over KPR.',
    targetAudienceDesc:
      'Karyawan tetap, profesional, dan keluarga yang menginginkan cicilan rumah terukur tanpa lonjakan bunga floating tak terkendali di tahun ke-4.',
    highlights: [
      { label: 'Plafon pembiayaan', value: 'Rp150 jt – Rp5 Miliar' },
      { label: 'Pilihan tenor', value: '5 – 20 tahun' },
      { label: 'Bunga fixed awal', value: '4,99% (3 thn) · 5,75% (5 thn)' },
      { label: 'Batas atas floating', value: 'Maks. 9,50% p.a.' },
      { label: 'Pelunasan sebagian', value: 'Rp0 penalti (> thn ke-2)' },
    ],
    rateTiers: [
      {
        tier: 'Fixed 3 Tahun (Pembelian Baru / Take-Over)',
        rate: '4,99% p.a.',
        note: 'Efektif anuitas · Diskon -0,25% payroll/Prestise',
      },
      {
        tier: 'Fixed 5 Tahun (Stabil Jangka Menengah)',
        rate: '5,75% p.a.',
        note: 'Efektif anuitas · Tanpa penalti pelunasan sebagian > thn ke-2',
      },
      {
        tier: 'Periode Floating Transparan',
        rate: 'BI-Rate + 2,75%',
        note: 'Dibatasi cap maksimal 9,50% p.a. sepanjang tenor',
      },
    ],
    feeSchedule: [
      { item: 'Biaya provisi', fee: '0,75% dari plafon disetujui (sekali bayar)' },
      { item: 'Biaya administrasi kredit', fee: 'Rp750.000' },
      { item: 'Penalti pelunasan sebagian (setelah tahun ke-2)', fee: 'Rp0 (maks. 2× per tahun)' },
      { item: 'Penalti pelunasan dipercepat penuh (masa fixed)', fee: '1,50% dari sisa pokok' },
      { item: 'Biaya appraisal & notaris/AJB', fee: 'Sesuai tarif KJPP & PPAT rekanan transparan' },
    ],
    benefits: [
      'Bunga floating diikat langsung pada BI-Rate + 2,75% dengan batas atas (rate cap) 9,50% p.a. agar cicilan tetap aman saat suku bunga pasar naik.',
      'Diskon suku bunga 0,25% p.a. otomatis untuk nasabah penerima gaji di ZUVÉRA Savings atau nasabah prioritas ZUVÉRA Prestise.',
      'Bebas biaya penalti untuk pelunasan pokok sebagian setelah melewati tahun ke-2, mempercepat pengurangan sisa pokok.',
      'Mendukung pembelian rumah primary/secondary, apartemen, maupun take-over KPR dari bank lain dengan subsidi biaya appraisal.',
    ],
    otherTerms: [
      'Uang muka (DP) mulai 10% untuk rumah pertama sesuai ketentuan LTV Bank Indonesia dan hasil analisis kelayakan kredit.',
      'Properti wajib diasuransikan (asuransi kebakaran) dan debitur terlindungi asuransi jiwa kredit selama masa tenor.',
    ],
    requirements: [
      'WNI usia 21–55 tahun (karyawan) atau maks. 65 tahun (profesional/wiraswasta) saat kredit lunas',
      'Masa kerja minimal 2 tahun (karyawan) atau usaha aktif minimal 2 tahun',
      'e-KTP, NPWP, Kartu Keluarga, dan mutasi rekening 3 bulan terakhir',
      'Slip gaji / surat keterangan penghasilan & dokumen legalitas properti (SHM/SHGB, IMB/PBG)',
    ],
    applicationSteps: [
      'Hitung estimasi cicilan dan isi formulir pengajuan ZUVÉRA Griya secara daring.',
      'Tim analis memverifikasi SLIK OJK, penghasilan, dan menjadwalkan appraisal properti (maks. 5 hari kerja).',
      'Terbitkan Surat Persetujuan Kredit (SPK), lakukan akad di hadapan notaris rekanan, dan dana langsung dicairkan.',
    ],
  },

  flexi: {
    id: 'flexi',
    slug: 'flexi',
    path: '/produk/kredit/flexi',
    category: 'konsumtif',
    categoryLabel: 'Kredit Konsumtif · Tanpa Agunan',
    shortCategory: 'KTA DIGITAL',
    name: 'ZUVÉRA Flexi',
    tagline:
      'Kredit tanpa agunan digital berbasis riwayat ZUVÉRA Savings dengan persetujuan cepat dan tanpa penalti pelunasan dini.',
    summary:
      'Dana multiguna tanpa jaminan Rp5 juta hingga Rp300 juta untuk renovasi, kesehatan, atau kebutuhan keluarga, bunga mulai 0,69% flat/bulan, pencairan 1 hari kerja, dan Rp0 penalti pelunasan dipercepat.',
    minAmount: 5_000_000,
    maxAmount: 300_000_000,
    plafonLabel: 'Rp5 jt – Rp300 juta',
    minTenorMonths: 6,
    maxTenorMonths: 60,
    tenorLabel: '6 – 60 bulan',
    defaultAmount: 50_000_000,
    defaultTenor: 24,
    amountPresets: [
      { label: 'Rp15 jt', value: 15_000_000 },
      { label: 'Rp50 jt', value: 50_000_000 },
      { label: 'Rp150 jt', value: 150_000_000 },
    ],
    tenorPresets: [6, 12, 24, 36, 60],
    rateScheme: 'flat',
    ratePercent: 0.69,
    rateLabel: 'Mulai 0,69% / bln flat',
    rateSubnote: 'Setara ~14,9% – 18,5% p.a. efektif · Tanpa agunan',
    provisionPercent: 1.0,
    adminFeeFlat: 150_000,
    collateralLabel: 'Tanpa agunan (unsecured)',
    ecosystemLink: {
      productId: 'savings',
      productName: 'ZUVÉRA Savings',
      path: '/produk/tabungan',
      benefit: 'Riwayat payroll & saldo aktif di ZUVÉRA Savings membuka bunga tier terendah 0,69%/bln flat.',
    },
    targetShort: 'Profesional muda dan karyawan tetap yang membutuhkan dana tunai cepat tanpa menyerahkan aset.',
    targetAudienceDesc:
      'Karyawan dan profesional dengan penghasilan rutin yang membutuhkan dana cepat untuk renovasi rumah, biaya medis, pernikahan, atau konsolidasi kewajiban.',
    highlights: [
      { label: 'Plafon pinjaman', value: 'Rp5 jt – Rp300 juta' },
      { label: 'Pilihan tenor', value: '6 – 60 bulan' },
      { label: 'Suku bunga', value: '0,69% – 0,95% / bln flat' },
      { label: 'Agunan', value: 'Tanpa jaminan' },
      { label: 'Pelunasan dini', value: 'Rp0 penalti' },
    ],
    rateTiers: [
      {
        tier: 'Nasabah Payroll / Saldo Aktif ZUVÉRA Savings',
        rate: '0,69% / bln flat',
        note: 'Setara ~14,9% p.a. efektif (tenor 24 bln)',
      },
      {
        tier: 'Karyawan Non-Payroll (Plafon ≥ Rp50 jt)',
        rate: '0,82% / bln flat',
        note: 'Setara ~17,7% p.a. efektif',
      },
      {
        tier: 'Umum / Plafon Rp5 jt – < Rp50 jt',
        rate: '0,95% / bln flat',
        note: 'Persetujuan digital berbasis e-KYC & SLIK OJK',
      },
    ],
    feeSchedule: [
      { item: 'Biaya provisi', fee: '1,00% dari nominal cair (dipotong saat pencairan)' },
      { item: 'Biaya administrasi', fee: 'Rp150.000' },
      { item: 'Penalti pelunasan dipercepat', fee: 'Rp0 (bayar sisa pokok + bunga berjalan saja)' },
      { item: 'Denda keterlambatan', fee: '0,10% per hari dari angsuran tertunggak' },
    ],
    benefits: [
      'Bebas biaya penalti pelunasan dipercepat penuh kapan saja — cukup lunasi sisa pokok dan bunga bulan berjalan.',
      'Pre-approved scoring otomatis bagi pemilik rekening ZUVÉRA Savings dengan mutasi gaji rutin minimal 3 bulan.',
      'Pengajuan 100% digital lewat ponsel tanpa perlu survei rumah atau menyerahkan sertifikat/BPKB.',
      'Dana cair langsung ke rekening ZUVÉRA Savings dalam 1 hari kerja setelah tanda tangan akad elektronik.',
    ],
    otherTerms: [
      'Total seluruh cicilan bulanan nasabah (termasuk kartu kredit dan pinjaman lain tercatat di SLIK OJK) maksimal 35%–40% dari penghasilan bersih bulanan.',
      'Debitur diwajibkan memiliki rekening aktif ZUVÉRA Savings sebagai rekening pencairan dan autodebit angsuran.',
    ],
    requirements: [
      'WNI usia 21–55 tahun saat pengajuan selesai',
      'Penghasilan bersih minimal Rp4.000.000 per bulan',
      'e-KTP aktif dan NPWP (wajib untuk plafon > Rp50 juta)',
      'Slip gaji terbaru atau mutasi rekening 3 bulan terakhir',
    ],
    applicationSteps: [
      'Pilih nominal dan tenor di kalkulator lalu lengkapi formulir ZUVÉRA Flexi.',
      'Sistem memverifikasi e-KYC, SLIK OJK, dan riwayat pemasukan secara otomatis dalam hitungan jam.',
      'Setujui rincian bunga & akad digital; dana langsung masuk ke rekening ZUVÉRA Savings Anda.',
    ],
  },

  cashline: {
    id: 'cashline',
    slug: 'cashline',
    path: '/produk/kredit/cashline',
    category: 'konsumtif',
    categoryLabel: 'Kredit Konsumtif · Agunan Deposito',
    shortCategory: 'BACK-TO-BACK LOAN',
    name: 'ZUVÉRA Cashline',
    tagline:
      'Fasilitas kredit tunai hingga 90% nilai e-Bilyet Time Deposit tanpa memecah pokok simpanan berjangka.',
    summary:
      'Kredit Back-to-Back Cash Collateral untuk pemegang ZUVÉRA Time Deposit dan nasabah Prestise dengan plafon hingga 90% bilyet, bunga hanya Rate Deposito + 1,50% p.a., dan pencairan digital dalam hitungan jam.',
    minAmount: 10_000_000,
    maxAmount: 10_000_000_000,
    plafonLabel: 'Rp10 jt – Rp10 Miliar (LTV 90%)',
    minTenorMonths: 1,
    maxTenorMonths: 12,
    tenorLabel: '1 – 12 bulan (selaras bilyet)',
    defaultAmount: 100_000_000,
    defaultTenor: 6,
    amountPresets: [
      { label: 'Deposito Rp25 jt', value: 25_000_000 },
      { label: 'Deposito Rp100 jt', value: 100_000_000 },
      { label: 'Deposito Rp500 jt', value: 500_000_000 },
    ],
    tenorPresets: [1, 3, 6, 12],
    rateScheme: 'back-to-back',
    ratePercent: 5.75,
    rateLabel: 'Rate Deposito + 1,50% p.a.',
    rateSubnote: 'Contoh: Deposito 4,25% → bunga kredit 5,75% (net spread 1,50%)',
    provisionPercent: 0.25,
    adminFeeFlat: 0,
    collateralLabel: 'e-Bilyet ZUVÉRA Time Deposit',
    ecosystemLink: {
      productId: 'deposito',
      productName: 'ZUVÉRA Time Deposit',
      path: '/produk/deposito',
      benefit: 'e-Bilyet Time Deposit tetap menghasilkan bunga hingga 4,25% p.a. sementara dana 90% cair sebagai kredit.',
    },
    targetShort: 'Nasabah Prioritas (Prestise), keluarga, dan pemilik kas yang butuh dana cepat tanpa memecah deposito.',
    targetAudienceDesc:
      'Pemilik e-Bilyet ZUVÉRA Time Deposit dan nasabah ZUVÉRA Prestise yang membutuhkan likuiditas cepat dengan biaya bunga efektif paling rendah di pasar.',
    highlights: [
      { label: 'Plafon maksimal', value: 'Hingga 90% nilai bilyet' },
      { label: 'Suku bunga kredit', value: 'Rate Deposito + 1,50%' },
      { label: 'Net spread efektif', value: 'Hanya 1,50% p.a.' },
      { label: 'Biaya administrasi', value: 'Rp0' },
      { label: 'Proses persetujuan', value: 'Digital ±15 menit' },
    ],
    rateTiers: [
      {
        tier: 'Agunan Deposito Tenor 1 Bulan (3,50%)',
        rate: '5,00% p.a.',
        note: 'Spread +1,50% di atas suku bunga e-Bilyet',
      },
      {
        tier: 'Agunan Deposito Tenor 3 Bulan (3,75%)',
        rate: '5,25% p.a.',
        note: 'Spread +1,50% · Pokok deposito tetap utuh',
      },
      {
        tier: 'Agunan Deposito Tenor 6 Bulan (4,00%)',
        rate: '5,50% p.a.',
        note: 'Spread +1,50% · Tanpa survei agunan',
      },
      {
        tier: 'Agunan Deposito Tenor 12 Bulan (4,25%)',
        rate: '5,75% p.a.',
        note: 'Spread +1,50% · Opsi bayar bunga bulanan & pokok saat jatuh tempo',
      },
    ],
    feeSchedule: [
      { item: 'Biaya provisi', fee: '0,25% dari plafon cair (Rp0 untuk nasabah ZUVÉRA Prestise)' },
      { item: 'Biaya administrasi', fee: 'Rp0' },
      { item: 'Biaya appraisal / notaris', fee: 'Rp0 (gadai bilyet digital di sistem ZUVÉRA)' },
      { item: 'Penalti pelunasan dipercepat', fee: 'Rp0 — blokir e-Bilyet langsung terbuka otomatis' },
    ],
    benefits: [
      'Bunga deposito Anda tetap berjalan penuh hingga jatuh tempo — biaya selisih bunga bersih (net spread) hanya 1,50% p.a.',
      'Plafon cair hingga 90% dari nominal e-Bilyet tanpa appraisal aset, tanpa survei, dan bebas biaya administrasi.',
      'Fleksibel: pilih skema cicilan anuitas bulanan atau bayar bunga bulanan dengan pelunasan pokok saat jatuh tempo.',
      'Begitu pinjaman dilunasi, status blokir e-Bilyet otomatis dilepas secara real-time di aplikasi.',
    ],
    otherTerms: [
      'e-Bilyet ZUVÉRA Time Deposit yang diagunkan diblokir (pledged) secara sistem selama fasilitas Cashline aktif dan otomatis diperpanjang (ARO) jika tenor kredit belum berakhir.',
      'Tersedia baik bagi nasabah perorangan (Savings/Prestise) maupun badan usaha pemilik Time Deposit korporasi.',
    ],
    requirements: [
      'Memiliki e-Bilyet aktif ZUVÉRA Time Deposit minimal Rp12.000.000',
      'e-KTP aktif (atau dokumen pengurus untuk nasabah badan usaha)',
      'Rekening pencairan ZUVÉRA Savings atau Business Giro atas nama pemilik bilyet yang sama',
      'Menyetujui akad gadai deposito (Pledge Agreement) secara elektronik',
    ],
    applicationSteps: [
      'Pilih e-Bilyet ZUVÉRA Time Deposit yang ingin dijadikan agunan dan tentukan porsi LTV (maks. 90%).',
      'Tinjau suku bunga (Rate Deposito + 1,50%) dan konfirmasi akad gadai bilyet secara digital.',
      'Dana cair langsung ke rekening aktif Anda tanpa mengganggu pokok deposito.',
    ],
  },

  cendekia: {
    id: 'cendekia',
    slug: 'cendekia',
    path: '/produk/kredit/cendekia',
    category: 'konsumtif',
    categoryLabel: 'Kredit Konsumtif · Pendidikan',
    shortCategory: 'KREDIT PENDIDIKAN',
    name: 'ZUVÉRA Cendekia',
    tagline:
      'Pembiayaan UKT, SPP, studi pascasarjana, dan sertifikasi profesi berbunga ringan dengan opsi bayar bunga saja selama kuliah.',
    summary:
      'Kredit pendidikan Rp5 juta hingga Rp250 juta dengan bunga efektif 8,50%–9,50% p.a., pencairan langsung ke rekening virtual institusi pendidikan, dan grace period pokok hingga 12 bulan.',
    minAmount: 5_000_000,
    maxAmount: 250_000_000,
    plafonLabel: 'Rp5 jt – Rp250 juta',
    minTenorMonths: 6,
    maxTenorMonths: 60,
    tenorLabel: '6 – 60 bulan',
    defaultAmount: 25_000_000,
    defaultTenor: 24,
    amountPresets: [
      { label: 'Rp10 jt', value: 10_000_000 },
      { label: 'Rp25 jt', value: 25_000_000 },
      { label: 'Rp75 jt', value: 75_000_000 },
    ],
    tenorPresets: [6, 12, 24, 36, 60],
    rateScheme: 'anuitas',
    ratePercent: 8.5,
    rateLabel: '8,50% – 9,50% p.a. efektif',
    rateSubnote: 'Opsi bayar bunga saja selama masa studi (maks. 12 bln)',
    provisionPercent: 0.5,
    adminFeeFlat: 50_000,
    collateralLabel: 'Tanpa agunan fisik (penjamin orang tua / slip gaji)',
    ecosystemLink: {
      productId: 'savings',
      productName: 'ZUVÉRA Tunas & Impian',
      path: '/produk/tabungan',
      benefit: 'Terhubung dengan ZUVÉRA Tunas untuk mahasiswa & pembayaran UKT langsung ke kampus mitra.',
    },
    targetShort: 'Mahasiswa (dengan penjamin orang tua), pekerja lanjut S2/profesi, dan keluarga yang mengatur biaya kuliah.',
    targetAudienceDesc:
      'Mahasiswa pemegang ZUVÉRA Tunas (didampingi orang tua/wali berpenghasilan) serta karyawan yang menempuh studi S2, PPG, profesi, atau sertifikasi keahlian.',
    highlights: [
      { label: 'Plafon pembiayaan', value: 'Rp5 jt – Rp250 juta' },
      { label: 'Pilihan tenor', value: '6 – 60 bulan' },
      { label: 'Suku bunga efektif', value: '8,50% – 9,50% p.a.' },
      { label: 'Grace period pokok', value: 'Hingga 12 bulan' },
      { label: 'Pencairan dana', value: 'Langsung ke VA kampus' },
    ],
    rateTiers: [
      {
        tier: 'PTN / Politeknik Negeri & Kampus Mitra',
        rate: '8,50% p.a.',
        note: 'Efektif anuitas · Pencairan langsung ke Virtual Account kampus',
      },
      {
        tier: 'PTS Terakreditasi & Studi Pascasarjana (S2/S3)',
        rate: '9,00% p.a.',
        note: 'Efektif anuitas · Tersedia grace period pokok s.d. 12 bln',
      },
      {
        tier: 'Sertifikasi Profesi & Kursus Keahlian Terdaftar',
        rate: '9,50% p.a.',
        note: 'Tenor 6 – 36 bulan tanpa agunan fisik',
      },
    ],
    feeSchedule: [
      { item: 'Biaya provisi', fee: '0,50% dari plafon disetujui' },
      { item: 'Biaya administrasi', fee: 'Rp50.000 (Rp0 untuk pemegang ZUVÉRA Tunas aktif)' },
      { item: 'Penalti pelunasan dipercepat', fee: 'Rp0' },
      { item: 'Biaya transfer VA pendidikan', fee: 'Rp0' },
    ],
    benefits: [
      'Suku bunga efektif 8,50%–9,50% p.a. jauh lebih ringan dibandingkan pinjaman konsumtif tanpa agunan maupun paylater pendidikan.',
      'Dana dicairkan langsung ke rekening atau Virtual Account resmi perguruan tinggi (termasuk PTN, Politeknik Negeri, dan PTS) agar tepat guna.',
      'Opsi grace period bayar bunga saja hingga 12 bulan untuk mahasiswa tingkat akhir atau program pascasarjana.',
      'Bebas biaya administrasi bagi mahasiswa yang telah memiliki rekening ZUVÉRA Tunas.',
    ],
    otherTerms: [
      'Untuk mahasiswa sarjana/vokasi belum berpenghasilan, pengajuan dilakukan bersama orang tua/wali sebagai debitur atau penjamin berpenghasilan tetap.',
      'Wajib melampirkan tagihan resmi (invoice UKT/SPP/LoA) dari institusi pendidikan yang terakreditasi.',
    ],
    requirements: [
      'Kartu Tanda Mahasiswa (KTM) / Letter of Acceptance (LoA) & tagihan resmi UKT/SPP',
      'e-KTP mahasiswa dan e-KTP penjamin (orang tua/wali) atau pemohon pekerja',
      'Bukti penghasilan penjamin / pemohon minimal Rp3.500.000 per bulan',
      'Rekening ZUVÉRA Tunas atau ZUVÉRA Savings untuk autodebit angsuran',
    ],
    applicationSteps: [
      'Unggah tagihan resmi UKT/SPP atau surat penerimaan kampus pada formulir ZUVÉRA Cendekia.',
      'Verifikasi identitas mahasiswa, data penjamin/penghasilan, dan SLIK OJK dalam 1–2 hari kerja.',
      'Setelah akad disetujui, dana langsung ditransfer ke Virtual Account kampus dan bukti bayar terkirim otomatis.',
    ],
  },

  usaha: {
    id: 'usaha',
    slug: 'usaha',
    path: '/produk/kredit/usaha',
    category: 'produktif',
    categoryLabel: 'Kredit Produktif · UMKM Digital',
    shortCategory: 'KREDIT UMKM',
    name: 'ZUVÉRA Usaha',
    tagline:
      'Pembiayaan pengembangan UMKM berbasis mutasi QRIS Bisnis dan Business Giro, tanpa agunan tetap hingga Rp100 juta.',
    summary:
      'Kredit produktif Rp10 juta hingga Rp500 juta untuk stok barang, renovasi gerai, dan peralatan UMKM dengan penilaian cashflow QRIS, bunga efektif mulai 7,50% p.a., dan tersedia sepanjang tahun tanpa antre kuota KUR.',
    minAmount: 10_000_000,
    maxAmount: 500_000_000,
    plafonLabel: 'Rp10 jt – Rp500 juta',
    minTenorMonths: 6,
    maxTenorMonths: 60,
    tenorLabel: '6 – 60 bulan',
    defaultAmount: 100_000_000,
    defaultTenor: 36,
    amountPresets: [
      { label: 'Rp50 jt', value: 50_000_000 },
      { label: 'Rp100 jt', value: 100_000_000 },
      { label: 'Rp300 jt', value: 300_000_000 },
    ],
    tenorPresets: [12, 24, 36, 48, 60],
    rateScheme: 'anuitas',
    ratePercent: 7.5,
    rateLabel: '7,50% – 9,50% p.a. efektif',
    rateSubnote: 'Tanpa agunan tetap s.d. Rp100 jt bagi merchant QRIS & Giro aktif',
    provisionPercent: 0.75,
    adminFeeFlat: 250_000,
    collateralLabel: 'Tanpa agunan (≤ Rp100 jt) · BPKB/SHM (> Rp100 jt)',
    ecosystemLink: {
      productId: 'giro',
      productName: 'ZUVÉRA Business Giro',
      path: '/produk/giro',
      benefit: 'Mutasi QRIS Bisnis Dinamis & Business Giro minimal 6 bulan mempercepat approval dan menurunkan suku bunga.',
    },
    targetShort: 'Pemilik UMKM ber-NIB, toko ritel, kuliner, dan merchant QRIS yang membutuhkan tambahan modal cepat.',
    targetAudienceDesc:
      'Pelaku usaha mikro dan kecil perorangan ber-NIB yang memiliki arus kas aktif di QRIS Bisnis atau ZUVÉRA Business Giro dan ingin naik kelas tanpa terhambat kuota subsidi.',
    highlights: [
      { label: 'Plafon kredit', value: 'Rp10 jt – Rp500 juta' },
      { label: 'Pilihan tenor', value: '6 – 60 bulan' },
      { label: 'Suku bunga efektif', value: '7,50% – 9,50% p.a.' },
      { label: 'Tanpa agunan tetap', value: 'Hingga Rp100 juta' },
      { label: 'Basis penilaian', value: 'Mutasi QRIS & Giro' },
    ],
    rateTiers: [
      {
        tier: 'Merchant Aktif QRIS & Business Giro (≤ Rp100 jt)',
        rate: '7,50% p.a.',
        note: 'Efektif anuitas · Tanpa agunan tetap (cashflow-scored)',
      },
      {
        tier: 'UMKM Berkembang (Rp100 jt – Rp250 jt)',
        rate: '8,50% p.a.',
        note: 'Efektif anuitas · Agunan parsial BPKB/SHM/e-Bilyet',
      },
      {
        tier: 'UMKM Skala Menengah (> Rp250 jt – Rp500 jt)',
        rate: '9,50% p.a.',
        note: 'Efektif anuitas · Pendampingan Relationship Manager UMKM',
      },
    ],
    feeSchedule: [
      { item: 'Biaya provisi', fee: '0,75% dari plafon disetujui' },
      { item: 'Biaya administrasi', fee: 'Rp250.000' },
      { item: 'Penalti pelunasan dipercepat', fee: 'Rp0 setelah 50% tenor berjalan (1% sebelumnya)' },
      { item: 'Biaya survei lokasi usaha', fee: 'Rp0' },
    ],
    benefits: [
      'Penilaian kelayakan kredit berbasis data riil transaksi QRIS Bisnis dan e-Statement Business Giro — tidak semata-mata bergantung pada sertifikat aset.',
      'Plafon hingga Rp100 juta dapat cair tanpa agunan tetap bagi pelaku usaha dengan rekam jejak transaksi aktif minimal 6 bulan.',
      'Tersedia sepanjang tahun dengan proses keputusan maksimal 3 hari kerja tanpa antre kuota tahunan KUR.',
      'Mendukung fitur auto-sweep ringan dari rekening operasional Business Giro agar angsuran selalu tepat waktu.',
    ],
    otherTerms: [
      'Usaha telah beroperasi aktif minimal 1 tahun (atau 6 bulan mutasi aktif di ZUVÉRA Business Giro + QRIS Bisnis).',
      'Untuk plafon di atas Rp100 juta diperlukan agunan tambahan berupa BPKB kendaraan niaga, SHM/SHGB, atau e-Bilyet Deposito.',
    ],
    requirements: [
      'WNI pemilik usaha usia 21–60 tahun saat kredit lunas',
      'e-KTP, NPWP (wajib untuk plafon > Rp50 juta), dan Nomor Induk Berusaha (NIB)',
      'Rekap mutasi rekening usaha / QRIS 6 bulan terakhir',
      'Dokumen agunan tambahan (khusus pengajuan di atas Rp100 juta)',
    ],
    applicationSteps: [
      'Isi profil usaha, NIB, dan nominal kebutuhan modal pada formulir ZUVÉRA Usaha.',
      'Tim analis menilai arus kas QRIS/Business Giro serta SLIK OJK dalam 2–3 hari kerja.',
      'Tandatangani perjanjian kredit dan dana langsung cair ke rekening Business Giro Anda.',
    ],
  },

  'modal-kerja': {
    id: 'modal-kerja',
    slug: 'modal-kerja',
    path: '/produk/kredit/modal-kerja',
    category: 'produktif',
    categoryLabel: 'Kredit Produktif · Rekening Koran',
    shortCategory: 'KMK REVOLVING',
    name: 'ZUVÉRA Modal Kerja',
    tagline:
      'Fasilitas plafon revolving menempel di Business Giro — bunga harian hanya dihitung atas dana yang benar-benar ditarik.',
    summary:
      'Kredit Modal Kerja Rekening Koran Rp100 juta hingga Rp5 Miliar untuk kebutuhan bahan baku, persediaan, dan operasional CV/PT dengan bunga efektif mulai 8,75% p.a. harian serta Rp0 bunga saat limit tidak terpakai.',
    featured: true,
    minAmount: 100_000_000,
    maxAmount: 5_000_000_000,
    plafonLabel: 'Rp100 jt – Rp5 Miliar',
    minTenorMonths: 12,
    maxTenorMonths: 12,
    tenorLabel: '12 bln (revolving / perpanjang)',
    defaultAmount: 500_000_000,
    defaultTenor: 30,
    amountPresets: [
      { label: 'Tarik Rp150 jt', value: 150_000_000 },
      { label: 'Tarik Rp500 jt', value: 500_000_000 },
      { label: 'Tarik Rp1,5 M', value: 1_500_000_000 },
    ],
    tenorPresets: [7, 14, 30, 60, 90],
    rateScheme: 'revolving',
    ratePercent: 8.75,
    rateLabel: '8,75% – 10,25% p.a. harian',
    rateSubnote: 'Bayar bunga hanya atas dana terpakai · Rp0 bunga saat idle',
    provisionPercent: 0.75,
    adminFeeFlat: 1_000_000,
    collateralLabel: 'Properti komersial / persediaan / e-Bilyet',
    ecosystemLink: {
      productId: 'giro',
      productName: 'ZUVÉRA Business Giro',
      path: '/produk/giro',
      benefit: 'Plafon overdraft aktif langsung di Business Giro dengan kontrol Maker-Checker dan Bulk Payroll.',
    },
    targetShort: 'UMKM berkembang, CV, dan PT dengan siklus pembelian stok dan piutang operasional yang dinamis.',
    targetAudienceDesc:
      'Badan usaha (CV/PT) dan pengusaha mapan yang memerlukan penyangga likuiditas fleksibel untuk menjaga operasional dan pembayaran pemasok tanpa menanggung bunga dana menganggur.',
    highlights: [
      { label: 'Plafon revolving', value: 'Rp100 jt – Rp5 Miliar' },
      { label: 'Jangka waktu', value: '12 bln (perpanjang otomatis)' },
      { label: 'Suku bunga efektif', value: '8,75% – 10,25% p.a.' },
      { label: 'Bunga limit idle', value: 'Rp0 (hitung harian)' },
      { label: 'Kanal penarikan', value: 'Business Giro · Cek/BG' },
    ],
    rateTiers: [
      {
        tier: 'Agunan Kas / Kombinasi e-Bilyet & Properti',
        rate: '8,75% p.a.',
        note: 'Dihitung harian (saldo terpakai × rate / 365)',
      },
      {
        tier: 'Usaha Menengah & Komersial (Rp500 jt – Rp5 M)',
        rate: '9,50% p.a.',
        note: 'Fasilitas revolving 12 bulan dengan review tahunan',
      },
      {
        tier: 'UMKM Berkembang (Rp100 jt – < Rp500 jt)',
        rate: '10,25% p.a.',
        note: 'Terintegrasi dengan persetujuan Maker-Checker',
      },
    ],
    feeSchedule: [
      { item: 'Biaya provisi tahunan', fee: '0,75% dari plafon kredit' },
      { item: 'Biaya administrasi & review tahunan', fee: 'Rp1.000.000' },
      { item: 'Commitment fee limit tidak terpakai', fee: 'Rp0 (bebas biaya limit menganggur)' },
      { item: 'Biaya tarik / setor kembali ke limit', fee: 'Rp0 (fleksibel 24/7)' },
    ],
    benefits: [
      'Bunga dihitung harian hanya atas nominal yang benar-benar ditarik — saat arus kas masuk menutup overdraft, bunga langsung kembali Rp0.',
      'Tanpa commitment fee untuk limit yang belum terpakai, sehingga perusahaan leluasa menyiapkan dana siaga.',
      'Terhubung langsung pada ZUVÉRA Business Giro: tim keuangan dapat menarik dana untuk Bulk Payroll, transfer BI-FAST, maupun pembayaran Cek/BG dengan kontrol Maker-Checker.',
      'Plafon dapat diperpanjang otomatis setiap 12 bulan berdasarkan performa arus kas tanpa pengajuan ulang dari awal.',
    ],
    otherTerms: [
      'Perusahaan wajib mengalirkan minimal 60% transaksi penjualan operasional melalui ZUVÉRA Business Giro.',
      'Penilaian agunan dilakukan oleh KJPP rekanan resmi dengan rasio pembiayaan menyesuaikan jenis agunan.',
    ],
    requirements: [
      'Badan usaha (CV/PT/UD ber-NIB) aktif beroperasi minimal 2 tahun',
      'Akta Pendirian, SK Kemenkumham, NIB, dan NPWP badan usaha & pengurus',
      'Laporan keuangan internal/audited 2 tahun terakhir & rekening koran 6 bulan terakhir',
      'Dokumen agunan (SHM/SHGB, ruko/gudang, atau e-Bilyet Deposito)',
    ],
    applicationSteps: [
      'Ajukan kebutuhan plafon Modal Kerja melalui formulir dan hubungkan dengan Business Giro Anda.',
      'Relationship Manager korporasi melakukan analisis laporan keuangan, SLIK OJK, dan appraisal agunan.',
      'Setelah akad kredit ditandatangani, limit overdraft langsung aktif di dasbor Business Giro Anda.',
    ],
  },

  investasi: {
    id: 'investasi',
    slug: 'investasi',
    path: '/produk/kredit/investasi',
    category: 'produktif',
    categoryLabel: 'Kredit Produktif · Ekspansi Aset',
    shortCategory: 'KREDIT INVESTASI',
    name: 'ZUVÉRA Investasi',
    tagline:
      'Pembiayaan jangka panjang untuk pembelian ruko, gudang, mesin produksi, dan armada usaha dengan grace period pokok 6 bulan.',
    summary:
      'Kredit Investasi Rp250 juta hingga Rp25 Miliar untuk tenor 2–10 tahun, bunga efektif mulai 8,50% p.a., grace period pokok hingga 6 bulan saat instalasi, dan diskon hijau 0,25% untuk aset hemat energi atau armada EV.',
    minAmount: 250_000_000,
    maxAmount: 25_000_000_000,
    plafonLabel: 'Rp250 jt – Rp25 Miliar',
    minTenorMonths: 24,
    maxTenorMonths: 120,
    tenorLabel: '2 – 10 tahun',
    defaultAmount: 1_500_000_000,
    defaultTenor: 60,
    amountPresets: [
      { label: 'Rp500 jt', value: 500_000_000 },
      { label: 'Rp1,5 M', value: 1_500_000_000 },
      { label: 'Rp5 M', value: 5_000_000_000 },
    ],
    tenorPresets: [24, 36, 60, 84, 120],
    rateScheme: 'anuitas',
    ratePercent: 8.5,
    rateLabel: '8,50% – 9,75% p.a. efektif',
    rateSubnote: 'Grace period pokok s.d. 6 bln · Diskon -0,25% aset hijau/EV',
    provisionPercent: 1.0,
    adminFeeFlat: 2_500_000,
    collateralLabel: 'Aset dibiayai (ruko/gudang/mesin/armada)',
    ecosystemLink: {
      productId: 'giro',
      productName: 'ZUVÉRA Business Giro & Prestise',
      path: '/produk/giro',
      benefit: 'Didampingi Relationship Manager khusus dengan struktur pencairan bertahap sesuai progres proyek.',
    },
    targetShort: 'Usaha menengah, CV, dan PT yang membeli tempat usaha, mesin produksi, atau armada komersial.',
    targetAudienceDesc:
      'Perusahaan berkembang hingga korporasi (CV/PT) yang melakukan belanja modal (CAPEX) jangka panjang untuk meningkatkan kapasitas produksi atau kepemilikan aset bisnis.',
    highlights: [
      { label: 'Plafon investasi', value: 'Rp250 jt – Rp25 Miliar' },
      { label: 'Pilihan tenor', value: '2 – 10 tahun' },
      { label: 'Suku bunga efektif', value: '8,50% – 9,75% p.a.' },
      { label: 'Grace period pokok', value: 'Hingga 6 bulan' },
      { label: 'Insentif aset hijau', value: 'Diskon -0,25% p.a.' },
    ],
    rateTiers: [
      {
        tier: 'Green Asset (Panel Surya, Mesin Hemat Energi, Armada EV)',
        rate: '8,25% p.a.',
        note: 'Termasuk insentif hijau -0,25% dari rate standar 8,50%',
      },
      {
        tier: 'Pembelian Ruko, Gudang & Properti Usaha',
        rate: '8,50% p.a.',
        note: 'Tenor hingga 10 tahun · Efektif anuitas',
      },
      {
        tier: 'Mesin Produksi & Armada Operasional Niaga',
        rate: '9,75% p.a.',
        note: 'Tenor hingga 7 tahun · Pencairan sesuai invoice vendor',
      },
    ],
    feeSchedule: [
      { item: 'Biaya provisi', fee: '1,00% dari plafon disetujui' },
      { item: 'Biaya administrasi', fee: 'Rp2.500.000' },
      { item: 'Penalti pelunasan dipercepat', fee: '1,00% dari sisa pokok (Rp0 di 12 bulan terakhir)' },
      { item: 'Biaya appraisal & pengikatan agunan', fee: 'Sesuai tarif resmi KJPP & notaris rekanan' },
    ],
    benefits: [
      'Grace period cicilan pokok hingga 6 bulan agar kas perusahaan tetap longgar selama renovasi gudang, konstruksi, atau instalasi mesin baru.',
      'Insentif pembiayaan hijau berupa potongan bunga 0,25% p.a. untuk investasi panel surya atap, mesin efisiensi energi, atau kendaraan niaga listrik.',
      'Struktur pencairan fleksibel: sekaligus untuk pembelian properti siap pakai atau bertahap (termin) mengikuti progres proyek.',
      'Porsi pembiayaan hingga 80% dari nilai proyek/aset sehingga dana kas sendiri tetap terjaga untuk operasional.',
    ],
    otherTerms: [
      'Self-financing (dana sendiri) nasabah minimal 20%–30% dari total nilai investasi proyek.',
      'Aset yang dibiayai wajib diasuransikan (All Risk / Property All Risk) dengan klausula Banker’s Clause PT Bank Zuvéra Indonesia Tbk.',
    ],
    requirements: [
      'Badan usaha (CV/PT) atau usaha perorangan mapan beroperasi minimal 2 tahun dengan laba positif',
      'Legalitas usaha lengkap (Akta, SK Kemenkumham, NIB, NPWP, izin operasional)',
      'Laporan keuangan 2 tahun terakhir & proyeksi arus kas investasi',
      'Penawaran harga vendor / SPK / dokumen legalitas properti usaha yang akan dibeli',
    ],
    applicationSteps: [
      'Sampaikan rencana investasi dan profil perusahaan melalui formulir pengajuan ZUVÉRA Investasi.',
      'Tim Relationship Manager & Analis Kredit mengevaluasi kelayakan proyek, cashflow, dan nilai aset.',
      'Tandatangani akad kredit investasi dan dana dicairkan sesuai jadwal pembayaran vendor atau penjual aset.',
    ],
  },

  invoice: {
    id: 'invoice',
    slug: 'invoice',
    path: '/produk/kredit/invoice',
    category: 'produktif',
    categoryLabel: 'Kredit Produktif · Anjak Piutang B2B',
    shortCategory: 'INVOICE FINANCING',
    name: 'ZUVÉRA Invoice Financing',
    tagline:
      'Cairkan hingga 85% nilai tagihan B2B atau PO bertempo 30–120 hari dalam 48 jam agar arus kas bisnis tidak macet.',
    summary:
      'Pembiayaan tagihan dan rantai pasok Rp50 juta hingga Rp10 Miliar untuk distributor, kontraktor, dan vendor B2B dengan pencairan 85% nilai invoice, tenor 30–120 hari, dan tarif mulai 0,75% per bulan.',
    minAmount: 50_000_000,
    maxAmount: 10_000_000_000,
    plafonLabel: 'Rp50 jt – Rp10 Miliar (85% Invoice)',
    minTenorMonths: 1,
    maxTenorMonths: 4,
    tenorLabel: '30 – 120 hari',
    defaultAmount: 200_000_000,
    defaultTenor: 60,
    amountPresets: [
      { label: 'Invoice Rp100 jt', value: 100_000_000 },
      { label: 'Invoice Rp200 jt', value: 200_000_000 },
      { label: 'Invoice Rp750 jt', value: 750_000_000 },
    ],
    tenorPresets: [30, 60, 90, 120],
    rateScheme: 'invoice',
    ratePercent: 0.75,
    rateLabel: 'Mulai 0,75% / bln',
    rateSubnote: 'Cair 85% nilai tagihan dalam 48 jam · Pelunasan saat payor membayar',
    provisionPercent: 0.25,
    adminFeeFlat: 250_000,
    collateralLabel: 'Cessie piutang / invoice terverifikasi payor',
    ecosystemLink: {
      productId: 'giro',
      productName: 'ZUVÉRA Business Giro',
      path: '/produk/giro',
      benefit: 'Pelunasan invoice dari klien masuk otomatis ke Virtual Account escrow Business Giro dengan rekonsiliasi CSV.',
    },
    targetShort: 'Distributor, vendor B2B, pemasok korporasi, dan kontraktor CV/PT yang menghadapi termin bayar panjang.',
    targetAudienceDesc:
      'Pemasok, distributor, dan kontraktor B2B yang memiliki tagihan sah kepada korporasi besar, BUMN, atau instansi pemerintah dengan termin pembayaran 30–120 hari.',
    highlights: [
      { label: 'Pencairan awal', value: 'Hingga 85% nilai invoice' },
      { label: 'Plafon fasilitas', value: 'Rp50 jt – Rp10 Miliar' },
      { label: 'Tenor tagihan', value: '30 – 120 hari' },
      { label: 'Tarif pembiayaan', value: '0,75% – 0,95% / bln' },
      { label: 'Waktu pencairan', value: '±48 jam setelah verifikasi' },
    ],
    rateTiers: [
      {
        tier: 'Payor BUMN / Perusahaan Tbk / Korporasi Tier-1',
        rate: '0,75% / bln',
        note: 'Setara ~9,00% p.a. · Pencairan hingga 85% nilai tagihan',
      },
      {
        tier: 'Payor Korporasi Swasta Menengah Terverifikasi',
        rate: '0,85% / bln',
        note: 'Setara ~10,20% p.a. · Tenor hingga 90 hari',
      },
      {
        tier: 'Purchase Order (PO) Financing Khusus Vendor Tetap',
        rate: '0,95% / bln',
        note: 'Pencairan hingga 70% nilai PO untuk belanja bahan baku',
      },
    ],
    feeSchedule: [
      { item: 'Biaya provisi per pencairan invoice', fee: '0,25% dari nilai dicairkan' },
      { item: 'Biaya verifikasi & administrasi invoice', fee: 'Rp250.000 per berkas' },
      { item: 'Pelunasan lebih awal oleh payor', fee: 'Rp0 penalti · Biaya bunga dihitung proporsional hari' },
      { item: 'Pencairan sisa retensi 15%', fee: 'Otomatis masuk Business Giro saat payor melunasi penuh' },
    ],
    benefits: [
      'Ubah piutang bertempo 30–120 hari menjadi kas tunai dalam 48 jam sehingga gaji karyawan dan pembelian stok baru tidak pernah tertunda.',
      'Tanpa perlu menjaminkan aset properti tambahan untuk payor korporasi Tier-1/BUMN yang telah diverifikasi.',
      'Jika klien (payor) melunasi lebih cepat dari jatuh tempo, sisa retensi 15% langsung ditransfer ke ZUVÉRA Business Giro Anda.',
      'Unggah faktur pajak, BAST, dan invoice secara digital dengan alur persetujuan Maker-Checker tim keuangan.',
    ],
    otherTerms: [
      'Tagihan harus dilengkapi Berita Acara Serah Terima (BAST) atau surat jalan sah serta konfirmasi verifikasi dari pihak pembayar (payor).',
      'Pembayaran dari payor diarahkan ke rekening penampungan (escrow) ZUVÉRA Business Giro atas nama debitur.',
    ],
    requirements: [
      'Badan usaha (CV/PT) beroperasi minimal 2 tahun dengan riwayat transaksi B2B rutin',
      'Legalitas perusahaan lengkap (Akta, NIB, NPWP, PKP/e-Faktur)',
      'Invoice resmi, PO/Kontrak kerja, BAST/surat jalan, dan profil payor',
      'Rekening operasional ZUVÉRA Business Giro aktif',
    ],
    applicationSteps: [
      'Daftarkan limit fasilitas dan unggah berkas invoice beserta BAST/PO melalui formulir ZUVÉRA Invoice Financing.',
      'Tim kami mengonfirmasi keabsahan tagihan ke pihak payor dan memverifikasi limit dalam 1–2 hari kerja.',
      'Dana hingga 85% cair ke Business Giro; sisa 15% dilepas otomatis saat payor melunasi tagihan.',
    ],
  },
}

export const KONSUMTIF_CREDITS: CreditProductSpec[] = [
  CREDIT_PRODUCTS.griya,
  CREDIT_PRODUCTS.flexi,
  CREDIT_PRODUCTS.cashline,
  CREDIT_PRODUCTS.cendekia,
]

export const PRODUKTIF_CREDITS: CreditProductSpec[] = [
  CREDIT_PRODUCTS.usaha,
  CREDIT_PRODUCTS['modal-kerja'],
  CREDIT_PRODUCTS.investasi,
  CREDIT_PRODUCTS.invoice,
]

export const ALL_CREDIT_PRODUCTS: CreditProductSpec[] = [
  ...KONSUMTIF_CREDITS,
  ...PRODUKTIF_CREDITS,
]

export interface SbdkRow {
  segment: string
  sbdkRate: string
  referenceProducts: string
}

/**
 * Publikasi Suku Bunga Dasar Kredit (SBDK / Prime Lending Rate) Rupiah
 * sesuai format transparansi POJK tentang Transparansi dan Publikasi SBDK Bank Umum.
 */
export const SBDK_PERIOD_LABEL = 'Berlaku per Desember 2026 · Rupiah (% per tahun)'

export const SBDK_ROWS: SbdkRow[] = [
  {
    segment: 'Kredit Korporasi',
    sbdkRate: '7,85%',
    referenceProducts: 'ZUVÉRA Investasi (Korporasi), Invoice Financing Tier-1',
  },
  {
    segment: 'Kredit Ritel & Menengah',
    sbdkRate: '8,25%',
    referenceProducts: 'ZUVÉRA Modal Kerja (KMK), Investasi Menengah',
  },
  {
    segment: 'Kredit Mikro & UMKM',
    sbdkRate: '7,25%',
    referenceProducts: 'ZUVÉRA Usaha (UMKM QRIS & Cashflow)',
  },
  {
    segment: 'Kredit Konsumsi — KPR',
    sbdkRate: '7,60%',
    referenceProducts: 'ZUVÉRA Griya (setelah masa promo fixed 4,99%–5,75%)',
  },
  {
    segment: 'Kredit Konsumsi — Non-KPR',
    sbdkRate: '8,15%',
    referenceProducts: 'ZUVÉRA Cendekia, Cashline, Flexi (sebelum premi risiko)',
  },
]

export interface CreditComparisonRow {
  metric: string
  himbaraAvg: string
  zuveraValue: string
  highlight?: boolean
}

export const CREDIT_HIMBARA_COMPARISON_ROWS: CreditComparisonRow[] = [
  {
    metric: 'Bunga Floating KPR (Pasca Fixed)',
    himbaraAvg: '11,50% – 13,50% p.a. (tanpa batas atas)',
    zuveraValue: 'BI-Rate + 2,75% (Cap maks. 9,50% p.a.)',
    highlight: true,
  },
  {
    metric: 'Penalti Pelunasan Dipercepat KTA',
    himbaraAvg: '5,00% – 7,00% dari sisa pokok',
    zuveraValue: 'Rp0 penalti (bayar pokok + bunga berjalan)',
    highlight: true,
  },
  {
    metric: 'Kredit Back-to-Back Deposito',
    himbaraAvg: 'Spread +2,00% – 3,00% · proses di cabang',
    zuveraValue: 'Spread +1,50% · LTV 90% · cair digital ±15 mnt',
    highlight: true,
  },
  {
    metric: 'Kredit Pendidikan / UKT Mahasiswa',
    himbaraAvg: 'Umumnya lewat KTA bunga 15% – 20%+ p.a.',
    zuveraValue: '8,50% – 9,50% p.a. + grace period s.d. 12 bln',
  },
  {
    metric: 'Pembiayaan UMKM Tanpa Agunan Tetap',
    himbaraAvg: 'Bergantung kuota KUR tahunan & survei manual',
    zuveraValue: 'Hingga Rp100 jt via skor QRIS & Giro sepanjang tahun',
    highlight: true,
  },
  {
    metric: 'Biaya Limit Menganggur KMK (Overdraft)',
    himbaraAvg: 'Commitment fee 0,25% – 0,50% atas limit idle',
    zuveraValue: 'Rp0 commitment fee · bunga hanya atas dana terpakai',
  },
  {
    metric: 'Transparansi Biaya Provisi & SBDK',
    himbaraAvg: 'Sering baru muncul saat draft akad akhir',
    zuveraValue: 'SBDK, provisi, admin & DSR tampil di kalkulator',
  },
]
