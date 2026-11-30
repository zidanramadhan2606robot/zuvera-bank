import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Eye,
  GraduationCap,
  Heart,
  Laptop,
  PiggyBank,
  UserRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { ZuveraLogo } from '../components/brand/ZuveraLogo'
import { KineticRevealText } from '../components/motion/KineticRevealText'
import { WarmAtmosphereBg } from '../components/motion/WarmAtmosphereBg'
import { FramedHeroCard } from '../components/ui/FramedHeroCard'
import { OptimizedImage } from '../components/ui/OptimizedImage'
import {
  BANK_ADVANTAGES,
  BANK_IDENTITY,
  DIGITAL_PILLARS,
  SERVICE_SEGMENTS,
} from '../data/products'

const SEGMENT_ICONS = [UserRound, Briefcase, BookOpen, GraduationCap]
const COMPETITIVE_ICONS = [Building2, PiggyBank, Eye, Laptop, Heart]

export function ProfilPage() {
  return (
    <div className="flex flex-col gap-2.5">
      {/* 1. Rounded Dark Hero */}
      <FramedHeroCard
        backgroundImage="/images/hero-exterior.jpg"
        eyebrow="PROFIL INSTITUSI"
        title="ZUVÉRA BANK"
        subtitle="A Legacy of Trust. A Future of Possibilities."
        description="Bank konvensional digital yang menghadirkan layanan simpanan transparan, terstruktur, dan mudah diakses melalui satu arsitektur web yang tenang serta berorientasi pada kejelasan informasi nasabah."
        rightNote="Bank Konvensional Digital · Layanan Web 24/7"
        actions={
          <Link
            to="/produk"
            className="btn-gold-glow inline-flex items-center justify-center rounded-[14px] px-6 py-3 text-xs font-semibold tracking-wide"
          >
            Jelajahi Produk Simpanan
          </Link>
        }
      />

      {/* 2. Light Identitas Bank Bento + Table */}
      <section className="bg-ivory py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Dark Institutional Bento Card */}
            <div className="relative overflow-clip rounded-[24px] border border-dark-border bg-espresso p-7 text-ivory shadow-xl sm:p-8 lg:col-span-5">
              <WarmAtmosphereBg variant="pill" />
              <div className="relative z-10">
                <ZuveraLogo variant="dark" />
                <h3 className="mt-7 font-display text-2xl font-semibold leading-snug text-ivory">
                  Kepercayaan institusional yang disajikan melalui keterbukaan penuh di setiap kanal
                  digital.
                </h3>
                <p className="mt-4 text-xs leading-relaxed text-ink-dark-muted">
                  Disusun sebagai entitas perbankan konseptual berbasis web dengan tiga rekening
                  simpanan utama: tabungan harian, giro usaha, dan deposito berjangka.
                </p>
                <dl className="mt-8 space-y-3 border-t border-dark-border pt-6 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink-dark-muted">Kategori Institusi</dt>
                    <dd className="text-right font-semibold text-ivory">
                      Bank Konvensional Digital
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink-dark-muted">Kantor Simulasi</dt>
                    <dd className="text-right font-semibold text-ivory">Jakabaring, Palembang</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink-dark-muted">Kanal Layanan</dt>
                    <dd className="text-right font-semibold text-ivory">Web Terpadu 24/7</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right Identity Table */}
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bronze">
                DATA INSTITUSI
              </p>
              <KineticRevealText
                as="h2"
                surface="light"
                segments={[
                  { text: 'Identitas ' },
                  { text: 'Bank', accent: true },
                ]}
                className="mt-2 font-display text-3xl font-semibold text-espresso md:text-4xl"
              />
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Fondasi layanan ZUVÉRA BANK memadukan kedisiplinan perbankan konvensional dengan
                kesederhanaan kanal digital modern sehingga seluruh parameter rekening mudah
                dievaluasi secara mandiri.
              </p>

              <dl className="mt-7 divide-y divide-taupe rounded-[24px] border border-taupe bg-cream/85 px-6 py-2">
                {BANK_IDENTITY.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="text-xs font-medium text-ink-muted sm:col-span-5">{row.label}</dt>
                    <dd className="font-display text-base font-semibold text-espresso sm:col-span-7">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Dark 3-Column Sticky Fokus Layanan & Keunggulan Kompetitif */}
      <section className="section-shell-dark bg-gradient-to-b from-espresso to-umber py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-6">
            {/* Sticky Center Column (top on mobile/tablet, centered on lg+) */}
            <div className="order-1 text-center lg:sticky lg:top-28 lg:order-2 lg:col-span-4 lg:px-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne">
                FOKUS &amp; KEUNGGULAN
              </p>
              <KineticRevealText
                as="h2"
                surface="dark"
                segments={[
                  { text: 'Fokus Layanan & ' },
                  { text: 'Keunggulan', accent: true },
                ]}
                className="mt-2 font-display text-3xl font-semibold leading-tight text-ivory md:text-4xl"
              />
              <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-ink-dark-muted">
                ZUVÉRA BANK melayani nasabah perorangan yang membangun kebiasaan simpanan sehat
                serta pemilik usaha kecil yang memerlukan rekening transaksi bisnis terpisah.
              </p>
              <div className="mt-7 flex justify-center">
                <Link
                  to="/produk"
                  className="btn-gold-glow inline-flex items-center justify-center rounded-[14px] px-6 py-3 text-xs font-semibold tracking-wide"
                >
                  Jelajahi Produk Simpanan
                </Link>
              </div>
            </div>

            {/* Left Column: Fokus Layanan (Service Segments + Business Giro) */}
            <div className="order-2 space-y-4 lg:order-1 lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne">
                Fokus Layanan
              </p>
              {SERVICE_SEGMENTS.map((seg, idx) => {
                const Icon = SEGMENT_ICONS[idx % SEGMENT_ICONS.length]
                return (
                  <article
                    key={seg.id}
                    className="rounded-[24px] border border-dark-border bg-cocoa-light/85 p-6"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] border border-gold/35 bg-espresso text-champagne">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="font-display text-xl font-semibold text-ivory">{seg.title}</h3>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-ink-dark-muted">
                      {seg.description}
                    </p>
                  </article>
                )
              })}

              <article className="rounded-[24px] border border-gold/45 bg-umber/90 p-6 text-ivory">
                <p className="text-[11px] font-medium text-champagne">
                  Segmen Usaha · ZUVÉRA Business Giro
                </p>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-ivory">
                  Pemilik Usaha Kecil
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-dark-muted">
                  Rekening giro khusus untuk memisahkan arus kas operasional bisnis dari rekening
                  pribadi dengan batas saldo minimum yang terstruktur.
                </p>
                <Link
                  to="/produk/giro"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-[14px] border border-gold/45 bg-espresso/75 px-4 py-2 text-xs font-semibold text-champagne transition-colors hover:border-champagne hover:text-ivory"
                >
                  <span>Lihat Business Giro</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </Link>
              </article>
            </div>

            {/* Right Column: Keunggulan Kompetitif */}
            <div className="order-3 space-y-4 lg:order-3 lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne">
                Keunggulan Kompetitif
              </p>
              {BANK_ADVANTAGES.map((adv, idx) => {
                const Icon = COMPETITIVE_ICONS[idx % COMPETITIVE_ICONS.length]
                return (
                  <article
                    key={adv.id}
                    className="rounded-[24px] border border-dark-border bg-cocoa-light/85 p-6"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] border border-gold/35 bg-espresso text-champagne">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="font-display text-xl font-semibold text-ivory">{adv.title}</h3>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-ink-dark-muted">
                      {adv.description}
                    </p>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Light Digital-First Banking Showcase with OptimizedImage + CTA */}
      <section className="bg-ivory py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Heading + Atrium Photo */}
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bronze">
                ARSITEKTUR LAYANAN
              </p>
              <KineticRevealText
                as="h2"
                surface="light"
                segments={[
                  { text: 'Digital-First ' },
                  { text: 'Banking', accent: true },
                ]}
                className="mt-2 font-display text-3xl font-semibold leading-tight text-espresso md:text-4xl"
              />
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                ZUVÉRA BANK mengutamakan website dan platform digital untuk menelusuri spesifikasi
                produk, melakukan simulasi bunga, serta mengajukan pembukaan rekening simpanan tanpa
                prosedur yang berbelit.
              </p>
              <div className="mt-7 overflow-clip rounded-[24px] border border-taupe bg-cream p-3 shadow-sm">
                <OptimizedImage
                  name="atrium-ceiling"
                  alt="Atrium Arsitektur Digital-First ZUVÉRA BANK"
                  width={1200}
                  height={896}
                  priority
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  className="aspect-[4/3] w-full rounded-[18px] object-cover"
                />
              </div>
            </div>

            {/* Right Pillars + Bottom CTA Band */}
            <div className="space-y-4 lg:col-span-7">
              {DIGITAL_PILLARS.map((pillar, index) => (
                <article
                  key={pillar.title}
                  className="rounded-[24px] border border-taupe bg-cream p-6 sm:p-7"
                >
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-start sm:gap-6">
                    <div className="sm:col-span-5">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-bronze">
                        0{index + 1} · PILAR LAYANAN
                      </span>
                      <h3 className="mt-1 font-display text-xl font-semibold text-espresso">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed text-ink-muted sm:col-span-7 sm:text-sm">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              ))}

              <div className="flex flex-col justify-between gap-5 rounded-[24px] border border-taupe bg-sand/70 p-6 sm:flex-row sm:items-center sm:p-7">
                <div>
                  <h3 className="font-display text-xl font-semibold text-espresso md:text-2xl">
                    Kenali Produk Simpanan Kami
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted md:text-sm">
                    Bandingkan ZUVÉRA Savings, ZUVÉRA Business Giro, dan ZUVÉRA Time Deposit secara
                    berdampingan.
                  </p>
                </div>
                <Link
                  to="/produk"
                  className="inline-flex shrink-0 items-center justify-center rounded-[14px] bg-umber px-6 py-3 text-center text-xs font-semibold text-ivory transition-colors hover:bg-espresso"
                >
                  Lihat Produk Simpanan
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
