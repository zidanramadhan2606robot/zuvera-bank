import { useCallback, useState, type ReactNode } from 'react'
import type { ProductId } from '../data/products'
import { OnboardingContext } from './useOnboarding'

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [modalOpen, setModalOpen] = useState(false)
  const [modalProduct, setModalProduct] = useState<ProductId>('savings')

  const openModal = useCallback((productId: ProductId = 'savings') => {
    setModalProduct(productId)
    setModalOpen(true)
  }, [])

  const closeModal = useCallback(() => {
    setModalOpen(false)
  }, [])

  return (
    <OnboardingContext.Provider
      value={{
        modalOpen,
        modalProduct,
        openModal,
        closeModal,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  )
}
