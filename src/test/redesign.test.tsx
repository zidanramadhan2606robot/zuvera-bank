import '@testing-library/jest-dom/vitest'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
import { KineticRevealText } from '../components/motion/KineticRevealText'
import { PaperEdgeShader } from '../components/motion/PaperEdgeShader'
import { OnboardingProvider } from '../context/OnboardingContext'
import { BerandaPage } from '../pages/BerandaPage'

describe('ZUVÉRA BANK Redesign Components & Interactions', () => {
  it('renders KineticRevealText with an accessible heading name in both immediate and in-view modes', () => {
    const { rerender } = render(
      <KineticRevealText
        as="h1"
        surface="dark"
        immediate
        segments={[
          { text: 'A Legacy of Trust. A Future of ' },
          { text: 'Possibilities.', accent: true },
        ]}
      />,
    )

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'A Legacy of Trust. A Future of Possibilities.',
      }),
    ).toBeInTheDocument()

    rerender(
      <KineticRevealText
        as="h2"
        surface="light"
        startDelay={1}
        segments={[
          { text: 'Rencanakan simpanan secara ' },
          { text: 'terukur', accent: true },
        ]}
      />,
    )

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Rencanakan simpanan secara terukur',
      }),
    ).toBeInTheDocument()
  })

  it('renders PaperEdgeShader cleanly with CSS fallback in jsdom for both edge and checks variants', () => {
    const { container, rerender } = render(<PaperEdgeShader variant="edge" />)
    expect(container.firstChild).toBeInTheDocument()

    rerender(<PaperEdgeShader variant="checks" />)
    expect(container.firstChild).toBeInTheDocument()

    render(
      <MemoryRouter>
        <OnboardingProvider>
          <Footer />
        </OnboardingProvider>
      </MemoryRouter>,
    )
    expect(screen.getByText('ZUVÉRA BANK')).toBeInTheDocument()
  })

  it('switches recommendations cleanly in the interactive static segment selector', async () => {
    render(
      <MemoryRouter>
        <OnboardingProvider>
          <BerandaPage />
        </OnboardingProvider>
      </MemoryRouter>,
    )

    // Default active tab is Mahasiswa -> ZUVÉRA Tunas / ZUVÉRA Savings
    const panelInitial = screen.getByRole('tabpanel', { name: 'Mahasiswa' })
    expect(within(panelInitial).getByText('ZUVÉRA Tunas / ZUVÉRA Savings')).toBeInTheDocument()

    // Click Pemilik Usaha Kecil -> swaps to ZUVÉRA Business Giro
    fireEvent.click(screen.getByRole('tab', { name: 'Pemilik Usaha Kecil' }))
    await waitFor(() => {
      const giroPanel = screen.getByRole('tabpanel', { name: 'Pemilik Usaha Kecil' })
      expect(within(giroPanel).getByText('ZUVÉRA Business Giro')).toBeInTheDocument()
      expect(within(giroPanel).getByRole('link', { name: 'Lihat Detail Produk' })).toHaveAttribute(
        'href',
        '/produk/giro',
      )
    })
  })

  it('opens ProductDetailSheet when clicking a sticky product poster card and closes on Escape or close button', async () => {
    render(
      <MemoryRouter>
        <OnboardingProvider>
          <BerandaPage />
        </OnboardingProvider>
      </MemoryRouter>,
    )

    const savingsPoster = screen.getByRole('button', { name: 'Buka detail ZUVÉRA Savings' })
    fireEvent.click(savingsPoster)

    const savingsDialog = screen.getByRole('dialog', { name: 'Detail Produk ZUVÉRA Savings' })
    expect(savingsDialog).toBeInTheDocument()
    expect(within(savingsDialog).getByText('Ringkasan Produk')).toBeInTheDocument()
    expect(within(savingsDialog).getByText('Manfaat Produk')).toBeInTheDocument()
    expect(within(savingsDialog).getByText('Target Nasabah & Persyaratan')).toBeInTheDocument()
    expect(within(savingsDialog).getByText('Ketentuan Lain')).toBeInTheDocument()

    // Close via Escape key
    fireEvent.keyDown(window, { key: 'Escape' })
    await waitFor(() => {
      expect(
        screen.queryByRole('dialog', { name: 'Detail Produk ZUVÉRA Savings' }),
      ).not.toBeInTheDocument()
    })

    // Re-open variants poster card showing all 4 active variants
    const variantsPoster = screen.getByRole('button', {
      name: 'Buka detail Varian Tabungan',
    })
    fireEvent.click(variantsPoster)
    const variantsDialog = screen.getByRole('dialog', {
      name: 'Varian Tabungan & Ekosistem Digital ZUVÉRA BANK',
    })
    expect(variantsDialog).toBeInTheDocument()
    expect(
      within(variantsDialog).getByRole('heading', { name: 'ZUVÉRA Savings Reguler' }),
    ).toBeInTheDocument()
    expect(
      within(variantsDialog).getByRole('heading', { name: 'ZUVÉRA Impian' }),
    ).toBeInTheDocument()
    expect(
      within(variantsDialog).getByRole('heading', { name: 'ZUVÉRA Prestise' }),
    ).toBeInTheDocument()
    expect(
      within(variantsDialog).getByRole('heading', { name: 'ZUVÉRA Tunas' }),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Tutup detail produk' }))
    await waitFor(() => {
      expect(
        screen.queryByRole('dialog', {
          name: 'Varian Tabungan & Ekosistem Digital ZUVÉRA BANK',
        }),
      ).not.toBeInTheDocument()
    })
  })

  it('opens and closes the mobile navbar drawer', async () => {
    render(
      <MemoryRouter>
        <OnboardingProvider>
          <Navbar />
        </OnboardingProvider>
      </MemoryRouter>,
    )

    expect(
      screen.queryByRole('dialog', { name: 'Menu Navigasi Mobile' }),
    ).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Buka menu navigasi' }))
    const drawer = screen.getByRole('dialog', { name: 'Menu Navigasi Mobile' })
    expect(drawer).toBeInTheDocument()
    expect(within(drawer).getByRole('button', { name: 'Buka Rekening' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Tutup menu navigasi' }))
    await waitFor(() => {
      expect(
        screen.queryByRole('dialog', { name: 'Menu Navigasi Mobile' }),
      ).not.toBeInTheDocument()
    })
  })

  it('opens and closes the desktop Produk dropdown menu displaying Simpanan and Kredit links', async () => {
    render(
      <MemoryRouter>
        <OnboardingProvider>
          <Navbar />
        </OnboardingProvider>
      </MemoryRouter>,
    )

    const produkTrigger = screen.getByRole('button', { name: 'Produk' })
    expect(produkTrigger).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(produkTrigger)

    const menu = screen.getByRole('menu', {
      name: 'Daftar Produk Simpanan dan Kredit ZUVÉRA BANK',
    })
    expect(menu).toBeInTheDocument()
    expect(within(menu).getByRole('menuitem', { name: /ZUVÉRA Savings/i })).toHaveAttribute(
      'href',
      '/produk/tabungan',
    )
    expect(within(menu).getByRole('menuitem', { name: /ZUVÉRA Business Giro/i })).toHaveAttribute(
      'href',
      '/produk/giro',
    )
    expect(within(menu).getByRole('menuitem', { name: /ZUVÉRA Griya/i })).toHaveAttribute(
      'href',
      '/produk/kredit/griya',
    )
    expect(within(menu).getByRole('menuitem', { name: /ZUVÉRA Modal Kerja/i })).toHaveAttribute(
      'href',
      '/produk/kredit/modal-kerja',
    )

    fireEvent.keyDown(window, { key: 'Escape' })
    await waitFor(() => {
      expect(
        screen.queryByRole('menu', {
          name: 'Daftar Produk Simpanan dan Kredit ZUVÉRA BANK',
        }),
      ).not.toBeInTheDocument()
    })
  })
})
