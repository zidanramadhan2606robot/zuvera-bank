import {
  ArrowRight,
  Building2,
  Eye,
  Gauge,
  Laptop,
  PiggyBank,
  ShieldCheck,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ZuveraDebitCard } from '../components/brand/ZuveraDebitCard'
import { ZuveraMark } from '../components/brand/ZuveraLogo'
import { SavingsProjectionCalculator } from '../components/calculators/SavingsProjectionCalculator'
import { KineticRevealText } from '../components/motion/KineticRevealText'
import { MarqueeTrack } from '../components/motion/MarqueeTrack'
import { StickyStackCard } from '../components/motion/StickyStackCard'
import { ProductDetailSheet, type ExpandableDeckId } from '../components/products/ProductDetailSheet'
import { OptimizedImage } from '../components/ui/OptimizedImage'
import { useOnboarding } from '../context/useOnboarding'
import { BANK_ADVANTAGES, PRODUCTS, SERVICE_SEGMENTS, type ProductId } from '../data/products'

const ADVANTAGE_ICONS = [Building2, PiggyBank, Eye, Laptop, Gauge, ShieldCheck]

const PROOF_CARDS = [
  ...BANK_ADVANTAGES.map((item, idx) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    icon: ADVANTAGE_ICONS[idx % ADVANTAGE_ICONS.length],
  })),
  {
    id: 'flexible-deposit',
    title: 'Pencairan Deposito Tanpa Potongan Pokok',
    description:
      'Bila deposito dicairkan sebelum jatuh tempo, dana pokok kembali 100% utuh dan bilyet tetap bisa menjadi agunan kredit tunai hingga 90%.',
    icon: ShieldCheck,
  },
]

const HERO_ROW_ONE = [
  {
    kind: 'photo' as const,
    name: 'hero-exterior' as const,
    alt: 'Fasad arsitektur neoklasik ZUVÉRA BANK',
    label: 'Warisan Kepercayaan',
  },
  {
    kind: 'badge' as const,
    eyebrow: 'ZUVÉRA Savings',
    value: '2,50%',
    sub: 'Bunga hingga / thn',
  },
  {
    kind: 'debit' as const,
  },
  {
    kind: 'photo' as const,
    name: 'hero-teller' as const,
    alt: 'Ruang layanan nasabah eksklusif ZUVÉRA BANK',
    label: 'Layanan Terbuka',
  },
  {
    kind: 'badge' as const,
    eyebrow: 'Time Deposit',
    value: '4,25%',
    sub: 'Plafon maksimal LPS',
  },
  {
    kind: 'photo' as const,
    name: 'atrium-ceiling' as const,
    alt: 'Atrium kubah kaca perunggu ZUVÉRA BANK',
    label: 'Transparansi Penuh',
  },
]

const HERO_ROW_TWO = [
  { kind: 'badge' as const, eyebrow: 'Biaya Admin', value: 'Rp0', sub: 'Bebas potongan bulanan' },
  { kind: 'photo' as const, name: 'poster-vault' as const, alt: 'Brankas perunggu klasik ZUVÉRA BANK', label: 'Keamanan Berlapis' },
  { kind: 'badge' as const, eyebrow: 'Transfer BI-FAST', value: 'Gratis 25×', sub: 'Setiap bulan (Savings)' },
  { kind: 'photo' as const, name: 'poster-ecosystem' as const, alt: 'Galeri klasik pilar emas ZUVÉRA BANK', label: 'Layanan 24/7' },
  { kind: 'badge' as const, eyebrow: 'Business Giro', value: '2,25%', sub: 'Jasa giro hingga / thn' },
  { kind: 'badge' as const, eyebrow: 'Penjaminan', value: '100% LPS', sub: 'Hingga Rp2 Miliar' },
]

interface SegmentRecommendation {
  id: string
  label: string
  description: string
  recommendedProduct: string
  modalProduct: ProductId
  productPath: string
  metrics: { label: string; value: string }[]
}

const SEGMENT_RECOMMENDATIONS: SegmentRecommendation[] = [
  {
    id: 'mahasiswa',
    label: 'Mahasiswa',
    description:
      SERVICE_SEGMENTS.find((s) => s.id === 'mahasiswa')?.description ??
      'ZUVÉRA Tunas & Savings bebas biaya admin selamanya tanpa saldo mengendap dan bunga harian kompetitif.',
    recommendedProduct: 'ZUVÉRA Tunas / ZUVÉRA Savings',
    modalProduct: 'savings',
    productPath: PRODUCTS.savings.path,
    metrics: [
      { label: 'Setoran awal', value: 'Rp0 (Tunas)' },
      { label: 'Biaya admin', value: 'Rp0 selamanya' },
      { label: 'Suku bunga', value: '2,00%–2,50% p.a.' },
    ],
  },
  {
    id: 'profesional',
    label: 'Profesional Muda',
    description:
      SERVICE_SEGMENTS.find((s) => s.id === 'profesional')?.description ??
      'Bebas admin bulanan, gratis 25× BI-FAST, dan bunga harian hingga 2,50% p.a. plus ZUVÉRA Impian 3,25% p.a.',
    recommendedProduct: 'ZUVÉRA Savings + Impian',
    modalProduct: 'savings',
    productPath: '/produk',
    metrics: [
      { label: 'Bunga tabungan', value: PRODUCTS.savings.interestLabel },
      { label: 'Bunga Impian', value: '3,25% / thn' },
      { label: 'Gratis BI-FAST', value: '25× / bulan' },
    ],
  },
  {
    id: 'karyawan',
    label: 'Karyawan',
    description:
      SERVICE_SEGMENTS.find((s) => s.id === 'karyawan')?.description ??
      'Kombinasi rekening gaji harian tanpa potongan admin dan e-Deposito hingga 4,25% p.a. tanpa penalti pokok.',
    recommendedProduct: 'ZUVÉRA Savings + Time Deposit',
    modalProduct: 'deposito',
    productPath: PRODUCTS.deposito.path,
    metrics: [
      { label: 'Min. deposito', value: PRODUCTS.deposito.minDepositLabel },
      { label: 'Bunga deposito', value: PRODUCTS.deposito.interestLabel },
      { label: 'Penalti pokok', value: 'Rp0 (utuh 100%)' },
    ],
  },
  {
    id: 'prioritas',
    label: 'Nasabah Prioritas',
    description:
      SERVICE_SEGMENTS.find((s) => s.id === 'prioritas')?.description ??
      'Layanan ZUVÉRA Prestise untuk saldo gabungan mulai Rp250 juta dengan bunga 3,50% p.a. dan Kartu Metal Songket.',
    recommendedProduct: 'ZUVÉRA Prestise + Time Deposit',
    modalProduct: 'deposito',
    productPath: '/produk#varian-tabungan',
    metrics: [
      { label: 'Min. saldo gabungan', value: 'Rp250 Juta' },
      { label: 'Bunga Prestise', value: '3,50% / thn' },
      { label: 'BI-FAST & ATM', value: 'Gratis tanpa batas' },
    ],
  },
  {
    id: 'usaha-kecil',
    label: 'Pemilik Usaha Kecil',
    description: PRODUCTS.giro.targetAudienceDesc,
    recommendedProduct: PRODUCTS.giro.name,
    modalProduct: 'giro',
    productPath: PRODUCTS.giro.path,
    metrics: [
      { label: 'Setoran awal', value: PRODUCTS.giro.minDepositLabel },
      { label: 'Jasa giro', value: PRODUCTS.giro.interestLabel },
      { label: 'Gratis BI-FAST', value: '50× / bulan' },
    ],
  },
]

interface PosterDeckSpec {
  id: ExpandableDeckId
  indexLabel: string
  title: string
  subtitle: string
  specs: string[]
  glowStyle: string
}

const POSTER_DECK: PosterDeckSpec[] = [
  {
    id: 'savings',
    indexLabel: '01 · Tabungan Perorangan',
    title: 'ZUVÉRA Savings',
    subtitle: 'Rekening harian untuk transaksi rutin, pembayaran QRIS, dan tabungan berbunga harian.',
    specs: ['Setoran Rp50rb', 'Hingga 2,50% p.a.', 'Admin Rp0', 'Gratis 25× BI-FAST'],
    glowStyle:
      'radial-gradient(circle at 88% 18%, rgba(229,193,138,0.42) 0%, rgba(194,161,108,0.18) 38%, rgba(30,20,16,0) 72%)',
  },
  {
    id: 'giro',
    indexLabel: '02 · Giro Usaha & Korporasi',
    title: 'ZUVÉRA Business Giro',
    subtitle: 'Rekening operasional untuk memisahkan kas bisnis dengan kontrol persetujuan tim.',
    specs: ['Setoran Rp500rb', 'Jasa Giro 0,50% - 2,25%', 'Gratis 50× BI-FAST', 'Bulk Payroll'],
    glowStyle:
      'radial-gradient(circle at 86% 20%, rgba(194,161,108,0.4) 0%, rgba(128,96,68,0.22) 42%, rgba(30,20,16,0) 74%)',
  },
  {
    id: 'deposito',
    indexLabel: '03 · Deposito Berjangka',
    title: 'ZUVÉRA Time Deposit',
    subtitle: 'Simpanan berjangka berbunga tetap dengan pilihan tenor 1 sampai 12 bulan.',
    specs: ['Mulai Rp1 Juta', 'Hingga 4,25% p.a.', 'Rp0 Penalti Pokok', '100% Dijamin LPS'],
    glowStyle:
      'radial-gradient(circle at 85% 22%, rgba(229,193,138,0.34) 0%, rgba(143,115,89,0.22) 40%, rgba(30,20,16,0) 74%)',
  },
  {
    id: 'variants',
    indexLabel: '04 · Lini Tabungan Lengkap',
    title: 'Varian Tabungan',
    subtitle: 'Empat pilihan rekening tabungan aktif mulai dari pelajar hingga nasabah prioritas Prestise.',
    specs: ['Savings Reguler', 'ZUVÉRA Impian', 'ZUVÉRA Prestise', 'ZUVÉRA Tunas'],
    glowStyle:
      'radial-gradient(circle at 86% 18%, rgba(233,221,201,0.34) 0%, rgba(194,161,108,0.2) 38%, rgba(30,20,16,0) 74%)',
  },
]

const POSTER_PHOTO_META: Record<
  ExpandableDeckId,
  { name: 'poster-savings' | 'hero-teller' | 'poster-vault' | 'poster-ecosystem'; alt: string }
> = {
  savings: {
    name: 'poster-savings',
    alt: 'Ornamen marmer klasik dan folio kulit ZUVÉRA Savings',
  },
  giro: {
    name: 'hero-teller',
    alt: 'Ruang layanan privat kayu kenari ZUVÉRA Business Giro',
  },
  deposito: {
    name: 'poster-vault',
    alt: 'Brankas perunggu klasik ZUVÉRA Time Deposit',
  },
  variants: {
    name: 'poster-ecosystem',
    alt: 'Galeri pilar klasik bersepuh emas Varian Tabungan ZUVÉRA BANK',
  },
}

function PosterArtwork({ id }: { id: ExpandableDeckId }) {
  const photo = POSTER_PHOTO_META[id]
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <OptimizedImage
        name={photo.name}
        alt={photo.alt}
        width={1400}
        height={900}
        priority
        sizes="(max-width: 767px) 100vw, 1024px"
        className="h-full w-full object-cover object-center opacity-45 transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/75 to-espresso/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso/85 via-espresso/40 to-transparent" />
    </div>
  )
}

export function BerandaPage() {
  const { openModal } = useOnboarding()
  const [activeSheetId, setActiveSheetId] = useState<ExpandableDeckId | null>(null)
  const [plannerProduct, setPlannerProduct] = useState<ProductId>('savings')
  const [activeSegmentId, setActiveSegmentId] = useState<string>(SEGMENT_RECOMMENDATIONS[0].id)
  const closeSheet = useCallback(() => setActiveSheetId(null), [])

  const prefersReducedMotion = useReducedMotion()
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(min-width: 768px)').matches
      : true,
  )

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const mqDesktop = window.matchMedia('(min-width: 768px)')
    const update = () => setIsDesktop(mqDesktop.matches)
    update()
    mqDesktop.addEventListener('change', update)
    return () => {
      mqDesktop.removeEventListener('change', update)
    }
  }, [])

  const leftProofCards = PROOF_CARDS.slice(0, 3)
  const rightProofCards = PROOF_CARDS.slice(3, 6)
  const heroMarqueeSpeed = isDesktop ? 35 : 20
  const activeSegment =
    SEGMENT_RECOMMENDATIONS.find((seg) => seg.id === activeSegmentId) ?? SEGMENT_RECOMMENDATIONS[0]

  return (
    <div className="flex flex-col gap-2.5">
      {/* SECTION 1: Minimalist Dark Hero + Delayed Rising Dual Opposing Marquees */}
      <section className="section-shell-dark flex min-h-[92vh] flex-col justify-between overflow-hidden">
        {/* Centered Headline Stack */}
        <div className="relative z-10 mx-auto max-w-4xl px-6 pb-10 pt-36 text-center md:pt-48">
          <KineticRevealText
            as="h1"
            surface="dark"
            immediate
            segments={[
              { text: 'A Legacy of Trust. A Future of ' },
              { text: 'Possibilities.', accent: true },
            ]}
            className="font-display text-[clamp(2.4rem,5.6vw,4.5rem)] font-semibold leading-[1.06] tracking-tight text-ivory"
          />

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-ink-dark-muted md:text-base">
            Tabungan harian, giro usaha, dan deposito berjangka dengan bunga kompetitif dalam batas
            penjaminan LPS dan tanpa potongan biaya bulanan.
          </p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.001, y: 150 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'tween', duration: 1, ease: [0, -0.02, 0, 0.98] }}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
              className="w-full sm:w-auto"
            >
              <Link
                to="/produk"
                className="btn-gold-glow inline-flex w-full items-center justify-center gap-2 rounded-[14px] px-7 py-3.5 text-xs font-semibold tracking-wide text-espresso sm:w-auto"
              >
                <span>Jelajahi Produk Simpanan</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
              className="w-full sm:w-auto"
            >
              <Link
                to="/profil"
                className="inline-flex w-full items-center justify-center rounded-[14px] border border-gold/40 bg-ivory/5 px-7 py-3.5 text-xs font-semibold tracking-wide text-ivory backdrop-blur-md transition-colors hover:border-champagne hover:bg-ivory/10 sm:w-auto"
              >
                Profil Bank
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Delayed Rising Dual Opposing Square Tile Marquee */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 72 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 space-y-3 pb-8 md:space-y-6 md:pb-10"
        >
          <MarqueeTrack
            direction="left"
            speedPxPerSec={heroMarqueeSpeed}
            pauseOnHover
            gapClassName="gap-3 md:gap-6"
          >
            {HERO_ROW_ONE.map((tile, idx) => (
              <motion.div
                key={`row1-${idx}`}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.1 }}
                transition={{ type: 'spring', bounce: 0.25, duration: 0.45 }}
                className="relative shrink-0 py-2 hover:z-10"
              >
                {tile.kind === 'photo' ? (
                  <div className="relative h-40 w-40 overflow-hidden rounded-[12px] border border-gold/25 bg-cocoa md:h-[188px] md:w-[188px]">
                    <OptimizedImage
                      name={tile.name}
                      alt={tile.alt}
                      width={376}
                      height={376}
                      priority
                      sizes="200px"
                      className="h-full w-full object-cover opacity-85"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/20 to-transparent" />
                    <span className="absolute inset-x-3 bottom-3 text-xs font-medium text-ivory">
                      {tile.label}
                    </span>
                  </div>
                ) : tile.kind === 'debit' ? (
                  <div
                    className="relative flex h-40 w-40 flex-col justify-between overflow-hidden rounded-[12px] border border-gold/40 p-4 md:h-[188px] md:w-[188px]"
                    style={{
                      backgroundImage:
                        'linear-gradient(135deg, #281B14 0%, #170F0B 55%, #0D0806 100%)',
                      boxShadow: 'inset 0 1px 0 rgba(229,193,138,0.38)',
                    }}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-40"
                      style={{
                        WebkitMaskImage: "url('/images/card-songket-foil.svg')",
                        maskImage: "url('/images/card-songket-foil.svg')",
                        WebkitMaskSize: '155% 100%',
                        maskSize: '155% 100%',
                        WebkitMaskPosition: 'right center',
                        maskPosition: 'right center',
                        WebkitMaskRepeat: 'no-repeat',
                        maskRepeat: 'no-repeat',
                        background: 'linear-gradient(135deg, #F5DFAF 0%, #C2A16C 60%, #806044 100%)',
                      }}
                    />
                    <div className="relative z-10 flex items-center justify-between">
                      <ZuveraMark variant="dark" className="h-6 w-6 md:h-7 md:w-7" />
                    </div>
                    <img
                      src="/images/emv-chip-gold.svg"
                      alt=""
                      aria-hidden="true"
                      width={34}
                      height={24}
                      className="relative z-10 my-auto h-6 w-8 select-none drop-shadow-sm"
                    />
                    <div className="relative z-10">
                      <p className="font-display text-xs font-medium tracking-[0.18em] text-ivory tabular-lining">
                        •••• 2406
                      </p>
                      <p className="mt-0.5 text-[11px] text-ink-dark-muted">Songket Edition</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex h-40 w-40 flex-col justify-between rounded-[12px] border border-gold/25 bg-cocoa/90 p-4 md:h-[188px] md:w-[188px]">
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-champagne">
                      {tile.eyebrow}
                    </span>
                    <div>
                      <p className="font-display text-2xl font-semibold text-ivory tabular-lining md:text-3xl">
                        {tile.value}
                      </p>
                      <p className="mt-1 text-xs text-ink-dark-muted">{tile.sub}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </MarqueeTrack>

          <MarqueeTrack
            direction="right"
            speedPxPerSec={heroMarqueeSpeed}
            pauseOnHover
            fadeInsetPercent={6}
            gapClassName="gap-3 md:gap-6"
          >
            {HERO_ROW_TWO.map((tile, idx) => (
              <motion.div
                key={`row2-${idx}`}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.1 }}
                transition={{ type: 'spring', bounce: 0.25, duration: 0.45 }}
                className="relative shrink-0 py-2 hover:z-10"
              >
                {tile.kind === 'photo' ? (
                  <div className="relative h-40 w-40 overflow-hidden rounded-[12px] border border-gold/25 bg-cocoa md:h-[188px] md:w-[188px]">
                    <OptimizedImage
                      name={tile.name}
                      alt={tile.alt}
                      width={376}
                      height={376}
                      priority
                      sizes="200px"
                      className="h-full w-full object-cover opacity-85"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/20 to-transparent" />
                    <span className="absolute inset-x-3 bottom-3 text-xs font-medium text-ivory">
                      {tile.label}
                    </span>
                  </div>
                ) : (
                  <div className="flex h-40 w-40 flex-col justify-between rounded-[12px] border border-gold/25 bg-umber/65 p-4 md:h-[188px] md:w-[188px]">
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-champagne">
                      {tile.eyebrow}
                    </span>
                    <div>
                      <p className="font-display text-2xl font-semibold text-ivory tabular-lining md:text-3xl">
                        {tile.value}
                      </p>
                      <p className="mt-1 text-xs text-ink-dark-muted">{tile.sub}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </MarqueeTrack>
        </motion.div>
      </section>

      {/* SECTION 2: Flattened Unified On-InView Showcase (Kr -> qr) */}
      <section className="bg-ivory py-24 md:py-36">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <KineticRevealText
              as="h2"
              surface="light"
              segments={[
                { text: 'Rencanakan simpanan secara ' },
                { text: 'terukur', accent: true },
              ]}
              className="font-display text-3xl font-semibold leading-tight text-espresso sm:text-4xl md:text-5xl"
            />
          </div>

          <div className="mt-12 md:mt-16">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ type: 'tween', duration: 1.5, ease: [0, -0.01, 0, 0.99] }}
              className="mx-auto max-w-5xl origin-center rounded-[16px] border border-gold/25 bg-espresso p-6 text-ivory shadow-2xl md:p-10"
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="flex flex-col items-center justify-center border-b border-dark-border pb-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-10">
                  <ZuveraDebitCard activeProduct={plannerProduct} />
                </div>

                <div className="lg:col-span-7">
                  <SavingsProjectionCalculator
                    embedded
                    selectedId={plannerProduct}
                    onSelectProduct={setPlannerProduct}
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Sticky 3-Column Proof + 170x1px Gold Edge Highlighters */}
      <section
        className="relative mx-auto w-full overflow-x-clip rounded-none text-ivory md:w-[97%] md:rounded-[24px]"
        style={{
          background: 'linear-gradient(180deg, #1E1410 31%, #5E432F 133%)',
        }}
      >
        <div className="mx-auto max-w-6xl px-4 py-24 md:px-6 md:py-40 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column Cards */}
            <div className="space-y-6 lg:col-span-4 lg:space-y-12">
              {leftProofCards.map((card) => {
                const Icon = card.icon
                return (
                  <motion.article
                    key={card.id}
                    initial={
                      prefersReducedMotion || isDesktop ? false : { opacity: 0, y: 150 }
                    }
                    whileInView={
                      prefersReducedMotion || isDesktop ? undefined : { opacity: 1, y: 0 }
                    }
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ type: 'tween', duration: 1, ease: [0, -0.01, 0, 0.97] }}
                    className="relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[16px] border border-ivory/10 bg-gradient-to-b from-cocoa-light/85 to-espresso/95 p-8 shadow-[inset_0_1px_0_rgba(229,193,138,0.18)] md:min-h-[290px] md:p-10"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-0 h-px w-[170px] -translate-x-1/2 bg-gradient-to-r from-transparent via-gold to-transparent"
                    />
                    <span className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-gold/35 bg-umber/70 text-champagne">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <div className="mt-6">
                      <h3 className="font-display text-xl font-semibold text-ivory">{card.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-dark-muted">
                        {card.description}
                      </p>
                    </div>
                  </motion.article>
                )
              })}
            </div>

            {/* Sticky Center Column (Yr startDelay={1}) */}
            <div className="order-first mb-6 text-center lg:sticky lg:top-[250px] lg:order-none lg:col-span-4 lg:mb-0 lg:self-start">
              <KineticRevealText
                as="h2"
                surface="dark"
                startDelay={1}
                segments={[
                  { text: 'Mengapa ' },
                  { text: 'ZUVÉRA BANK', accent: true },
                ]}
                className="font-display text-3xl font-semibold leading-tight text-ivory sm:text-4xl"
              />
              <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-ink-dark-muted">
                Bunga kompetitif, biaya admin Rp0, dan hitungan pajak bersih yang ditampilkan jelas
                sebelum Anda membuka rekening.
              </p>
              <div className="mt-7 flex justify-center">
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                >
                  <Link
                    to="/produk"
                    className="btn-gold-glow inline-flex items-center gap-2 rounded-[8px] px-6 py-3 text-xs font-semibold tracking-wide text-espresso"
                  >
                    <span>Bandingkan Seluruh Produk</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              </div>
            </div>

            {/* Right Column Cards */}
            <div className="space-y-6 lg:col-span-4 lg:mt-16 lg:space-y-12">
              {rightProofCards.map((card) => {
                const Icon = card.icon
                return (
                  <motion.article
                    key={card.id}
                    initial={
                      prefersReducedMotion || isDesktop ? false : { opacity: 0, y: 150 }
                    }
                    whileInView={
                      prefersReducedMotion || isDesktop ? undefined : { opacity: 1, y: 0 }
                    }
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ type: 'tween', duration: 1, ease: [0, -0.01, 0, 0.97] }}
                    className="relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[16px] border border-ivory/10 bg-gradient-to-b from-cocoa-light/85 to-espresso/95 p-8 shadow-[inset_0_1px_0_rgba(229,193,138,0.18)] md:min-h-[290px] md:p-10"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-0 h-px w-[170px] -translate-x-1/2 bg-gradient-to-r from-transparent via-gold to-transparent"
                    />
                    <span className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-gold/35 bg-umber/70 text-champagne">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <div className="mt-6">
                      <h3 className="font-display text-xl font-semibold text-ivory">{card.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-dark-muted">
                        {card.description}
                      </p>
                    </div>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Interactive Static Segment Selector (Editorial Panel, Zero Marquee) */}
      <section className="bg-ivory py-24 md:py-36">
        <div className="mx-auto max-w-5xl px-4 md:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <KineticRevealText
              as="h2"
              surface="light"
              segments={[
                { text: 'Dirancang untuk mahasiswa, profesional muda, hingga ' },
                { text: 'pemilik usaha kecil', accent: true },
              ]}
              className="font-display text-3xl font-semibold leading-tight text-espresso sm:text-4xl md:text-5xl"
            />
          </div>

          {/* 5 Architectural Hairline Segment Tabs */}
          <div
            role="tablist"
            aria-label="Pilih segmen nasabah"
            className="mt-10 flex flex-wrap items-center justify-center gap-2 border-y border-taupe py-3.5 md:gap-4"
          >
            {SEGMENT_RECOMMENDATIONS.map((segment) => {
              const isSelected = segment.id === activeSegment.id
              return (
                <button
                  key={segment.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSegmentId(segment.id)}
                  className={`cursor-pointer rounded-[8px] px-4 py-2 text-xs font-semibold tracking-wide transition-colors ${
                    isSelected
                      ? 'bg-espresso text-ivory'
                      : 'text-ink-muted hover:bg-sand/50 hover:text-espresso'
                  }`}
                >
                  {segment.label}
                </button>
              )
            })}
          </div>

          {/* Calm Swapping Editorial Recommendation Panel */}
          <div className="mt-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSegment.id}
                role="tabpanel"
                aria-label={activeSegment.label}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-10"
              >
                <div className="border-b border-taupe pb-8 md:col-span-6 md:border-b-0 md:border-r md:pb-0 md:pr-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-bronze">
                    Profil Segmen Nasabah
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-espresso sm:text-3xl">
                    {activeSegment.label}
                  </h3>
                  <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-ink-muted">
                    {activeSegment.description}
                  </p>
                </div>

                <div className="md:col-span-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-bronze">
                    Rekomendasi Produk ZUVÉRA
                  </p>
                  <p className="mt-2 font-display text-2xl font-semibold text-espresso">
                    {activeSegment.recommendedProduct}
                  </p>

                  <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-taupe py-4 sm:grid-cols-3">
                    {activeSegment.metrics.map((metric) => (
                      <div key={metric.label}>
                        <dt className="text-xs text-ink-muted">{metric.label}</dt>
                        <dd className="mt-1 font-display text-base font-semibold text-espresso tabular-lining">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      to={activeSegment.productPath}
                      className="inline-flex items-center gap-2 rounded-[8px] border border-espresso/25 px-5 py-3 text-xs font-semibold text-espresso transition-colors hover:border-espresso hover:bg-sand/45"
                    >
                      <span>Lihat Detail Produk</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openModal(activeSegment.modalProduct)}
                      className="cursor-pointer rounded-[8px] bg-umber px-6 py-3 text-xs font-semibold tracking-wide text-ivory transition-colors hover:bg-espresso"
                    >
                      Buka Rekening Sekarang
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* SECTION 5: Cinematic 4 Clickable Sticky Product Posters */}
      <section
        className="relative mx-auto w-full overflow-x-clip rounded-b-[24px] pt-20 text-ivory md:w-[97%] md:rounded-[24px] md:pt-28"
        style={{
          background: 'linear-gradient(180deg, #1E1410 58.6%, #6B4D36 100%)',
        }}
      >
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <KineticRevealText
              as="h2"
              surface="dark"
              segments={[
                { text: 'Semua kebutuhan simpanan dalam ' },
                { text: 'satu ekosistem', accent: true },
              ]}
              className="font-display text-3xl font-semibold leading-tight text-ivory sm:text-4xl md:text-5xl"
            />
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-dark-muted">
              Klik setiap kartu untuk melihat tabel bunga berjenjang, syarat pembukaan, dan
              ketentuan rekening.
            </p>
          </div>

          <div className="mx-auto mt-14 flex max-w-5xl flex-col gap-10 pb-10 md:pb-16">
            {POSTER_DECK.map((poster, i) => (
              <StickyStackCard key={poster.id} index={i} total={POSTER_DECK.length}>
                <button
                  type="button"
                  onClick={() => setActiveSheetId(poster.id)}
                  aria-label={`Buka detail ${poster.title}`}
                  className="poster-card group relative flex h-[340px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[16px] border border-ivory/20 bg-espresso p-6 text-left text-ivory shadow-[0_20px_40px_-18px_rgba(0,0,0,0.7)] transition-colors hover:border-champagne/60 md:h-[548px] md:p-9"
                >
                  {/* Warm Corner Radial Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{ background: poster.glowStyle }}
                  />

                  {/* Filter-free Sheen */}
                  <div aria-hidden="true" className="poster-sheen absolute inset-0" />

                  {/* Focal Visual Artwork */}
                  <PosterArtwork id={poster.id} />

                  {/* Top-Left Title Block */}
                  <div className="relative z-10 max-w-lg">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-champagne">
                      {poster.indexLabel}
                    </span>
                    <h3 className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.06] text-ivory">
                      {poster.title}
                    </h3>
                    <p className="mt-2.5 max-w-md text-xs leading-relaxed text-ink-dark-muted sm:text-sm">
                      {poster.subtitle}
                    </p>
                  </div>

                  {/* Bottom Hairline Tabular Spec Bar + Inline Detail Cue */}
                  <div className="relative z-10 flex flex-col gap-3 border-t border-ivory/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-ivory/90 tabular-lining">
                      {poster.specs.map((spec, specIdx) => (
                        <span key={spec} className="inline-flex items-center gap-3">
                          {specIdx > 0 && (
                            <span aria-hidden="true" className="text-gold/55">
                              ·
                            </span>
                          )}
                          <span>{spec}</span>
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-champagne">
                      <span>Lihat Detail</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        strokeWidth={2}
                      />
                    </span>
                  </div>
                </button>
              </StickyStackCard>
            ))}
            <div aria-hidden="true" className="h-10 shrink-0 md:h-44" />
          </div>
        </div>
      </section>

      <ProductDetailSheet activeId={activeSheetId} onClose={closeSheet} />
    </div>
  )
}
