import { BookOpen, Briefcase, Building2, Eye, GraduationCap, Heart, Laptop, PiggyBank, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ZuveraLogo } from '../components/brand/ZuveraLogo'
import { FramedHeroCard } from '../components/ui/FramedHeroCard'
import { MobileSectionHeading } from '../components/ui/SectionOrnament'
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
    <div>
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
            className="hidden rounded-xs bg-ivory px-6 py-3 text-xs font-semibold text-espresso transition-colors hover:bg-sand md:inline-block"
          >
            Jelajahi Produk Simpanan
          </Link>
        }
      />

      {/* Identitas Bank */}
      <section className="bg-sand/75 py-14 md:bg-ivory md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="md:hidden">
            <MobileSectionHeading title="Identitas Bank" />
            <div className="mt-6 rounded-sm border border-taupe bg-white p-6 shadow-xs">
              <dl className="divide-y divide-taupe/70">
                {BANK_IDENTITY.slice(0, 4).map((row) => (
                  <div key={row.label} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="text-[10px] font-semibold uppercase tracking-wider text-bronze">
                      {row.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-espresso">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="hidden grid-cols-12 items-start gap-12 md:grid">
            {/* Left Dark Institutional Card */}
            <div className="col-span-5 rounded-sm bg-umber p-8 text-ivory shadow-lg">
              <ZuveraLogo variant="dark" />
              <h3 className="mt-7 font-serif text-2xl font-semibold leading-snug text-ivory">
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
                  <dd className="font-semibold text-ivory">Bank Konvensional Digital</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-dark-muted">Kantor Simulasi</dt>
                  <dd className="font-semibold text-ivory">Jakabaring, Palembang</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-dark-muted">Kanal Layanan</dt>
                  <dd className="font-semibold text-ivory">Web Terpadu 24/7</dd>
                </div>
              </dl>
            </div>

            {/* Right Identity Table */}
            <div className="col-span-7">
              <h2 className="font-serif text-4xl font-semibold text-espresso">Identitas Bank</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Fondasi layanan ZUVÉRA BANK memadukan kedisiplinan perbankan konvensional dengan
                kesederhanaan kanal digital modern sehingga seluruh parameter rekening mudah
                dievaluasi secara mandiri.
              </p>

              <dl className="mt-7 divide-y divide-taupe border-t border-taupe">
                {BANK_IDENTITY.map((row) => (
                  <div key={row.label} className="grid grid-cols-12 gap-4 py-4">
                    <dt className="col-span-5 text-xs font-medium text-ink-muted">{row.label}</dt>
                    <dd className="col-span-7 font-serif text-base font-semibold text-espresso">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Fokus Layanan */}
      <section className="bg-ivory py-14 md:bg-sand/85 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <MobileSectionHeading title="Fokus Layanan" />
              <p className="mt-3 text-center text-xs leading-relaxed text-ink-muted md:text-left md:text-sm">
                ZUVÉRA BANK melayani dua kelompok utama: nasabah perorangan yang membangun kebiasaan
                simpanan sehat, serta pemilik usaha kecil yang memerlukan rekening transaksi bisnis
                terpisah.
              </p>
            </div>

            {/* Mobile Vertical Pills */}
            <div className="space-y-3 md:hidden">
              {[...SERVICE_SEGMENTS, { id: 'umkm', title: 'Pemilik Usaha Kecil', description: '' }].map(
                (seg, idx) => {
                  const Icon = SEGMENT_ICONS[idx % SEGMENT_ICONS.length]
                  return (
                    <div
                      key={seg.id}
                      className="flex items-center gap-3.5 rounded-sm border border-taupe bg-white px-4 py-3.5 shadow-2xs"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-xs border border-taupe bg-tint text-bronze">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-medium text-espresso">{seg.title}</span>
                    </div>
                  )
                },
              )}
            </div>

            {/* Desktop 2x2 Grid + Full Width Dark Business Banner */}
            <div className="hidden gap-4 md:col-span-8 md:grid md:grid-cols-2">
              {SERVICE_SEGMENTS.map((seg) => (
                <article key={seg.id} className="rounded-sm bg-cream p-6">
                  <h3 className="font-serif text-xl font-semibold text-espresso">{seg.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">{seg.description}</p>
                </article>
              ))}

              <article className="col-span-2 flex items-center justify-between gap-6 rounded-sm bg-umber p-6 text-ivory">
                <div>
                  <p className="text-[11px] font-medium text-champagne">
                    Segmen Usaha · ZUVÉRA Business Giro
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-ivory">
                    Pemilik Usaha Kecil
                  </h3>
                  <p className="mt-2 max-w-md text-xs leading-relaxed text-ink-dark-muted">
                    Rekening giro khusus untuk memisahkan arus kas operasional bisnis dari rekening
                    pribadi dengan batas saldo minimum yang terstruktur.
                  </p>
                </div>
                <Link
                  to="/produk/giro"
                  className="shrink-0 rounded-xs bg-ivory px-4 py-2.5 text-xs font-semibold text-espresso transition-colors hover:bg-champagne"
                >
                  Lihat Business Giro
                </Link>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile-only Keunggulan Kompetitif */}
      <section className="bg-sand/75 py-14 md:hidden">
        <div className="mx-auto max-w-6xl px-4">
          <MobileSectionHeading title="Keunggulan Kompetitif" />
          <div className="mt-6 space-y-4">
            {BANK_ADVANTAGES.map((adv, idx) => {
              const Icon = COMPETITIVE_ICONS[idx % COMPETITIVE_ICONS.length]
              return (
                <article key={adv.id} className="rounded-sm border border-taupe bg-cream p-5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xs border border-taupe bg-tint text-bronze">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-3 font-serif text-lg font-semibold text-espresso">
                    {adv.mobileTitle}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{adv.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Digital-First Banking */}
      <section className="bg-ivory py-14 md:bg-umber md:py-20 md:text-ivory">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="text-center md:hidden">
            <MobileSectionHeading title="Digital-First Banking" />
            <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              ZUVÉRA BANK mengutamakan website dan platform digital untuk mengakses informasi produk,
              melihat simulasi, serta mengajukan pembukaan produk simpanan.
            </p>
          </div>

          <div className="hidden grid-cols-12 items-start gap-12 md:grid">
            <div className="col-span-5">
              <h2 className="font-serif text-4xl font-semibold leading-tight text-ivory">
                Digital-First Banking
              </h2>
              <p className="mt-4 text-xs leading-relaxed text-ink-dark-muted">
                ZUVÉRA BANK mengutamakan website dan platform digital untuk menelusuri spesifikasi
                produk, melakukan simulasi bunga, serta mengajukan pembukaan rekening simpanan tanpa
                prosedur yang berbelit.
              </p>
              <div className="mt-7 border border-dark-border p-2.5">
                <img
                  src="/images/atrium-ceiling.jpg"
                  alt="Atrium Arsitektur Digital-First ZUVÉRA BANK"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>

            <div className="col-span-7 divide-y divide-dark-border border-t border-dark-border">
              {DIGITAL_PILLARS.map((pillar) => (
                <div key={pillar.title} className="grid grid-cols-12 gap-6 py-7">
                  <h3 className="col-span-5 font-serif text-xl font-semibold text-ivory">
                    {pillar.title}
                  </h3>
                  <p className="col-span-7 text-xs leading-relaxed text-ink-dark-muted">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Kenali Produk Simpanan Kami CTA Band */}
      <section className="bg-cocoa py-12 text-center text-ivory md:bg-ivory md:py-16 md:text-left md:text-espresso">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 md:flex-row md:px-6 lg:px-8">
          <div>
            <h2 className="font-serif text-2xl font-semibold md:text-3xl">
              Kenali Produk Simpanan Kami
            </h2>
            <p className="mt-2 hidden text-sm text-ink-muted md:block">
              Bandingkan ZUVÉRA Savings, ZUVÉRA Business Giro, dan ZUVÉRA Time Deposit secara
              berdampingan.
            </p>
          </div>
          <Link
            to="/produk"
            className="w-full max-w-xs rounded-xs border border-gold/60 bg-umber py-3 text-center text-xs font-semibold uppercase tracking-wider text-ivory transition-colors hover:bg-espresso md:w-auto md:border-none md:px-7 md:normal-case md:tracking-normal"
          >
            <span className="md:hidden">LIHAT PRODUK</span>
            <span className="hidden md:inline">Lihat Produk Simpanan</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
