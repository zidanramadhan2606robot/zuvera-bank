import { MotionConfig } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { AccountOpeningModal } from './components/modals/AccountOpeningModal'
import { OnboardingProvider } from './context/OnboardingContext'
import { BerandaPage } from './pages/BerandaPage'
import { DepositDetailPage } from './pages/DepositDetailPage'
import { GiroDetailPage } from './pages/GiroDetailPage'
import { KatalogProdukPage } from './pages/KatalogProdukPage'
import { LayananDigitalPage } from './pages/LayananDigitalPage'
import { ProfilPage } from './pages/ProfilPage'
import { SavingsDetailPage } from './pages/SavingsDetailPage'

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <OnboardingProvider>
          <ScrollToTop />
          <div className="flex min-h-screen flex-col gap-2.5 overflow-x-clip bg-ivory pb-0 pt-2.5 text-espresso">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<BerandaPage />} />
                <Route path="/profil" element={<ProfilPage />} />
                <Route path="/produk" element={<KatalogProdukPage />} />
                <Route path="/produk/tabungan" element={<SavingsDetailPage />} />
                <Route path="/produk/giro" element={<GiroDetailPage />} />
                <Route path="/produk/deposito" element={<DepositDetailPage />} />
                <Route path="/layanan-digital" element={<LayananDigitalPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
            <AccountOpeningModal />
          </div>
        </OnboardingProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App
