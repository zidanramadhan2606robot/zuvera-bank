import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { OnboardingProvider } from './context/OnboardingContext'
import { BerandaPage } from './pages/BerandaPage'

const loadProfilPage = () =>
  import('./pages/ProfilPage').then((mod) => ({ default: mod.ProfilPage }))
const loadKatalogProdukPage = () =>
  import('./pages/KatalogProdukPage').then((mod) => ({ default: mod.KatalogProdukPage }))
const loadSavingsDetailPage = () =>
  import('./pages/SavingsDetailPage').then((mod) => ({ default: mod.SavingsDetailPage }))
const loadGiroDetailPage = () =>
  import('./pages/GiroDetailPage').then((mod) => ({ default: mod.GiroDetailPage }))
const loadDepositDetailPage = () =>
  import('./pages/DepositDetailPage').then((mod) => ({ default: mod.DepositDetailPage }))
const loadLayananDigitalPage = () =>
  import('./pages/LayananDigitalPage').then((mod) => ({ default: mod.LayananDigitalPage }))
const loadCreditDetailPage = () =>
  import('./pages/CreditDetailPage').then((mod) => ({ default: mod.CreditDetailPage }))
const loadAccountOpeningModal = () =>
  import('./components/modals/AccountOpeningModal').then((mod) => ({
    default: mod.AccountOpeningModal,
  }))
const loadCreditApplicationModal = () =>
  import('./components/modals/CreditApplicationModal').then((mod) => ({
    default: mod.CreditApplicationModal,
  }))

function preloadRouteChunk(path: string): void {
  if (path.startsWith('/layanan-digital')) {
    void loadLayananDigitalPage()
  } else if (path.startsWith('/produk/kredit/')) {
    void loadCreditDetailPage()
  } else if (path.startsWith('/produk/tabungan')) {
    void loadSavingsDetailPage()
  } else if (path.startsWith('/produk/giro')) {
    void loadGiroDetailPage()
  } else if (path.startsWith('/produk/deposito')) {
    void loadDepositDetailPage()
  } else if (path.startsWith('/produk')) {
    void loadKatalogProdukPage()
  } else if (path.startsWith('/profil')) {
    void loadProfilPage()
  }
}

if (typeof window !== 'undefined' && window.location.pathname !== '/') {
  preloadRouteChunk(window.location.pathname)
}

const ProfilPage = lazy(loadProfilPage)
const KatalogProdukPage = lazy(loadKatalogProdukPage)
const SavingsDetailPage = lazy(loadSavingsDetailPage)
const GiroDetailPage = lazy(loadGiroDetailPage)
const DepositDetailPage = lazy(loadDepositDetailPage)
const LayananDigitalPage = lazy(loadLayananDigitalPage)
const CreditDetailPage = lazy(loadCreditDetailPage)
const AccountOpeningModal = lazy(loadAccountOpeningModal)
const CreditApplicationModal = lazy(loadCreditApplicationModal)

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
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <OnboardingProvider>
            <ScrollToTop />
            <div className="flex min-h-screen flex-col gap-2.5 overflow-x-clip bg-ivory pb-0 pt-2.5 text-espresso">
              <Navbar />
              <main className="flex-1">
                <Suspense fallback={<div className="min-h-[140vh] bg-ivory" />}>
                  <Routes>
                    <Route path="/" element={<BerandaPage />} />
                    <Route path="/profil" element={<ProfilPage />} />
                    <Route path="/produk" element={<KatalogProdukPage />} />
                    <Route path="/produk/tabungan" element={<SavingsDetailPage />} />
                    <Route path="/produk/giro" element={<GiroDetailPage />} />
                    <Route path="/produk/deposito" element={<DepositDetailPage />} />
                    <Route path="/produk/kredit" element={<KatalogProdukPage defaultTab="kredit" />} />
                    <Route path="/produk/kredit/:slug" element={<CreditDetailPage />} />
                    <Route path="/layanan-digital" element={<LayananDigitalPage />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </Suspense>
              </main>
              <Footer />
              <Suspense fallback={null}>
                <AccountOpeningModal />
                <CreditApplicationModal />
              </Suspense>
            </div>
          </OnboardingProvider>
        </BrowserRouter>
      </MotionConfig>
    </LazyMotion>
  )
}

export default App
