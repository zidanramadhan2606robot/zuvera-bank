import { DepositMaturityCalculator } from '../components/calculators/DepositMaturityCalculator'
import { ProductDetailTemplate } from '../components/products/ProductDetailTemplate'
import { PRODUCTS } from '../data/products'

export function DepositDetailPage() {
  return (
    <ProductDetailTemplate
      product={PRODUCTS.deposito}
      heroCtaLabel="Simulasi Penempatan Deposito"
      heroSubnote="Min. penempatan Rp5.000.000 · Biaya admin Rp0"
      beforeSimulation={<DepositMaturityCalculator />}
    />
  )
}
