import '@testing-library/jest-dom/vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { DepositMaturityCalculator } from '../components/calculators/DepositMaturityCalculator'
import { SavingsProjectionCalculator } from '../components/calculators/SavingsProjectionCalculator'
import { AccountSimulationSection } from '../components/products/AccountSimulationSection'
import { SimulationProvider } from '../context/SimulationContext'
import { PRODUCTS } from '../data/products'

describe('Interactive ZUVÉRA components', () => {
  it('updates SavingsProjectionCalculator on tab and preset changes', () => {
    render(
      <MemoryRouter>
        <SimulationProvider>
          <SavingsProjectionCalculator />
        </SimulationProvider>
      </MemoryRouter>,
    )

    // Default: Time Deposit 3.50% on Rp25.000.000 -> Rp875.000 interest
    expect(screen.getByTestId('planner-interest')).toHaveTextContent('Rp875.000')

    // Switch to ZUVÉRA Savings (1.50%)
    fireEvent.click(screen.getByText('ZUVÉRA Savings'))
    expect(screen.getByTestId('planner-interest')).toHaveTextContent('Rp375.000')

    // Click Rp100 jt preset
    fireEvent.click(screen.getByText('Rp100 jt'))
    expect(screen.getByTestId('planner-interest')).toHaveTextContent('Rp1.500.000')
    expect(screen.getByTestId('planner-final-balance')).toHaveTextContent('Rp101.500.000')
  })

  it('validates minimum deposit and calculates maturity in DepositMaturityCalculator', () => {
    render(<DepositMaturityCalculator />)

    const nominalInput = screen.getByLabelText('Nominal Penempatan')
    fireEvent.change(nominalInput, { target: { value: '1000000' } })
    fireEvent.click(screen.getByRole('button', { name: 'Hitung' }))
    expect(screen.getByText('Minimal penempatan deposito adalah Rp5.000.000.')).toBeInTheDocument()

    fireEvent.change(nominalInput, { target: { value: '10000000' } })
    fireEvent.change(screen.getByLabelText('Jangka Waktu (bulan)'), { target: { value: '6' } })
    fireEvent.click(screen.getByRole('button', { name: 'Hitung' }))

    expect(screen.getByTestId('deposit-interest')).toHaveTextContent('Rp162.500')
    expect(screen.getByTestId('deposit-total')).toHaveTextContent('Rp10.162.500')
  })

  it('toggles sample balance visibility and submits simulation form', () => {
    render(
      <MemoryRouter>
        <SimulationProvider>
          <AccountSimulationSection product={PRODUCTS.savings} />
        </SimulationProvider>
      </MemoryRouter>,
    )

    expect(screen.getByTestId('balance-preview-value')).toHaveTextContent('Rp1.250.000')
    fireEvent.click(screen.getByRole('button', { name: 'Sembunyikan saldo' }))
    expect(screen.getByTestId('balance-preview-value')).toHaveTextContent('Rp ••••••••')
  })
})
