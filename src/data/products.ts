import type { DepositTenor } from '../utils/finance'

export type ProductId = 'savings' | 'giro' | 'deposito'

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
  benefits: string[]
  characteristics?: string[]
  otherTerms: string[]
  targetAudienceDesc: string
  requirements: string[]
  sampleBalanceTitle: string
  sampleBalanceAmount: number
  sampleBalanceCaption: string
  formTitle: string
  formSubmitLabel: string
  nameLabel: string
  namePlaceholder: string
  emailLabel: string
  emailPlaceholder: string
  phoneLabel?: string
  phonePlaceholder?: string
  depositLabel: string
  defaultDeposit: number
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
      'Tabungan perorangan untuk kebutuhan transaksi dan penyimpanan dana sehari-hari dengan bunga dihitung dari saldo harian, dikreditkan setiap bulan, serta pembukaan rekening secara digital.',
    summary:
      'Tabungan perorangan yang dirancang untuk kebutuhan menabung dan transaksi harian dengan perhitungan bunga dari saldo harian, biaya administrasi ringan, serta ketentuan produk yang transparan.',
    minDeposit: 100_000,
    minDepositLabel: 'Rp100.000',
    minBalance: 50_000,
    minBalanceLabel: 'Rp50.000',
    adminFee: 3_000,
    adminFeeLabel: 'Rp3.000 / bln',
    adminFeeNote: 'Rp3.000 per bulan, gratis admin jika mahasiswa.',
    interestRatePercent: 1.5,
    interestLabel: '1,50% / thn',
    closingFeeLabel: 'Rp25.000',
    targetShort: 'Mahasiswa, lulusan baru, karyawan, dan profesional muda yang menginginkan rekening fleksibel.',
    featured: true,
    highlights: [
      { label: 'Setoran awal', value: 'Rp100.000' },
      { label: 'Saldo minimum', value: 'Rp50.000' },
      { label: 'Biaya administrasi', value: 'Rp3.000 per bulan, gratis admin jika mahasiswa.' },
      { label: 'Suku bunga', value: '1,50% / thn — Bunga dihitung harian, dikreditkan bulanan' },
      { label: 'Biaya penutupan', value: 'Rp25.000' },
    ],
    benefits: [
      'Persyaratan pembukaan ringan dengan setoran awal mulai Rp100.000',
      'Biaya administrasi bulanan dan ketentuan saldo minimum disajikan transparan',
      'Bunga dihitung dari saldo harian dan dikreditkan secara rutin setiap bulan',
      'Pengajuan pembukaan rekening dapat disimulasikan langsung melalui kanal digital',
    ],
    otherTerms: [
      'Pajak atas bunga tabungan mengikuti ketentuan perpajakan yang berlaku di Indonesia.',
      'Rekening yang berada di bawah saldo minimum Rp50.000 dapat dikenakan ketentuan khusus sesuai kebijakan bank.',
    ],
    targetAudienceDesc:
      'Mahasiswa, lulusan baru, karyawan, dan profesional muda yang menginginkan rekening tabungan harian yang tertata.',
    requirements: [
      'Warga Negara Indonesia (WNI)',
      'Usia minimal 17 tahun',
      'Kartu Tanda Penduduk (KTP) yang masih berlaku',
      'Nomor HP dan alamat email aktif',
    ],
    sampleBalanceTitle: 'ZUVÉRA Savings',
    sampleBalanceAmount: 1_250_000,
    sampleBalanceCaption: 'Suku bunga 1,50% per tahun',
    formTitle: 'Simulasi Pembukaan Rekening',
    formSubmitLabel: 'Buka Rekening (Simulasi)',
    nameLabel: 'Nama lengkap',
    namePlaceholder: 'Contoh Nasabah',
    emailLabel: 'Email',
    emailPlaceholder: 'contoh@email.com',
    phoneLabel: 'Nomor HP',
    phonePlaceholder: '08xxxxxxxxxx',
    depositLabel: 'Rencana setoran awal',
    defaultDeposit: 100_000,
  },
  giro: {
    id: 'giro',
    slug: 'giro',
    path: '/produk/giro',
    category: 'Giro Usaha',
    shortCategory: 'GIRO',
    name: 'ZUVÉRA Business Giro',
    tagline:
      'Rekening giro yang dirancang untuk mendukung kelancaran transaksi operasional usaha yang rutin, bernilai lebih besar, serta mudah dipantau.',
    summary:
      'Rekening giro usaha yang dirancang untuk mendukung kelancaran transaksi operasional bisnis yang rutin, bernilai lebih besar, serta terpisah rapi dari rekening pribadi.',
    minDeposit: 1_000_000,
    minDepositLabel: 'Rp1.000.000',
    minBalance: 500_000,
    minBalanceLabel: 'Rp500.000',
    adminFee: 15_000,
    adminFeeLabel: 'Rp15.000 / bln',
    interestRatePercent: 0.25,
    interestLabel: '0,25%–1,00% / thn',
    closingFeeLabel: 'Rp50.000',
    targetShort: 'Pemilik usaha kecil, wiraswasta, dan profesional bisnis dengan frekuensi transaksi usaha aktif.',
    highlights: [
      { label: 'Setoran awal', value: 'Rp1.000.000' },
      { label: 'Saldo minimum', value: 'Rp500.000' },
      { label: 'Biaya administrasi', value: 'Rp15.000 / bln' },
      { label: 'Suku bunga', value: '0,25%–1,00% / thn' },
      { label: 'Biaya penutupan', value: 'Rp50.000' },
    ],
    benefits: [
      'Pemisahan arus kas operasional usaha dari rekening pribadi secara terstruktur',
      'Mendukung transaksi bisnis rutin dengan kapasitas nominal yang lebih besar',
      'Penarikan fleksibel dengan dukungan cek atau bilyet giro (Rp50.000 / buku 25 lembar)',
      'Laporan mutasi transaksi dan rincian biaya administrasi bulanan disajikan terbuka',
    ],
    characteristics: [
      'Penarikan memakai cek atau bilyet giro',
      'Jasa giro kompetitif sesuai saldo rata-rata harian',
      'Fokus pada kelancaran dan ketertiban transaksi usaha',
    ],
    otherTerms: [
      'Pajak atas jasa giro mengikuti ketentuan perpajakan yang berlaku di Indonesia.',
      'Rekening yang berada di bawah saldo minimum Rp500.000 dapat dikenakan ketentuan khusus sesuai kebijakan bank.',
    ],
    targetAudienceDesc:
      'Pemilik usaha kecil, wiraswasta, dan profesional dengan aktivitas transaksi usaha aktif yang membutuhkan pencatatan kas rapi.',
    requirements: [
      'Warga Negara Indonesia (WNI) / Pemilik Usaha',
      'Usia minimal 21 tahun atau cakap hukum',
      'Kartu Tanda Penduduk (KTP) & NPWP aktif',
      'Nomor Induk Berusaha (NIB) / Keterangan Usaha & email aktif',
    ],
    sampleBalanceTitle: 'ZUVÉRA Business Giro',
    sampleBalanceAmount: 18_500_000,
    sampleBalanceCaption: 'Jasa giro 0,25%–1,00% per tahun · Admin Rp15.000 / bln',
    formTitle: 'Simulasi Pembukaan Giro Usaha',
    formSubmitLabel: 'Buka Rekening Giro (Simulasi)',
    nameLabel: 'Nama pemilik / usaha',
    namePlaceholder: 'CV Arta Mandiri',
    emailLabel: 'Email bisnis',
    emailPlaceholder: 'keuangan@usaha.id',
    phoneLabel: 'Nomor HP penanggung jawab',
    phonePlaceholder: '08xxxxxxxxxx',
    depositLabel: 'Rencana setoran awal',
    defaultDeposit: 1_000_000,
  },
  deposito: {
    id: 'deposito',
    slug: 'deposito',
    path: '/produk/deposito',
    category: 'Deposito Berjangka',
    shortCategory: 'DEPOSITO',
    name: 'ZUVÉRA Time Deposit',
    tagline:
      'Simpanan berjangka dengan pilihan tenor tetap dan suku bunga lebih tinggi dibandingkan tabungan reguler, bebas biaya administrasi bulanan.',
    summary:
      'Simpanan berjangka dengan pilihan tenor tetap 1, 3, 6, dan 12 bulan serta imbal hasil lebih tinggi hingga 3,50% per tahun tanpa biaya administrasi bulanan.',
    minDeposit: 5_000_000,
    minDepositLabel: 'Rp5.000.000',
    minBalance: null,
    minBalanceLabel: 'Rp5.000.000',
    adminFee: 0,
    adminFeeLabel: 'Rp0',
    interestRatePercent: 3.5,
    interestLabel: 'Hingga 3,50% / thn',
    closingFeeLabel: 'Penalti 1% pencairan dini',
    tenorLabel: '1, 3, 6, 12 bln',
    maturityOption: 'ARO / Non-ARO',
    targetShort: 'Karyawan, profesional, dan pemilik usaha dengan dana cadangan yang dapat ditempatkan berjangka.',
    highlights: [
      { label: 'Min. penempatan', value: 'Rp5.000.000' },
      { label: 'Pilihan tenor', value: '1, 3, 6, 12 bln' },
      { label: 'Biaya administrasi', value: 'Rp0' },
      { label: 'Suku bunga', value: 'Hingga 3,50%' },
      { label: 'Jatuh tempo', value: 'ARO / Non-ARO' },
    ],
    benefits: [
      'Imbal hasil tetap hingga 3,50% per tahun sesuai pilihan tenor penempatan dana',
      'Bebas biaya administrasi bulanan (Rp0) selama masa penempatan berlangsung',
      'Pilihan jangka waktu fleksibel mulai 1, 3, 6, hingga 12 bulan',
      'Tersedia opsi perpanjangan otomatis (ARO) atau pencairan pokok ke rekening tujuan',
    ],
    otherTerms: [
      'Pajak atas bunga deposito mengikuti ketentuan perpajakan yang berlaku di Indonesia.',
      'Pencairan dana sebelum tanggal jatuh tempo mengikuti ketentuan deposito berjangka yang berlaku.',
      'Pencairan deposito sebelum tanggal jatuh tempo dikenakan penalti sebesar 1% dari nominal penempatan.',
    ],
    targetAudienceDesc:
      'Karyawan, profesional, dan pemilik usaha yang memiliki dana cadangan untuk ditempatkan secara terencana dalam jangka waktu tertentu.',
    requirements: [
      'Warga Negara Indonesia (WNI)',
      'Usia minimal 17 tahun',
      'Kartu Tanda Penduduk (KTP) yang masih berlaku',
      'Rekening sumber dana (Savings / Giro) & email aktif',
    ],
    sampleBalanceTitle: 'ZUVÉRA Time Deposit',
    sampleBalanceAmount: 5_175_000,
    sampleBalanceCaption: 'Tenor 12 bulan · Suku bunga 2,75%–3,50% per tahun · Admin Rp0',
    formTitle: 'Simulasi Penempatan Deposito',
    formSubmitLabel: 'Ajukan Deposito (Simulasi)',
    nameLabel: 'Nama lengkap',
    namePlaceholder: 'Contoh Nasabah',
    emailLabel: 'Email',
    emailPlaceholder: 'contoh@email.com',
    depositLabel: 'Nominal penempatan',
    defaultDeposit: 5_000_000,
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
  specs?: { label: string; value: string }[]
  bullets?: string[]
  audience?: string
}

export const SAVINGS_VARIANTS: SavingsVariant[] = [
  {
    id: 'reguler',
    name: 'Tabungan Reguler',
    badge: 'TERSEDIA SEKARANG',
    available: true,
    description: 'Tabungan harian yang tertata, produk inti ZUVÉRA Savings.',
    specs: [
      { label: 'Setoran awal', value: 'Rp100.000' },
      { label: 'Saldo minimum', value: 'Rp50.000' },
      { label: 'Biaya admin', value: 'Rp3.000 / bln, gratis admin jika mahasiswa' },
      { label: 'Suku bunga', value: '1,50% / thn' },
    ],
  },
  {
    id: 'impian',
    name: 'Tabungan Impian',
    badge: 'Rencana pengembangan',
    available: false,
    description: 'Menabung per tujuan, misalnya dana darurat, kuliah, atau liburan.',
    bullets: [
      'Pilih tujuan menabung sendiri',
      'Simulasi target dan perkiraan lama menabung',
      'Tampilan progres contoh menuju target',
    ],
    audience: 'Mahasiswa dan profesional muda dengan target tertentu.',
  },
  {
    id: 'prestise',
    name: 'Tabungan Prestise',
    badge: 'Rencana pengembangan',
    available: false,
    description: 'Untuk nasabah dengan saldo besar yang menginginkan layanan lebih istimewa.',
    bullets: [
      'Bunga bertingkat sesuai besar saldo',
      'Tampilan layanan yang lebih eksklusif',
      'Cocok untuk dana cadangan jangka panjang',
    ],
    audience: 'Nasabah dengan saldo besar.',
  },
  {
    id: 'tunas',
    name: 'Tabungan Tunas',
    badge: 'Rencana pengembangan',
    available: false,
    description: 'Untuk remaja dan anak yang belajar menabung sejak dini.',
    bullets: [
      'Dibuka dengan didampingi wali',
      'Persyaratan disesuaikan dengan usia',
      'Membiasakan menabung dan memantau saldo',
    ],
    audience: 'Remaja, anak, dan orang tua atau wali.',
  },
]

export const BANK_ADVANTAGES = [
  {
    id: 'elegant',
    title: 'Pengalaman Perbankan Elegan',
    mobileTitle: 'Elegant Banking Experience',
    description:
      'Antarmuka perbankan digital yang tenang, profesional, dan konsisten agar pengelolaan simpanan harian terasa nyaman serta bebas gangguan visual.',
  },
  {
    id: 'flexible',
    title: 'Simpanan Fleksibel',
    mobileTitle: 'Flexible Savings',
    description:
      'Rangkaian produk tabungan harian, giro operasional usaha, hingga deposito berjangka dengan pilihan tenor 1 hingga 12 bulan sesuai horizon dana Anda.',
  },
  {
    id: 'transparent',
    title: 'Informasi Transparan',
    mobileTitle: 'Transparent Information',
    description:
      'Suku bunga tahunan, setoran awal, saldo minimum, dan biaya administrasi bulanan disajikan secara terbuka di setiap halaman katalog maupun detail produk.',
  },
  {
    id: 'digital',
    title: 'Layanan Digital Praktis',
    mobileTitle: 'Convenient Digital Services',
    description:
      'Akses perbandingan produk, kalkulator proyeksi bunga, hingga simulasi pembukaan rekening langsung dari satu kanal web tanpa langkah berlapis.',
  },
  {
    id: 'customer',
    title: 'Berorientasi Nasabah',
    mobileTitle: 'Customer-Oriented',
    description:
      'Disusun untuk menjawab kebutuhan mahasiswa, lulusan baru, profesional muda, karyawan, dan pemilik usaha kecil melalui bahasa yang lugas.',
  },
]

export const BANK_IDENTITY = [
  { label: 'Nama bank', value: 'ZUVÉRA BANK' },
  { label: 'Tagline institusi', value: 'A Legacy of Trust. A Future of Possibilities.' },
  { label: 'Jenis bank', value: 'Bank Konvensional Digital' },
  { label: 'Model layanan', value: 'Digital-first banking' },
  { label: 'Fokus produk', value: 'Tabungan, Giro Usaha & Deposito Berjangka' },
]

export const SERVICE_SEGMENTS = [
  {
    id: 'profesional',
    title: 'Profesional Muda',
    description:
      'Pengelolaan gaji bulanan, dana darurat harian, serta penempatan likuiditas yang rapi melalui satu alur digital.',
  },
  {
    id: 'karyawan',
    title: 'Karyawan',
    description:
      'Kombinasi tabungan rutin berbiaya ringan dan deposito berjangka dengan tenor tetap 1 hingga 12 bulan.',
  },
  {
    id: 'mahasiswa',
    title: 'Mahasiswa',
    description:
      'Rekening tabungan perorangan dengan setoran awal terjangkau Rp100.000 dan bebas biaya administrasi bulanan.',
  },
  {
    id: 'lulusan',
    title: 'Lulusan Perguruan Tinggi',
    description:
      'Langkah awal membangun disiplin menabung saat memasuki fase awal karier dengan informasi biaya yang mudah dipahami.',
  },
]

export const DIGITAL_PILLARS = [
  {
    title: 'Transparansi Penuh',
    description:
      'Seluruh suku bunga tahunan, setoran awal, saldo minimum, dan biaya penutupan rekening dijabarkan lugas tanpa istilah tersembunyi.',
  },
  {
    title: 'Akses Digital Menyeluruh',
    description:
      'Perbandingan produk, simulasi pembukaan rekening, dan rincian persyaratan nasabah tersedia langsung dalam satu ekosistem web.',
  },
  {
    title: 'Fleksibilitas Simpanan',
    description:
      'Pilihan tabungan harian, rekening giro untuk aktivitas usaha, hingga deposito berjangka dengan imbal hasil hingga 3,50% per tahun.',
  },
]

export const DEPOSIT_TIER_CARDS: { tenor: DepositTenor; label: string; rateLabel: string }[] = [
  { tenor: 1, label: '1 bulan', rateLabel: '2,75%' },
  { tenor: 3, label: '3 bulan', rateLabel: '3,00%' },
  { tenor: 6, label: '6 bulan', rateLabel: '3,25%' },
  { tenor: 12, label: '12 bulan', rateLabel: '3,50%' },
]
