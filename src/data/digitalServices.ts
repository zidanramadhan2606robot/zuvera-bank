export type DigitalServiceTab = 'home' | 'qris' | 'transfer' | 'bayar' | 'topup' | 'mutasi'

export type TransferMethodId = 'sesama' | 'bifast' | 'online' | 'skn' | 'rtgs'

export type BillerCategoryId =
  | 'pln'
  | 'bpjs'
  | 'pendidikan'
  | 'pdam'
  | 'tiket-travel'
  | 'ecommerce'
  | 'pajak'
  | 'kartu-kredit'
  | 'asuransi'
  | 'angsuran'
  | 'internet-tv'

export type TopUpCategoryId = 'pln-prabayar' | 'ewallet' | 'pulsa' | 'paket-data'

export interface QrisMerchant {
  id: string
  name: string
  city: string
  category: string
  defaultAmount: number
  currency?: 'IDR' | 'SGD'
  fxRate?: number
  foreignAmount?: number
  crossBorderLabel?: string
}

export interface TransferMethodSpec {
  id: TransferMethodId
  name: string
  shortLabel: string
  feeLabel: string
  baseFee: number
  minAmount: number
  maxPerTx: string
  settlement: string
}

export interface BillerCategorySpec {
  id: BillerCategoryId
  label: string
  shortLabel: string
  description: string
  providers: string[]
  inputLabel: string
  inputPlaceholder: string
  sampleId: string
  sampleCustomerName: string
  samplePeriod: string
  sampleAmount: number
  adminFee: number
}

export interface TopUpPackageOption {
  id: string
  label: string
  detail: string
  price: number
}

export interface TopUpCategorySpec {
  id: TopUpCategoryId
  label: string
  shortLabel: string
  description: string
  providers: { id: string; name: string; tag?: string }[]
  inputLabel: string
  inputPlaceholder: string
  sampleTarget: string
  sampleHolderName: string
  adminFee: number
  nominals?: number[]
  packages?: TopUpPackageOption[]
}

export interface DigitalLimitRow {
  service: string
  perTxLimit: string
  dailyLimit: string
  savingsFee: string
  prestiseFee: string
}

export interface DigitalTransaction {
  id: string
  refCode: string
  timestamp: string
  service: 'qris' | 'transfer' | 'bayar' | 'topup'
  categoryLabel: string
  title: string
  subtitle: string
  targetDetail: string
  amount: number
  fee: number
  total: number
  plnToken?: string
  plnKwh?: string
  note?: string
}

export const INITIAL_PREVIEW_BALANCE = 25_000_000
export const INITIAL_BIFAST_QUOTA = 25
export const PREVIEW_ACCOUNT_NUMBER = '1004 2406 8810'
export const PREVIEW_ACCOUNT_HOLDER = 'DENI SUMARGO'

export const QRIS_MERCHANTS: QrisMerchant[] = [
  {
    id: 'kopi-kenangan',
    name: 'Kopi Kenangan – Palembang Icon',
    city: 'Palembang',
    category: 'F&B · QRIS Domestik',
    defaultAmount: 48_000,
    currency: 'IDR',
  },
  {
    id: 'pagi-sore',
    name: 'Restoran Pagi Sore Sudirman',
    city: 'Palembang',
    category: 'Kuliner · QRIS Domestik',
    defaultAmount: 245_000,
    currency: 'IDR',
  },
  {
    id: 'indomaret',
    name: 'Indomaret Point Rivai',
    city: 'Palembang',
    category: 'Ritel Harian · QRIS Domestik',
    defaultAmount: 82_500,
    currency: 'IDR',
  },
  {
    id: 'plaza-senayan',
    name: 'Galeri Batik Nusantara',
    city: 'Jakarta Selatan',
    category: 'Ritel · QRIS Domestik',
    defaultAmount: 650_000,
    currency: 'IDR',
  },
  {
    id: 'changi-sg',
    name: 'Changi T3 Duty Free',
    city: 'Singapore',
    category: 'QRIS Cross-Border (SG)',
    currency: 'SGD',
    foreignAmount: 28,
    fxRate: 12_150,
    defaultAmount: 340_200,
    crossBorderLabel: 'SGD 28,00 × Rp12.150',
  },
]

export const TRANSFER_METHODS: TransferMethodSpec[] = [
  {
    id: 'sesama',
    name: 'Sesama ZUVÉRA',
    shortLabel: 'Sesama',
    feeLabel: 'Rp0',
    baseFee: 0,
    minAmount: 10_000,
    maxPerTx: 'Rp500 Juta',
    settlement: 'Seketika 24/7',
  },
  {
    id: 'bifast',
    name: 'BI-FAST',
    shortLabel: 'BI-FAST',
    feeLabel: 'Gratis 25× / bln',
    baseFee: 2_500,
    minAmount: 10_000,
    maxPerTx: 'Rp250 Juta',
    settlement: 'Seketika 24/7',
  },
  {
    id: 'online',
    name: 'Transfer Online',
    shortLabel: 'Online',
    feeLabel: 'Rp6.500',
    baseFee: 6_500,
    minAmount: 10_000,
    maxPerTx: 'Rp50 Juta',
    settlement: 'Seketika 24/7',
  },
  {
    id: 'skn',
    name: 'SKN / LLG',
    shortLabel: 'SKN',
    feeLabel: 'Rp2.900',
    baseFee: 2_900,
    minAmount: 10_000,
    maxPerTx: 'Rp1 Miliar',
    settlement: 'Hari kerja kliring BI',
  },
  {
    id: 'rtgs',
    name: 'BI-RTGS',
    shortLabel: 'RTGS',
    feeLabel: 'Rp25.000',
    baseFee: 25_000,
    minAmount: 100_000_000,
    maxPerTx: 'Tanpa batas',
    settlement: 'Hari kerja > Rp100 Juta',
  },
]

export const DESTINATION_BANKS = [
  'Bank Mandiri',
  'Bank Central Asia (BCA)',
  'Bank Rakyat Indonesia (BRI)',
  'Bank Negara Indonesia (BNI)',
  'Bank Syariah Indonesia (BSI)',
  'CIMB Niaga',
  'Bank Permata',
  'SeaBank Indonesia',
]

export const SAMPLE_TRANSFER_PRESET = {
  sesamaAccount: '1004 8819 3302',
  sesamaRecipient: 'NADIA KUSUMA PUTRI',
  otherBank: 'Bank Central Asia (BCA)',
  otherAccount: '5210 8842 19',
  otherRecipient: 'RENDRA WIJAYA',
  defaultAmount: 500_000,
}

export const BILLER_CATEGORIES: BillerCategorySpec[] = [
  {
    id: 'pln',
    label: 'PLN Pascabayar',
    shortLabel: 'PLN',
    description: 'Tagihan listrik bulanan PLN untuk rumah tangga maupun usaha.',
    providers: ['PLN Pascabayar', 'PLN Non-Taglis'],
    inputLabel: 'ID Pelanggan PLN',
    inputPlaceholder: 'Contoh: 538210492811',
    sampleId: '538210492811',
    sampleCustomerName: 'DENI SUMARGO · R1/2200VA',
    samplePeriod: 'Desember 2026',
    sampleAmount: 486_500,
    adminFee: 2_500,
  },
  {
    id: 'bpjs',
    label: 'BPJS',
    shortLabel: 'BPJS',
    description: 'Pembayaran iuran rutin BPJS Kesehatan dan BPJS Ketenagakerjaan.',
    providers: ['BPJS Kesehatan', 'BPJS Ketenagakerjaan (BPU)'],
    inputLabel: 'Nomor Virtual Account BPJS',
    inputPlaceholder: 'Contoh: 888880192837465',
    sampleId: '888880192837465',
    sampleCustomerName: 'DENI SUMARGO (Kelas I · 1 Peserta)',
    samplePeriod: 'Desember 2026',
    sampleAmount: 150_000,
    adminFee: 2_500,
  },
  {
    id: 'pendidikan',
    label: 'Pendidikan',
    shortLabel: 'Pendidikan',
    description: 'Pembayaran UKT, SPP semester, dan biaya registrasi kampus serta sekolah.',
    providers: [
      'Politeknik Negeri Sriwijaya (POLSRI)',
      'Universitas Sriwijaya (UNSRI)',
      'Universitas Indonesia (UI)',
      'Institut Teknologi Bandung (ITB)',
      'Universitas Gadjah Mada (UGM)',
      'Bina Nusantara (BINUS)',
    ],
    inputLabel: 'NIM / Kode Billing Mahasiswa',
    inputPlaceholder: 'Contoh: 062330801492',
    sampleId: '062330801492',
    sampleCustomerName: 'DENI SUMARGO · UKT Semester 5',
    samplePeriod: 'Ganjil 2026/2027',
    sampleAmount: 4_500_000,
    adminFee: 2_500,
  },
  {
    id: 'pdam',
    label: 'PDAM',
    shortLabel: 'PDAM',
    description: 'Tagihan air bersih PDAM di seluruh kota dan kabupaten Indonesia.',
    providers: [
      'PDAM Tirta Musi Palembang',
      'PAM Jaya DKI Jakarta',
      'PDAM Surya Sembada Surabaya',
      'PDAM Tirtawening Bandung',
    ],
    inputLabel: 'Nomor Pelanggan PDAM',
    inputPlaceholder: 'Contoh: 041192837',
    sampleId: '041192837',
    sampleCustomerName: 'DENI SUMARGO · Pemakaian 24 m³',
    samplePeriod: 'Desember 2026',
    sampleAmount: 142_800,
    adminFee: 2_500,
  },
  {
    id: 'tiket-travel',
    label: 'Tiket & Travel',
    shortLabel: 'Tiket & Travel',
    description: 'Pelunasan kode bayar kereta api, penerbangan domestik, kapal, dan hotel.',
    providers: ['Kereta Api Indonesia (KAI)', 'Garuda Indonesia', 'Citilink', 'PELNI', 'Traveloka VA'],
    inputLabel: 'Kode Pembayaran / Booking',
    inputPlaceholder: 'Contoh: KAI8849201',
    sampleId: 'KAI8849201',
    sampleCustomerName: 'Eksekutif · PLM → GMR (1 Penumpang)',
    samplePeriod: '14 Des 2026',
    sampleAmount: 685_000,
    adminFee: 4_000,
  },
  {
    id: 'ecommerce',
    label: 'E-Commerce',
    shortLabel: 'E-Commerce',
    description: 'Pembayaran Virtual Account marketplace secara instan tanpa konfirmasi manual.',
    providers: ['Tokopedia VA', 'Shopee VA', 'Blibli VA', 'Lazada VA'],
    inputLabel: 'Nomor Virtual Account',
    inputPlaceholder: 'Contoh: 807708129940221',
    sampleId: '807708129940221',
    sampleCustomerName: 'Pesanan #INV-20261201-8812',
    samplePeriod: 'Batas bayar 24 jam',
    sampleAmount: 349_000,
    adminFee: 1_000,
  },
  {
    id: 'pajak',
    label: 'Pajak',
    shortLabel: 'Pajak',
    description: 'Setoran pajak negara (MPN G3), Pajak Bumi & Bangunan, serta e-Samsat tanpa biaya admin.',
    providers: ['Pajak Negara (MPN G3 / DJP)', 'PBB-P2 Daerah', 'e-Samsat Kendaraan'],
    inputLabel: 'Kode Billing / NOP',
    inputPlaceholder: 'Contoh: 020261201884912',
    sampleId: '020261201884912',
    sampleCustomerName: 'PPh Pasal 21 · Masa Nov 2026',
    samplePeriod: 'NTPN Instan',
    sampleAmount: 1_250_000,
    adminFee: 0,
  },
  {
    id: 'kartu-kredit',
    label: 'Kartu Kredit',
    shortLabel: 'Kartu Kredit',
    description: 'Pelunasan tagihan kartu kredit ZUVÉRA maupun bank penerbit lain di Indonesia.',
    providers: ['ZUVÉRA Signature Card', 'BCA Card / Visa', 'Mandiri Mastercard', 'BNI Visa'],
    inputLabel: 'Nomor Kartu Kredit (16 Digit)',
    inputPlaceholder: 'Contoh: 4532891044218821',
    sampleId: '4532891044218821',
    sampleCustomerName: 'DENI SUMARGO · Tagihan Penuh',
    samplePeriod: 'Jatuh Tempo 10 Des 2026',
    sampleAmount: 2_150_000,
    adminFee: 3_500,
  },
  {
    id: 'asuransi',
    label: 'Asuransi',
    shortLabel: 'Asuransi',
    description: 'Pembayaran premi berkala asuransi jiwa, kesehatan, dan perlindungan aset.',
    providers: ['Prudential Indonesia', 'Allianz Life', 'AXA Mandiri', 'Manulife Indonesia'],
    inputLabel: 'Nomor Polis Asuransi',
    inputPlaceholder: 'Contoh: 88401928',
    sampleId: '88401928',
    sampleCustomerName: 'DENI SUMARGO · Premi Bulanan',
    samplePeriod: 'Desember 2026',
    sampleAmount: 750_000,
    adminFee: 2_500,
  },
  {
    id: 'angsuran',
    label: 'Angsuran',
    shortLabel: 'Angsuran',
    description: 'Cicilan kendaraan bermotor dan pembiayaan multifinance terdaftar OJK.',
    providers: ['FIFGROUP', 'Adira Finance', 'BCA Finance', 'OTO Multiartha'],
    inputLabel: 'Nomor Kontrak Pembiayaan',
    inputPlaceholder: 'Contoh: 30192847561',
    sampleId: '30192847561',
    sampleCustomerName: 'DENI SUMARGO · Angsuran ke-18 / 36',
    samplePeriod: 'Desember 2026',
    sampleAmount: 1_425_000,
    adminFee: 3_000,
  },
  {
    id: 'internet-tv',
    label: 'Internet & TV Kabel',
    shortLabel: 'Internet & TV',
    description: 'Tagihan layanan broadband rumah dan televisi berlangganan setiap bulan.',
    providers: ['IndiHome', 'Biznet Home', 'MyRepublic', 'First Media'],
    inputLabel: 'ID Pelanggan Internet',
    inputPlaceholder: 'Contoh: 122849102938',
    sampleId: '122849102938',
    sampleCustomerName: 'DENI SUMARGO · Fiber 100 Mbps',
    samplePeriod: 'Desember 2026',
    sampleAmount: 395_000,
    adminFee: 2_500,
  },
]

export const TOPUP_CATEGORIES: TopUpCategorySpec[] = [
  {
    id: 'pln-prabayar',
    label: 'PLN Prabayar',
    shortLabel: 'PLN Prabayar',
    description: 'Pembelian token listrik prabayar dengan 20 digit kode stroom langsung pada bukti transaksi.',
    providers: [{ id: 'pln-token', name: 'Token Listrik PLN', tag: '20 Digit Instan' }],
    inputLabel: 'Nomor Meter / ID Pelanggan',
    inputPlaceholder: 'Contoh: 14208849102',
    sampleTarget: '14208849102',
    sampleHolderName: 'DENI SUMARGO · R1/1300VA',
    adminFee: 2_500,
    nominals: [20_000, 50_000, 100_000, 200_000, 500_000, 1_000_000],
  },
  {
    id: 'ewallet',
    label: 'E-Wallet',
    shortLabel: 'E-Wallet',
    description: 'Isi saldo GoPay, DANA, ShopeePay, OVO, LinkAja, dan AstraPay secara real-time.',
    providers: [
      { id: 'gopay', name: 'GoPay', tag: 'Customer' },
      { id: 'dana', name: 'DANA', tag: 'Instan' },
      { id: 'shopeepay', name: 'ShopeePay', tag: 'Instan' },
      { id: 'ovo', name: 'OVO', tag: 'Cash' },
      { id: 'linkaja', name: 'LinkAja', tag: 'Instan' },
      { id: 'astrapay', name: 'AstraPay', tag: 'Instan' },
    ],
    inputLabel: 'Nomor Ponsel Terdaftar',
    inputPlaceholder: 'Contoh: 081278904412',
    sampleTarget: '081278904412',
    sampleHolderName: 'DENI SUMARGO',
    adminFee: 1_000,
    nominals: [25_000, 50_000, 100_000, 250_000, 500_000, 1_000_000],
  },
  {
    id: 'pulsa',
    label: 'Pulsa',
    shortLabel: 'Pulsa',
    description: 'Isi ulang pulsa reguler semua operator seluler Indonesia dengan deteksi prefix otomatis.',
    providers: [
      { id: 'telkomsel', name: 'Telkomsel' },
      { id: 'indosat', name: 'Indosat Ooredoo' },
      { id: 'xl', name: 'XL Axiata' },
      { id: 'tri', name: 'Tri (3)' },
      { id: 'smartfren', name: 'Smartfren' },
    ],
    inputLabel: 'Nomor Handphone',
    inputPlaceholder: 'Contoh: 081278904412',
    sampleTarget: '081278904412',
    sampleHolderName: 'Nomor Prabayar Aktif',
    adminFee: 1_500,
    nominals: [15_000, 25_000, 50_000, 100_000, 200_000, 500_000],
  },
  {
    id: 'paket-data',
    label: 'Paket Data',
    shortLabel: 'Paket Data',
    description: 'Pilihan paket internet kuota bulanan dan harian langsung aktif tanpa biaya admin.',
    providers: [
      { id: 'telkomsel', name: 'Telkomsel' },
      { id: 'indosat', name: 'Indosat Ooredoo' },
      { id: 'xl', name: 'XL Axiata' },
      { id: 'tri', name: 'Tri (3)' },
      { id: 'smartfren', name: 'Smartfren' },
    ],
    inputLabel: 'Nomor Handphone',
    inputPlaceholder: 'Contoh: 081278904412',
    sampleTarget: '081278904412',
    sampleHolderName: 'Nomor Prabayar Aktif',
    adminFee: 0,
    packages: [
      { id: 'data-15gb', label: 'Internet 15 GB / 30 Hari', detail: 'Kuota utama 24 jam semua jaringan', price: 58_000 },
      { id: 'data-25gb', label: 'Combo 25 GB / 30 Hari', detail: 'Kuota utama + 60 menit telepon', price: 85_000 },
      { id: 'data-45gb', label: 'Freedom 45 GB / 30 Hari', detail: 'Kuota penuh tanpa pembagian waktu', price: 125_000 },
      { id: 'data-75gb', label: 'Prioritas 75 GB / 30 Hari', detail: 'Kecepatan maksimal + bebas akses rapat daring', price: 175_000 },
    ],
  },
]

export const INITIAL_TRANSACTIONS: DigitalTransaction[] = [
  {
    id: 'tx-seed-1',
    refCode: 'ZVR-20261201-409182',
    timestamp: '01 Des 2026 · 08:42 WIB',
    service: 'qris',
    categoryLabel: 'QRIS Domestik',
    title: 'Kopi Kenangan – Palembang Icon',
    subtitle: 'Pembayaran QRIS Merchant',
    targetDetail: 'Palembang · NMID ID10248819201',
    amount: 48_000,
    fee: 0,
    total: 48_000,
  },
  {
    id: 'tx-seed-2',
    refCode: 'ZVR-20261201-391044',
    timestamp: '30 Nov 2026 · 19:15 WIB',
    service: 'topup',
    categoryLabel: 'Top-Up E-Wallet',
    title: 'GoPay · 081278904412',
    subtitle: 'Isi Saldo E-Wallet',
    targetDetail: 'DENI SUMARGO',
    amount: 150_000,
    fee: 1_000,
    total: 151_000,
  },
]

export const DIGITAL_LIMIT_ROWS: DigitalLimitRow[] = [
  {
    service: 'QRIS Domestik & Cross-Border',
    perTxLimit: 'Rp10.000.000',
    dailyLimit: 'Rp50.000.000',
    savingsFee: 'Rp0',
    prestiseFee: 'Rp0',
  },
  {
    service: 'Transfer Sesama ZUVÉRA',
    perTxLimit: 'Rp500.000.000',
    dailyLimit: 'Rp1.000.000.000',
    savingsFee: 'Rp0',
    prestiseFee: 'Rp0',
  },
  {
    service: 'Transfer Antarbank BI-FAST',
    perTxLimit: 'Rp250.000.000',
    dailyLimit: 'Rp500.000.000',
    savingsFee: 'Rp0 (25×/bln), lalu Rp2.500',
    prestiseFee: 'Rp0 tanpa batas',
  },
  {
    service: 'Transfer Online (Realtime)',
    perTxLimit: 'Rp50.000.000',
    dailyLimit: 'Rp150.000.000',
    savingsFee: 'Rp6.500',
    prestiseFee: 'Rp0 (kuota prioritas)',
  },
  {
    service: 'BI-RTGS (Nominal Besar)',
    perTxLimit: 'Mulai Rp100.000.000',
    dailyLimit: 'Sesuai saldo',
    savingsFee: 'Rp25.000',
    prestiseFee: 'Rp15.000',
  },
  {
    service: 'Bayar Tagihan & Virtual Account (11 Kategori)',
    perTxLimit: 'Rp250.000.000',
    dailyLimit: 'Rp500.000.000',
    savingsFee: 'Rp0 – Rp4.000',
    prestiseFee: 'Rp0 – Rp2.500',
  },
  {
    service: 'Top-Up PLN Prabayar, E-Wallet, Pulsa & Data',
    perTxLimit: 'Rp20.000.000',
    dailyLimit: 'Rp50.000.000',
    savingsFee: 'Rp0 – Rp2.500',
    prestiseFee: 'Rp0 – Rp1.500',
  },
]
