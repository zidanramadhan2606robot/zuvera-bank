import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProductDetailTemplate } from '../components/products/ProductDetailTemplate'
import { PRODUCTS } from '../data/products'

export function GiroDetailPage() {
  return (
    <ProductDetailTemplate
      product={PRODUCTS.giro}
      heroCtaLabel="Ajukan Business Giro"
      heroSubnote="Kontrol Maker-Checker · Dijamin LPS hingga Rp2 Miliar"
      afterRateTable={
        <section className="bg-ivory pb-16 pt-2">
          <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 rounded-[16px] border border-gold/40 bg-espresso p-7 text-ivory md:flex-row md:items-center md:p-9">
              <div className="max-w-2xl">
                <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-champagne">
                  SINERGI PEMBIAYAAN USAHA
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-ivory md:text-3xl">
                  Aktifkan limit Modal Kerja langsung di Business Giro
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-ink-dark-muted sm:text-sm">
                  Hubungkan ZUVÉRA Business Giro dengan ZUVÉRA Modal Kerja (KMK Revolving hingga Rp5
                  Miliar, Rp0 bunga saat limit tidak ditarik) atau ZUVÉRA Usaha berbasis mutasi QRIS
                  Bisnis.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Link
                  to="/produk/kredit/modal-kerja"
                  className="btn-gold-glow inline-flex items-center justify-center gap-2 rounded-[8px] px-5 py-3 text-xs font-semibold tracking-wide text-espresso"
                >
                  <span>ZUVÉRA Modal Kerja</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </Link>
                <Link
                  to="/produk/kredit/usaha"
                  className="inline-flex items-center justify-center rounded-[8px] border border-gold/40 bg-ivory/5 px-5 py-3 text-xs font-semibold tracking-wide text-ivory transition-colors hover:border-champagne hover:bg-ivory/10"
                >
                  ZUVÉRA Usaha (UMKM)
                </Link>
              </div>
            </div>
          </div>
        </section>
      }
    />
  )
}
