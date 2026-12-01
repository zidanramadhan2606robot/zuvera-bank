import '@testing-library/jest-dom/vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { DepositMaturityCalculator } from '../components/calculators/DepositMaturityCalculator'
import { SavingsProjectionCalculator } from '../components/calculators/SavingsProjectionCalculator'
import { AccountOpeningModal } from '../components/modals/AccountOpeningModal'
import { ProductRateAndFeeSection } from '../components/products/ProductRateAndFeeSection'
import { OnboardingProvider } from '../context/OnboardingContext'
import { ACCOUNT_OPENING_FORM_URL, PRODUCTS } from '../data/products'

describe('Interactive ZUVÉRA banking components', () => {
  it('updates SavingsProjectionCalculator net yield on tab and preset changes', () => {
    render(
      <MemoryRouter>
        <OnboardingProvider>
          <SavingsProjectionCalculator />
        </OnboardingProvider>
      </MemoryRouter>,
    )

    // Default: Time Deposit 4.25% on Rp25.000.000 -> Rp1.062.500 gross, Rp212.500 PPh, Rp850.000 net
    expect(screen.getByTestId('planner-interest')).toHaveTextContent('Rp850.000')
    expect(screen.getByTestId('planner-final-balance')).toHaveTextContent('Rp25.850.000')

    // Switch to ZUVÉRA Savings (2.50% on Rp25.000.000 -> Rp625.000 gross, Rp500.000 net)
    fireEvent.click(screen.getByText('ZUVÉRA Savings'))
    expect(screen.getByTestId('planner-interest')).toHaveTextContent('Rp500.000')

    // Click Rp100 jt preset (2.50% on Rp100.000.000 -> Rp2.500.000 gross, Rp2.000.000 net)
    fireEvent.click(screen.getByText('Rp100 jt'))
    expect(screen.getByTestId('planner-interest')).toHaveTextContent('Rp2.000.000')
    expect(screen.getByTestId('planner-final-balance')).toHaveTextContent('Rp102.000.000')
  })

  it('validates minimum deposit (Rp1.000.000) and calculates net maturity in DepositMaturityCalculator', () => {
    render(<DepositMaturityCalculator />)

    const nominalInput = screen.getByLabelText('Nominal Penempatan')
    fireEvent.change(nominalInput, { target: { value: '500000' } })
    fireEvent.click(screen.getByRole('button', { name: 'Hitung' }))
    expect(
      screen.getByText('Minimal penempatan e-Deposito adalah Rp1.000.000.'),
    ).toBeInTheDocument()

    fireEvent.change(nominalInput, { target: { value: '10000000' } })
    fireEvent.change(screen.getByLabelText('Jangka Waktu (bulan)'), { target: { value: '6' } })
    fireEvent.click(screen.getByRole('button', { name: 'Hitung' }))

    // 6 months @ 4.00% on Rp10.000.000 -> Rp200.000 gross, Rp40.000 tax, Rp160.000 net
    expect(screen.getByTestId('deposit-tax')).toHaveTextContent('-Rp40.000')
    expect(screen.getByTestId('deposit-interest')).toHaveTextContent('Rp160.000')
    expect(screen.getByTestId('deposit-total')).toHaveTextContent('Rp10.160.000')
  })

  it('renders ProductRateAndFeeSection and opens AccountOpeningModal with Google Form link', () => {
    render(
      <MemoryRouter>
        <OnboardingProvider>
          <ProductRateAndFeeSection product={PRODUCTS.savings} />
          <AccountOpeningModal />
        </OnboardingProvider>
      </MemoryRouter>,
    )

    expect(screen.getByText('Suku Bunga Efektif Berjenjang')).toBeInTheDocument()
    expect(screen.getByText('2,50% p.a.')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Buka Rekening Sekarang' }))

    const dialog = screen.getByRole('dialog', {
      name: 'Pembukaan Rekening Digital ZUVÉRA BANK',
    })
    expect(dialog).toBeInTheDocument()
    const formLink = screen.getByRole('link', { name: 'Lanjutkan ke Formulir Pengajuan' })
    expect(formLink).toHaveAttribute('href', ACCOUNT_OPENING_FORM_URL)
    expect(formLink).toHaveAttribute('target', '_blank')
  })
})
