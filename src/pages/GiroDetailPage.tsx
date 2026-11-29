import { ProductDetailTemplate } from '../components/products/ProductDetailTemplate'
import { PRODUCTS } from '../data/products'

export function GiroDetailPage() {
  return (
    <ProductDetailTemplate
      product={PRODUCTS.giro}
      heroCtaLabel="Simulasi Buka Giro"
      heroSubnote="Pembukaan digital · Setoran awal Rp1.000.000"
    />
  )
}
