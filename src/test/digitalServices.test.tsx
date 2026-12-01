import '@testing-library/jest-dom/vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { OnboardingProvider } from '../context/OnboardingContext'
import { BILLER_CATEGORIES, TOPUP_CATEGORIES } from '../data/digitalServices'
import { LayananDigitalPage } from '../pages/LayananDigitalPage'
import {
  calculateTransferFee,
  detectTelcoOperator,
  generatePlnToken,
  validateTransaction,
} from '../utils/digitalSimulator'

describe('Digital banking helpers', () => {
  it('applies free BI-FAST quota when remaining > 0 and charges Rp2.500 when exhausted', () => {
    const free = calculateTransferFee('bifast', 25)
    expect(free.fee).toBe(0)
    expect(free.usesFreeQuota).toBe(true)

    const paid = calculateTransferFee('bifast', 0)
    expect(paid.fee).toBe(2_500)
    expect(paid.usesFreeQuota).toBe(false)

    expect(calculateTransferFee('sesama', 0).fee).toBe(0)
    expect(calculateTransferFee('online', 25).fee).toBe(6_500)
  })

  it('generates a 20-digit PLN stroom token formatted in 5 groups of 4', () => {
    const token = generatePlnToken()
    expect(token).toMatch(/^\d{4}-\d{4}-\d{4}-\d{4}-\d{4}$/)
    expect(token.replace(/-/g, '')).toHaveLength(20)
  })

  it('detects Indonesian telco operators from phone prefixes', () => {
    expect(detectTelcoOperator('081278904412')).toBe('telkomsel')
    expect(detectTelcoOperator('085711223344')).toBe('indosat')
    expect(detectTelcoOperator('081899887766')).toBe('xl')
    expect(detectTelcoOperator('089612345678')).toBe('tri')
    expect(detectTelcoOperator('088212345678')).toBe('smartfren')
  })

  it('validates transaction amount against minimum and available balance', () => {
    expect(validateTransaction(1_000_000, 5_000, 0, 10_000)).toContain('Minimal')
    expect(validateTransaction(100_000, 100_000, 2_500, 10_000)).toContain('tidak mencukupi')
    expect(validateTransaction(1_000_000, 500_000, 2_500, 10_000)).toBeNull()
  })
})

describe('LayananDigitalPage interactive ZUVÉRA Mobile preview', () => {
  const renderPage = () =>
    render(
      <MemoryRouter>
        <OnboardingProvider>
          <LayananDigitalPage />
        </OnboardingProvider>
      </MemoryRouter>,
    )

  it('lists all 11 Bayar/VA categories and all 4 Top-Up categories', () => {
    renderPage()
    expect(BILLER_CATEGORIES).toHaveLength(11)
    expect(TOPUP_CATEGORIES).toHaveLength(4)

    for (const biller of BILLER_CATEGORIES) {
      expect(screen.getAllByText(biller.shortLabel).length).toBeGreaterThan(0)
    }
    for (const topUp of TOPUP_CATEGORIES) {
      expect(screen.getAllByText(topUp.label).length).toBeGreaterThan(0)
    }
  })

  it('executes a BI-FAST transfer, deducts balance, decrements quota, and resets cleanly', async () => {
    renderPage()

    expect(screen.getByTestId('panel-balance')).toHaveTextContent('Rp25.000.000')
    expect(screen.getByTestId('panel-bifast-quota')).toHaveTextContent('25 / 25×')

    fireEvent.click(screen.getByRole('button', { name: 'Coba Transfer BI-FAST' }))
    fireEvent.click(await screen.findByRole('button', { name: 'Isi Contoh' }))
    fireEvent.click(screen.getByRole('button', { name: 'Lanjutkan Transfer' }))

    // Confirm via PIN quick button
    fireEvent.click(await screen.findByRole('button', { name: 'Konfirmasi Cepat' }))

    await waitFor(() => {
      expect(screen.getByTestId('receipt-total')).toHaveTextContent('Rp500.000')
    })
    expect(screen.getByTestId('panel-balance')).toHaveTextContent('Rp24.500.000')
    expect(screen.getByTestId('panel-bifast-quota')).toHaveTextContent('24 / 25×')

    // Reset restores Rp25.000.000 & 25/25 quota
    fireEvent.click(screen.getByRole('button', { name: 'Atur Ulang Pratinjau' }))
    expect(screen.getByTestId('panel-balance')).toHaveTextContent('Rp25.000.000')
    expect(screen.getByTestId('panel-bifast-quota')).toHaveTextContent('25 / 25×')
  })

  it('generates a 20-digit token on PLN Prabayar top-up', async () => {
    renderPage()

    fireEvent.click(screen.getByRole('button', { name: /PLN Prabayar/i }))
    fireEvent.click(await screen.findByRole('button', { name: 'Isi Contoh' }))
    fireEvent.click(screen.getByRole('button', { name: 'Beli Token Listrik' }))
    fireEvent.click(await screen.findByRole('button', { name: 'Konfirmasi Cepat' }))

    await waitFor(() => {
      const tokenEl = screen.getByTestId('receipt-pln-token')
      expect(tokenEl.textContent).toMatch(/^\d{4}-\d{4}-\d{4}-\d{4}-\d{4}$/)
    })
  })

  it('runs a Bayar/VA inquiry and payment for BPJS', async () => {
    renderPage()

    // Pick BPJS from left directory
    const bpjsButtons = screen.getAllByRole('button', { name: 'BPJS' })
    fireEvent.click(bpjsButtons[0])

    fireEvent.click(await screen.findByRole('button', { name: 'Isi Contoh' }))
    fireEvent.click(screen.getByRole('button', { name: 'Bayar Tagihan Sekarang' }))
    fireEvent.click(await screen.findByRole('button', { name: 'Konfirmasi Cepat' }))

    await waitFor(() => {
      expect(screen.getByTestId('receipt-total')).toHaveTextContent('Rp152.500')
    })
    expect(screen.getByTestId('panel-balance')).toHaveTextContent('Rp24.847.500')
  })
})
