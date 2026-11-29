import { ProductDetailTemplate } from '../components/products/ProductDetailTemplate'
import { SavingsVariantsSection } from '../components/products/SavingsVariantsSection'
import { PRODUCTS } from '../data/products'

export function SavingsDetailPage() {
  return (
    <ProductDetailTemplate
      product={PRODUCTS.savings}
      heroCtaLabel="Simulasi Buka Rekening"
      heroSubnote="Pembukaan digital · Setoran awal Rp100.000"
      afterSimulation={<SavingsVariantsSection currentDetailPage />}
    />
  )
}
