import { ProductDetailTemplate } from '../components/products/ProductDetailTemplate'
import { SavingsVariantsSection } from '../components/products/SavingsVariantsSection'
import { PRODUCTS } from '../data/products'

export function SavingsDetailPage() {
  return (
    <ProductDetailTemplate
      product={PRODUCTS.savings}
      heroCtaLabel="Buka ZUVÉRA Savings"
      heroSubnote="e-KYC 100% digital · Dijamin LPS hingga Rp2 Miliar"
      afterRateTable={<SavingsVariantsSection currentDetailPage />}
    />
  )
}
