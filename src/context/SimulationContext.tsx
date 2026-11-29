import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { ProductId } from '../data/products'
import type { DepositTenor } from '../utils/finance'

export interface SimulatedApplication {
  id: string
  referenceCode: string
  productId: ProductId
  productName: string
  fullName: string
  email: string
  phone?: string
  initialDeposit: number
  tenorMonths?: DepositTenor
  createdAt: string
}

interface SimulationContextValue {
  applications: SimulatedApplication[]
  addApplication: (
    app: Omit<SimulatedApplication, 'id' | 'referenceCode' | 'createdAt'>,
  ) => SimulatedApplication
  latestByProduct: (productId: ProductId) => SimulatedApplication | undefined
  modalOpen: boolean
  modalProduct: ProductId
  openModal: (productId?: ProductId) => void
  closeModal: () => void
}

const STORAGE_KEY = 'zuvera_simulations_v1'

const SimulationContext = createContext<SimulationContextValue | null>(null)

function createReferenceCode(productId: ProductId): string {
  const prefix = productId === 'savings' ? 'ZVS' : productId === 'giro' ? 'ZVG' : 'ZVD'
  const suffix = Math.floor(100000 + Math.random() * 900000)
  return `${prefix}-${suffix}`
}

export function SimulationProvider({ children }: { children: ReactNode }) {
  const [applications, setApplications] = useState<SimulatedApplication[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? (JSON.parse(saved) as SimulatedApplication[]) : []
    } catch {
      return []
    }
  })
  const [modalOpen, setModalOpen] = useState(false)
  const [modalProduct, setModalProduct] = useState<ProductId>('savings')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(applications))
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [applications])

  const addApplication: SimulationContextValue['addApplication'] = (input) => {
    const record: SimulatedApplication = {
      ...input,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      referenceCode: createReferenceCode(input.productId),
      createdAt: new Date().toISOString(),
    }
    setApplications((prev) => [record, ...prev])
    return record
  }

  const latestByProduct = (productId: ProductId) =>
    applications.find((item) => item.productId === productId)

  const openModal = (productId: ProductId = 'savings') => {
    setModalProduct(productId)
    setModalOpen(true)
  }

  const closeModal = () => setModalOpen(false)

  return (
    <SimulationContext.Provider
      value={{
        applications,
        addApplication,
        latestByProduct,
        modalOpen,
        modalProduct,
        openModal,
        closeModal,
      }}
    >
      {children}
    </SimulationContext.Provider>
  )
}

export function useSimulation() {
  const ctx = useContext(SimulationContext)
  if (!ctx) {
    throw new Error('useSimulation must be used within SimulationProvider')
  }
  return ctx
}
