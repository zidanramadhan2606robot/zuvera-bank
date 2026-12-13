import { createContext, useContext } from 'react'
import type { CreditProductId } from '../data/credits'
import type { ProductId } from '../data/products'

export interface OnboardingContextValue {
  modalOpen: boolean
  modalProduct: ProductId
  openModal: (productId?: ProductId) => void
  closeModal: () => void
  creditModalOpen: boolean
  creditModalProduct: CreditProductId
  openCreditModal: (creditId?: CreditProductId) => void
  closeCreditModal: () => void
}

export const OnboardingContext = createContext<OnboardingContextValue | null>(null)

export function useOnboarding() {
  const ctx = useContext(OnboardingContext)
  if (!ctx) {
    throw new Error('useOnboarding must be used within OnboardingProvider')
  }
  return ctx
}
