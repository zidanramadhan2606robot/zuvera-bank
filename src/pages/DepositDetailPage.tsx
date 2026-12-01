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
    />
  )
}
