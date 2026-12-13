import { useCallback, useState, type ReactNode } from 'react'
import type { CreditProductId } from '../data/credits'
import type { ProductId } from '../data/products'
import { OnboardingContext } from './useOnboarding'

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [modalOpen, setModalOpen] = useState(false)
  const [modalProduct, setModalProduct] = useState<ProductId>('savings')
  const [creditModalOpen, setCreditModalOpen] = useState(false)
  const [creditModalProduct, setCreditModalProduct] = useState<CreditProductId>('griya')

  const openModal = useCallback((productId: ProductId = 'savings') => {
    setCreditModalOpen(false)
    setModalProduct(productId)
    setModalOpen(true)
  }, [])

  const closeModal = useCallback(() => {
    setModalOpen(false)
  }, [])

  const openCreditModal = useCallback((creditId: CreditProductId = 'griya') => {
    setModalOpen(false)
    setCreditModalProduct(creditId)
    setCreditModalOpen(true)
  }, [])

  const closeCreditModal = useCallback(() => {
    setCreditModalOpen(false)
  }, [])

  return (
    <OnboardingContext.Provider
      value={{
        modalOpen,
        modalProduct,
        openModal,
        closeModal,
        creditModalOpen,
        creditModalProduct,
        openCreditModal,
        closeCreditModal,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  )
}
