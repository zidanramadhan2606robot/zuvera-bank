import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { DepositMaturityCalculator } from '../components/calculators/DepositMaturityCalculator'
import { ProductDetailTemplate } from '../components/products/ProductDetailTemplate'
import { PRODUCTS } from '../data/products'

export function DepositDetailPage() {
  return (
    <ProductDetailTemplate
      product={PRODUCTS.deposito}
      heroCtaLabel="Buka Time Deposit"
      heroSubnote="e-Bilyet otomatis · Dijamin LPS hingga Rp2 Miliar"
      beforeRateTable={<DepositMaturityCalculator />}
      afterRateTable={
        <section className="bg-ivory pb-16 pt-2">
          <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 rounded-[16px] border border-gold/40 bg-espresso p-7 text-ivory md:flex-row md:items-center md:p-9">
              <div className="max-w-2xl">
                <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-champagne">
                  SINERGI KREDIT BACK-TO-BACK
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-ivory md:text-3xl">
                  Butuh dana cepat tanpa memecah e-Bilyet?
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-ink-dark-muted sm:text-sm">
                  Agunkan e-Bilyet ZUVÉRA Time Deposit Anda melalui ZUVÉRA Cashline untuk mencairkan
                  hingga 90% nilai bilyet dengan bunga hanya Rate Deposito + 1,50% p.a. (net spread
                  1,50%) sementara bunga deposito tetap berjalan penuh.
                </p>
              </div>
              <Link
                to="/produk/kredit/cashline"
                className="btn-gold-glow inline-flex shrink-0 items-center justify-center gap-2 rounded-[8px] px-6 py-3 text-xs font-semibold tracking-wide text-espresso"
              >
                <span>Lihat ZUVÉRA Cashline</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
            </div>
          </div>
        </section>
      }
    />
  )
}
