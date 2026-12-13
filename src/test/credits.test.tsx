import '@testing-library/jest-dom/vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { CreditInstallmentCalculator } from '../components/calculators/CreditInstallmentCalculator'
import { CreditApplicationModal } from '../components/modals/CreditApplicationModal'
import { OnboardingProvider } from '../context/OnboardingContext'
import { ALL_CREDIT_PRODUCTS, CREDIT_APPLICATION_FORM_URL } from '../data/credits'
import { CreditDetailPage } from '../pages/CreditDetailPage'
import { KatalogProdukPage } from '../pages/KatalogProdukPage'

describe('ZUVÉRA BANK Kredit Konsumtif & Produktif', () => {
  it('switches between Simpanan and Kredit tabs on /produk and renders all 8 credit products + SBDK', () => {
    render(
      <MemoryRouter initialEntries={['/produk']}>
        <OnboardingProvider>
          <KatalogProdukPage />
        </OnboardingProvider>
      </MemoryRouter>,
    )

    // Default tab is Simpanan
    expect(screen.getByRole('tab', { name: 'Simpanan (3)' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByText('ZUVÉRA Savings')).toBeInTheDocument()

    // Switch to Kredit tab
    fireEvent.click(screen.getByRole('tab', { name: 'Kredit Konsumtif & Produktif (8)' }))
    expect(
      screen.getByRole('tab', { name: 'Kredit Konsumtif & Produktif (8)' }),
    ).toHaveAttribute('aria-selected', 'true')

    // All 8 credit products rendered
    for (const credit of ALL_CREDIT_PRODUCTS) {
      expect(screen.getByRole('heading', { name: credit.name })).toBeInTheDocument()
    }

    // SBDK & Himbara benchmark sections present
    expect(screen.getByText('Kredit Korporasi')).toBeInTheDocument()
    expect(screen.getByText('Bunga Floating KPR (Pasca Fixed)')).toBeInTheDocument()
  })

  it('adapts CreditInstallmentCalculator outputs across Anuitas, Flat, Cashline LTV, Revolving, and Invoice', () => {
    render(
      <MemoryRouter>
        <OnboardingProvider>
          <CreditInstallmentCalculator />
        </OnboardingProvider>
      </MemoryRouter>,
    )

    // Default: ZUVÉRA Griya (Anuitas Rp650jt, 180 bln, 4.99%)
    expect(screen.getByTestId('credit-calc-primary')).toHaveTextContent(/^Rp/)

    // Switch to Flexi (Flat)
    fireEvent.click(screen.getByRole('button', { name: /Flexi/i }))
    expect(screen.getByText(/Setara bunga efektif/i)).toBeInTheDocument()

    // Switch to Cashline (Back-to-Back 90% LTV of Rp100jt -> Rp90.000.000)
    fireEvent.click(screen.getByRole('button', { name: /Cashline/i }))
    expect(screen.getByTestId('credit-calc-primary')).toHaveTextContent('Rp90.000.000')

    // Switch to Kredit Produktif -> defaults to Modal Kerja (Revolving)
    fireEvent.click(screen.getByRole('button', { name: 'Kredit Produktif' }))
    expect(screen.getByText(/Rp0 commitment fee/i)).toBeInTheDocument()

    // Switch to Invoice Financing (85% of Rp200jt -> Rp170.000.000)
    fireEvent.click(screen.getByRole('button', { name: /Invoice Financing/i }))
    expect(screen.getByTestId('credit-calc-primary')).toHaveTextContent('Rp170.000.000')
  })

  it('renders CreditDetailPage for /produk/kredit/cashline and opens CreditApplicationModal with Google Form link', () => {
    render(
      <MemoryRouter initialEntries={['/produk/kredit/cashline']}>
        <OnboardingProvider>
          <Routes>
            <Route path="/produk/kredit/:slug" element={<CreditDetailPage />} />
          </Routes>
          <CreditApplicationModal />
        </OnboardingProvider>
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 1, name: 'ZUVÉRA Cashline' })).toBeInTheDocument()
    expect(screen.getByText('Terhubung dengan ZUVÉRA Time Deposit')).toBeInTheDocument()

    // Open CreditApplicationModal from hero CTA
    fireEvent.click(screen.getAllByRole('button', { name: /Ajukan ZUVÉRA Cashline/i })[0])

    const dialog = screen.getByRole('dialog', { name: 'Pengajuan Kredit Digital ZUVÉRA BANK' })
    expect(dialog).toBeInTheDocument()
    expect(within(dialog).getByRole('heading', { name: 'ZUVÉRA Cashline' })).toBeInTheDocument()

    const formLink = within(dialog).getByRole('link', {
      name: 'Lanjutkan ke Formulir Pengajuan Kredit',
    })
    expect(formLink).toHaveAttribute('href', CREDIT_APPLICATION_FORM_URL)
    expect(formLink).toHaveAttribute('target', '_blank')
  })
})
