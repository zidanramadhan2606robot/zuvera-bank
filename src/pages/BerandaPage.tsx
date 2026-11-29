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
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ZuveraDebitCard } from '../components/brand/ZuveraDebitCard'
import { SavingsProjectionCalculator } from '../components/calculators/SavingsProjectionCalculator'
import { KineticRevealText } from '../components/motion/KineticRevealText'
import { MarqueeTrack } from '../components/motion/MarqueeTrack'
import { PaperEdgeShader } from '../components/motion/PaperEdgeShader'
import { StickyStackCard } from '../components/motion/StickyStackCard'
import { ProductDetailSheet, type ExpandableDeckId } from '../components/products/ProductDetailSheet'
import { OptimizedImage } from '../components/ui/OptimizedImage'
import { useSimulation } from '../context/SimulationContext'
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
    id: 'digital-first',
    title: 'Digital-First 24/7',
    description:
      'Akses perbandingan produk, kalkulator proyeksi bunga, hingga simulasi pembukaan rekening kapan saja dalam satu ekosistem digital terpadu.',
    icon: ShieldCheck,
  },
]

const HERO_ROW_ONE = [
  {
    kind: 'photo' as const,
    name: 'hero-exterior' as const,
    alt: 'Fasad kantor modern ZUVÉRA BANK',
    label: 'Warisan Kepercayaan',
  },
  {
    kind: 'badge' as const,
    eyebrow: 'ZUVÉRA Savings',
    value: '1,50%',
    sub: 'Bunga tahunan',
  },
  {
    kind: 'debit' as const,
  },
  {
    kind: 'photo' as const,
    name: 'hero-teller' as const,
    alt: 'Pendampingan nasabah ZUVÉRA BANK',
    label: 'Layanan Terbuka',
  },
  {
    kind: 'badge' as const,
    eyebrow: 'Time Deposit',
    value: '3,50%',
    sub: 'Imbal hasil hingga',
  },
  {
    kind: 'photo' as const,
    name: 'atrium-ceiling' as const,
    alt: 'Atrium arsitektur modern ZUVÉRA BANK',
    label: 'Transparansi Penuh',
  },
]

const HERO_ROW_TWO = [
  { kind: 'badge' as const, eyebrow: 'Mahasiswa', value: 'Rp0 Admin', sub: 'Bebas biaya bulanan' },
  { kind: 'photo' as const, name: 'atrium-ceiling' as const, alt: 'Atrium ZUVÉRA BANK', label: 'Arsitektur Klasik' },
  { kind: 'badge' as const, eyebrow: 'Akses Web', value: '24/7', sub: 'Digital-First Banking' },
  { kind: 'photo' as const, name: 'hero-exterior' as const, alt: 'Kantor ZUVÉRA BANK', label: 'Kejelasan Biaya' },
  { kind: 'badge' as const, eyebrow: 'Business Giro', value: '0,25%–1%', sub: 'Jasa giro usaha' },
  { kind: 'badge' as const, eyebrow: 'Tenor Fleksibel', value: '1–12 Bln', sub: 'ARO / Non-ARO' },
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
      'Rekening tabungan perorangan dengan setoran awal terjangkau Rp100.000 dan bebas biaya administrasi bulanan.',
    recommendedProduct: PRODUCTS.savings.name,
    modalProduct: 'savings',
    productPath: PRODUCTS.savings.path,
    metrics: [
      { label: 'Setoran awal', value: PRODUCTS.savings.minDepositLabel },
      { label: 'Biaya admin', value: 'Gratis (Mahasiswa)' },
      { label: 'Suku bunga', value: PRODUCTS.savings.interestLabel },
    ],
  },
  {
    id: 'profesional',
    label: 'Profesional Muda',
    description:
      SERVICE_SEGMENTS.find((s) => s.id === 'profesional')?.description ??
      'Pengelolaan gaji bulanan, dana darurat harian, serta penempatan likuiditas yang rapi melalui satu alur digital.',
    recommendedProduct: 'ZUVÉRA Savings + Time Deposit',
    modalProduct: 'savings',
    productPath: '/produk',
    metrics: [
      { label: 'Bunga tabungan', value: PRODUCTS.savings.interestLabel },
      { label: 'Bunga deposito', value: PRODUCTS.deposito.interestLabel },
      { label: 'Tenor deposito', value: '1, 3, 6, 12 bln' },
    ],
  },
  {
    id: 'karyawan',
    label: 'Karyawan',
    description:
      SERVICE_SEGMENTS.find((s) => s.id === 'karyawan')?.description ??
      'Kombinasi tabungan rutin berbiaya ringan dan deposito berjangka dengan tenor tetap 1 hingga 12 bulan.',
    recommendedProduct: 'ZUVÉRA Savings + Time Deposit',
    modalProduct: 'deposito',
    productPath: PRODUCTS.deposito.path,
    metrics: [
      { label: 'Min. deposito', value: PRODUCTS.deposito.minDepositLabel },
      { label: 'Admin deposito', value: PRODUCTS.deposito.adminFeeLabel },
      { label: 'Jatuh tempo', value: PRODUCTS.deposito.maturityOption ?? 'ARO / Non-ARO' },
    ],
  },
  {
    id: 'lulusan',
    label: 'Lulusan Baru',
    description:
      SERVICE_SEGMENTS.find((s) => s.id === 'lulusan')?.description ??
      'Langkah awal membangun disiplin menabung saat memasuki fase awal karier dengan informasi biaya yang mudah dipahami.',
    recommendedProduct: PRODUCTS.savings.name,
    modalProduct: 'savings',
    productPath: PRODUCTS.savings.path,
    metrics: [
      { label: 'Setoran awal', value: PRODUCTS.savings.minDepositLabel },
      { label: 'Saldo minimum', value: PRODUCTS.savings.minBalanceLabel },
      { label: 'Biaya admin', value: PRODUCTS.savings.adminFeeLabel },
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
      { label: 'Biaya admin', value: PRODUCTS.giro.adminFeeLabel },
    ],
  },
]

interface PosterDeckSpec {
  id: ExpandableDeckId
  indexLabel: string
  title: string
  subtitle: string
  pills: string[]
  glowStyle: string
}

const POSTER_DECK: PosterDeckSpec[] = [
  {
    id: 'savings',
    indexLabel: '01 · Tabungan Perorangan',
    title: 'ZUVÉRA Savings',
    subtitle: 'Tabungan harian fleksibel dengan bunga dihitung harian dan gratis biaya admin mahasiswa.',
    pills: ['Setoran Rp100rb', 'Bunga 1,50%/thn', 'Gratis Admin Mahasiswa', 'Digital'],
    glowStyle:
      'radial-gradient(circle at 88% 18%, rgba(229,193,138,0.42) 0%, rgba(194,161,108,0.18) 38%, rgba(30,20,16,0) 72%)',
  },
  {
    id: 'giro',
    indexLabel: '02 · Giro Usaha',
    title: 'ZUVÉRA Business Giro',
    subtitle: 'Rekening giro terstruktur untuk kelancaran arus kas operasional bisnis dan transaksi rutin.',
    pills: ['Setoran Rp1 Juta', 'Jasa Giro 0,25%–1%', 'Cek & Bilyet Giro', 'Arus Kas Usaha'],
    glowStyle:
      'radial-gradient(circle at 86% 20%, rgba(194,161,108,0.4) 0%, rgba(128,96,68,0.22) 42%, rgba(30,20,16,0) 74%)',
  },
  {
    id: 'deposito',
    indexLabel: '03 · Deposito Berjangka',
    title: 'ZUVÉRA Time Deposit',
    subtitle: 'Simpanan berjangka dengan imbal hasil kompetitif hingga 3,50% per tahun dan biaya admin Rp0.',
    pills: ['Min. Rp5 Juta', 'Hingga 3,50%/thn', 'Admin Rp0', 'ARO / Non-ARO'],
    glowStyle:
      'radial-gradient(circle at 85% 22%, rgba(229,193,138,0.34) 0%, rgba(143,115,89,0.22) 40%, rgba(30,20,16,0) 74%)',
  },
  {
    id: 'variants',
    indexLabel: '04 · Peta Pengembangan',
    title: 'Varian Tabungan',
    subtitle: 'Empat varian tabungan ZUVÉRA yang dirancang untuk setiap tujuan dan tahap kehidupan finansial.',
    pills: ['Tabungan Reguler', 'Tabungan Impian', 'Tabungan Prestise', 'Tabungan Tunas'],
    glowStyle:
      'radial-gradient(circle at 86% 18%, rgba(233,221,201,0.34) 0%, rgba(194,161,108,0.2) 38%, rgba(30,20,16,0) 74%)',
  },
]

function PosterArtwork({ id }: { id: ExpandableDeckId }) {
  if (id === 'savings') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-end justify-end md:items-center md:justify-center"
      >
        <div className="translate-x-[22%] translate-y-[16%] rotate-[-6deg] scale-[0.72] opacity-70 transition-transform duration-500 ease-out group-hover:rotate-[-2deg] md:translate-x-0 md:translate-y-0 md:scale-105 md:opacity-100 md:group-hover:scale-110">
          <ZuveraDebitCard />
        </div>
      </div>
    )
  }

  if (id === 'giro') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <OptimizedImage
          name="hero-teller"
          alt="Layanan ZUVÉRA Business Giro"
          width={1376}
          height={768}
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-center opacity-20 mix-blend-luminosity transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/60 to-transparent" />
        <svg
          viewBox="0 0 420 420"
          className="absolute -right-14 -bottom-14 h-[230px] w-[230px] opacity-60 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:opacity-100 text-champagne/20 transition-transform duration-700 group-hover:rotate-6 md:right-12 md:h-[400px] md:w-[400px]"
          fill="none"
        >
          <rect x="60" y="60" width="300" height="300" rx="28" stroke="currentColor" strokeWidth="1.5" />
          <rect x="100" y="100" width="220" height="220" rx="20" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="210" cy="210" r="76" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="210" cy="210" r="24" stroke="currentColor" strokeWidth="1.5" />
          <path d="M210 134V186M210 234V286M134 210H186M234 210H286" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
    )
  }

  if (id === 'deposito') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <OptimizedImage
          name="atrium-ceiling"
          alt="Atrium ZUVÉRA Time Deposit"
          width={1200}
          height={896}
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-center opacity-20 mix-blend-luminosity transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/60 to-transparent" />
        <svg
          viewBox="0 0 420 420"
          className="absolute -right-14 -bottom-14 h-[230px] w-[230px] opacity-60 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:opacity-100 text-gold/25 transition-transform duration-700 group-hover:-rotate-6 md:right-12 md:h-[400px] md:w-[400px]"
          fill="none"
        >
          <circle cx="210" cy="210" r="150" stroke="currentColor" strokeWidth="1.2" strokeDasharray="6 8" />
          <circle cx="210" cy="210" r="110" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="210,70 330,280 90,280" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="210,350 330,140 90,140" stroke="currentColor" strokeWidth="1" />
          <path d="M210 210L265 155" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    )
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        viewBox="0 0 420 420"
        className="absolute -right-14 -bottom-14 h-[230px] w-[230px] opacity-60 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:opacity-100 text-champagne/25 transition-transform duration-700 group-hover:scale-105 md:right-12 md:h-[420px] md:w-[420px]"
        fill="none"
      >
        <polygon points="210,48 352,130 210,212 68,130" stroke="currentColor" strokeWidth="1.6" fill="rgba(229,193,138,0.05)" />
        <polygon points="68,130 210,212 210,372 68,290" stroke="currentColor" strokeWidth="1.6" fill="rgba(194,161,108,0.04)" />
        <polygon points="352,130 210,212 210,372 352,290" stroke="currentColor" strokeWidth="1.6" fill="rgba(233,221,201,0.06)" />
        <polygon points="210,104 294,152 210,200 126,152" stroke="currentColor" strokeWidth="1.1" />
        <path d="M210 48V212M210 212V372" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 6" />
      </svg>
    </div>
  )
}

export function BerandaPage() {
  const { openModal } = useSimulation()
  const [activeSheetId, setActiveSheetId] = useState<ExpandableDeckId | null>(null)
  const [activeSegmentId, setActiveSegmentId] = useState<string>(SEGMENT_RECOMMENDATIONS[0].id)
  const [hoveredCard, setHoveredCard] = useState<ExpandableDeckId | null>(null)
  const [isPressed, setIsPressed] = useState(false)
  // Cursor position lives in a ref and is written straight to the DOM: zero React re-renders per pointermove.
  const cursorRef = useRef<HTMLDivElement>(null)
  const moveCursor = useCallback((x: number, y: number) => {
    const el = cursorRef.current
    if (el) el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
  }, [])
  const closeSheet = useCallback(() => setActiveSheetId(null), [])

  const prefersReducedMotion = useReducedMotion()
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(min-width: 768px)').matches
      : true,
  )
  const [isFinePointer, setIsFinePointer] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(pointer: fine)').matches
      : false,
  )

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const mqDesktop = window.matchMedia('(min-width: 768px)')
    const mqPointer = window.matchMedia('(pointer: fine)')
    const update = () => {
      setIsDesktop(mqDesktop.matches)
      setIsFinePointer(mqPointer.matches)
    }
    update()
    mqDesktop.addEventListener('change', update)
    mqPointer.addEventListener('change', update)
    return () => {
      mqDesktop.removeEventListener('change', update)
      mqPointer.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    if (!hoveredCard || !isFinePointer) return
    let frame = 0
    let lastX = 0
    let lastY = 0
    const onPointerMove = (e: PointerEvent) => {
      lastX = e.clientX
      lastY = e.clientY
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        moveCursor(lastX, lastY)
      })
    }
    const onPointerUp = () => setIsPressed(false)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
    }
  }, [hoveredCard, isFinePointer, moveCursor])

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
        <div className="relative z-10 mx-auto max-w-4xl px-6 pb-10 pt-36 text-center md:pt-44">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.001, y: -150 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'tween', duration: 1, ease: [0, -0.02, 0, 0.98] }}
            className="relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-gold/30 bg-cocoa/85 px-4 py-1.5 shadow-sm"
          >
            <PaperEdgeShader variant="checks" className="absolute inset-0" />
            <span className="ornament-diamond relative z-10" />
            <span className="relative z-10 text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
              BANK KONVENSIONAL DIGITAL
            </span>
          </motion.div>

          <KineticRevealText
            as="h1"
            surface="dark"
            immediate
            segments={[
              { text: 'A Legacy of Trust. A Future of ' },
              { text: 'Possibilities.', accent: true },
            ]}
            className="mt-6 font-display text-[clamp(2.4rem,5.6vw,4.5rem)] font-semibold leading-[1.06] tracking-tight text-ivory"
          />

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-ink-dark-muted md:text-base">
            Layanan simpanan digital yang transparan, tertata, dan mudah diakses untuk setiap
            kebutuhan tabungan, giro usaha, maupun deposito berjangka Anda.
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
                  <div className="flex h-40 w-40 flex-col justify-between rounded-[12px] border border-gold/40 bg-gradient-to-br from-umber via-cocoa to-espresso p-4 md:h-[188px] md:w-[188px]">
                    <div className="flex items-center justify-between">
                      <span className="flex h-6 w-6 items-center justify-center border border-gold/70 font-display text-xs font-semibold text-gold">
                        Z
                      </span>
                      <span className="text-xs font-medium text-champagne">Gold Debit</span>
                    </div>
                    <div>
                      <p className="font-display text-sm tracking-[0.14em] text-ivory tabular-lining">
                        4532 · 8910
                      </p>
                      <p className="mt-1 text-xs text-ink-dark-muted">ZUVÉRA Digital</p>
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
              className="mx-auto max-w-5xl origin-center rounded-[24px] border border-gold/25 bg-espresso p-6 text-ivory shadow-2xl md:p-10"
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="flex flex-col items-center justify-center border-b border-dark-border pb-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-10">
                  <ZuveraDebitCard />
                  <p className="mt-5 max-w-xs text-center text-xs leading-relaxed text-ink-dark-muted">
                    Bandingkan proyeksi bunga tahunan antara Tabungan, Giro Usaha, dan Deposito
                    secara langsung sebelum membuka rekening.
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <SavingsProjectionCalculator embedded />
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
                    className="relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[24px] border border-ivory/10 bg-gradient-to-b from-cocoa-light/85 to-espresso/95 p-8 shadow-[inset_0_1px_0_rgba(229,193,138,0.18)] md:min-h-[290px] md:p-10"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-0 h-px w-[170px] -translate-x-1/2 bg-gradient-to-r from-transparent via-gold to-transparent"
                    />
                    <span className="flex h-11 w-11 items-center justify-center rounded-[14px] border border-gold/35 bg-umber/70 text-champagne">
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
                Perbankan konvensional yang dirancang ulang agar suku bunga, biaya administrasi,
                dan ketentuan produk mudah dipahami sejak hari pertama.
              </p>
              <div className="mt-7 flex justify-center">
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                >
                  <Link
                    to="/produk"
                    className="btn-gold-glow inline-flex items-center gap-2 rounded-[14px] px-6 py-3 text-xs font-semibold tracking-wide text-espresso"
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
                    className="relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[24px] border border-ivory/10 bg-gradient-to-b from-cocoa-light/85 to-espresso/95 p-8 shadow-[inset_0_1px_0_rgba(229,193,138,0.18)] md:min-h-[290px] md:p-10"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-0 h-px w-[170px] -translate-x-1/2 bg-gradient-to-r from-transparent via-gold to-transparent"
                    />
                    <span className="flex h-11 w-11 items-center justify-center rounded-[14px] border border-gold/35 bg-umber/70 text-champagne">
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
                  className={`cursor-pointer rounded-[12px] px-4 py-2 text-xs font-semibold tracking-wide transition-colors ${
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
                      className="inline-flex items-center gap-2 rounded-[14px] border border-espresso/25 px-5 py-3 text-xs font-semibold text-espresso transition-colors hover:border-espresso hover:bg-sand/45"
                    >
                      <span>Lihat Detail Produk</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openModal(activeSegment.modalProduct)}
                      className="cursor-pointer rounded-[14px] bg-umber px-6 py-3 text-xs font-semibold tracking-wide text-ivory transition-colors hover:bg-espresso"
                    >
                      Mulai Simulasi Rekening
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* SECTION 5: Cinematic 4 Clickable Sticky Product Posters + Verbatim Custom Cursor */}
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
              Pilih poster produk di bawah ini untuk membuka rincian manfaat, karakteristik,
              ketentuan suku bunga, dan simulasi pembukaan rekening.
            </p>
          </div>

          <div className="cursor-none-zone mx-auto mt-14 flex max-w-5xl flex-col gap-10 pb-10 md:pb-16">
            {POSTER_DECK.map((poster, i) => (
              <StickyStackCard key={poster.id} index={i} total={POSTER_DECK.length}>
                <button
                  type="button"
                  onClick={() => {
                    setHoveredCard(null)
                    setIsPressed(false)
                    setActiveSheetId(poster.id)
                  }}
                  onMouseEnter={(e) => {
                    moveCursor(e.clientX, e.clientY)
                    setHoveredCard(poster.id)
                  }}
                  onMouseLeave={() => {
                    setHoveredCard((prev) => (prev === poster.id ? null : prev))
                    setIsPressed(false)
                  }}
                  onMouseDown={() => setIsPressed(true)}
                  onMouseUp={() => setIsPressed(false)}
                  aria-label={`Buka detail ${poster.title}`}
                  className="poster-card group relative flex h-[340px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] border border-ivory/20 bg-espresso p-6 text-left text-ivory shadow-[0_20px_40px_-18px_rgba(0,0,0,0.7)] transition-colors hover:border-champagne/60 md:h-[548px] md:p-9"
                >
                  {/* Warm Corner Radial Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{ background: poster.glowStyle }}
                  />

                  {/* Filter-free Sheen (replaces SVG feTurbulence grain) */}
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

                  {/* Bottom-Right Pills (solid fill, no backdrop-filter) */}
                  <div className="relative z-10 flex flex-wrap items-end justify-end gap-2">
                    {poster.pills.map((pill) => (
                      <span
                        key={pill}
                        className="rounded-full border border-gold/45 bg-espresso/90 px-3.5 py-1.5 text-xs font-medium text-champagne"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </button>
              </StickyStackCard>
            ))}
            <div aria-hidden="true" className="h-10 shrink-0 md:h-44" />
          </div>
        </div>
      </section>

      {/* Verbatim Custom Cursor Pill (Gn/yy) — outside transformed ancestors */}
      {isFinePointer && !prefersReducedMotion && (
        <div
          ref={cursorRef}
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-50"
          style={{ transform: 'translate3d(-200px, -200px, 0)' }}
        >
          <motion.div
            animate={{
              opacity: hoveredCard ? 1 : 0,
              scale: isPressed ? 0.92 : 1,
            }}
            transition={{
              opacity: { type: 'tween', duration: 0.2 },
              scale: { type: 'spring', bounce: 0.2, duration: 0.4 },
            }}
            className="flex h-6 items-center whitespace-nowrap rounded-full border border-gold/40 bg-espresso px-[18px] text-[10.5px] font-medium text-ivory shadow-xl"
          >
            Lihat Detail Produk
          </motion.div>
        </div>
      )}

      <ProductDetailSheet activeId={activeSheetId} onClose={closeSheet} />
    </div>
  )
}
