import { ProductDetailTemplate } from '../components/products/ProductDetailTemplate'
import { PRODUCTS } from '../data/products'

export function GiroDetailPage() {
  return (
    <ProductDetailTemplate
      product={PRODUCTS.giro}
      heroCtaLabel="Ajukan Business Giro"
      heroSubnote="Kontrol Maker-Checker · Dijamin LPS hingga Rp2 Miliar"
    />
  )
}
