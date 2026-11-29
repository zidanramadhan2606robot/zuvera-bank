import { CheckCircle2, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState, type FormEvent } from 'react'
import { useSimulation } from '../../context/SimulationContext'
import {
  DEPOSIT_TIER_CARDS,
  PRODUCTS,
  PRODUCT_LIST,
  type ProductId,
} from '../../data/products'
import {
  calculateTimeDeposit,
  formatIDR,
  parseIDRInput,
  type DepositTenor,
} from '../../utils/finance'
import { ZuveraLogo } from '../brand/ZuveraLogo'

export function BukaRekeningModal() {
  const { modalOpen, modalProduct, closeModal, addApplication } = useSimulation()
  const [selectedId, setSelectedId] = useState<ProductId>(modalProduct)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [depositRaw, setDepositRaw] = useState(formatIDR(PRODUCTS[modalProduct].defaultDeposit))
  const [tenor, setTenor] = useState<DepositTenor>(12)
  const [error, setError] = useState<string | null>(null)
  const [receiptCode, setReceiptCode] = useState<string | null>(null)

  useEffect(() => {
    if (modalOpen) {
      setSelectedId(modalProduct)
      setDepositRaw(formatIDR(PRODUCTS[modalProduct].defaultDeposit))
      setError(null)
      setReceiptCode(null)
    }
  }, [modalOpen, modalProduct])

  useEffect(() => {
    if (!modalOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [modalOpen, closeModal])

  const product = PRODUCTS[selectedId]
  const parsedAmount = parseIDRInput(depositRaw)

  const handleSelectProduct = (id: ProductId) => {
    setSelectedId(id)
    setDepositRaw(formatIDR(PRODUCTS[id].defaultDeposit))
    setError(null)
    setReceiptCode(null)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!fullName.trim()) {
      setError(`Mohon lengkapi ${product.nameLabel.toLowerCase()}.`)
      return
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Mohon masukkan alamat email yang valid.')
      return
    }
    if (parsedAmount < product.minDeposit) {
      setError(`Setoran awal minimal untuk ${product.name} adalah ${product.minDepositLabel}.`)
      return
    }

    setError(null)
    const created = addApplication({
      productId: selectedId,
      productName: product.name,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim() || undefined,
      initialDeposit: parsedAmount,
      tenorMonths: selectedId === 'deposito' ? tenor : undefined,
    })
    setReceiptCode(created.referenceCode)
  }

  return (
    <AnimatePresence>
      {modalOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Simulasi Pembukaan Rekening ZUVÉRA BANK"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/75 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[24px] border border-gold/45 bg-ivory p-6 text-espresso shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-taupe pb-4">
              <div>
                <ZuveraLogo variant="light" size="sm" />
                <h2 className="mt-3 font-display text-2xl font-semibold text-espresso">
                  Simulasi Pembukaan Rekening
                </h2>
                <p className="mt-1 text-xs text-ink-muted">
                  Pilih produk simpanan dan lengkapi data simulasi akademik Anda.
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Tutup modal"
                className="cursor-pointer rounded-[12px] p-1.5 text-espresso transition-colors hover:bg-sand/60"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Product Selector Tabs */}
            <div className="mt-5 grid grid-cols-3 gap-2">
              {PRODUCT_LIST.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectProduct(item.id)}
                  className={`cursor-pointer rounded-[12px] border px-3 py-2 text-xs font-semibold transition-colors ${
                    selectedId === item.id
                      ? 'border-espresso bg-umber text-ivory'
                      : 'border-taupe bg-cream text-espresso hover:bg-sand/50'
                  }`}
                >
                  {item.name.replace('ZUVÉRA ', '')}
                </button>
              ))}
            </div>

            {receiptCode ? (
              <div className="mt-6 rounded-[20px] border border-gold/60 bg-cocoa p-6 text-ivory">
                <div className="flex items-center gap-2 text-champagne">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="text-xs font-semibold uppercase tracking-widest">
                    Bukti Simulasi Terdaftar
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold">{product.name}</h3>
                <dl className="mt-4 space-y-2 border-y border-dark-border py-4 text-xs">
                  <div className="flex justify-between">
                    <dt className="text-ink-dark-muted">Nomor Referensi</dt>
                    <dd className="font-semibold text-champagne">{receiptCode}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-ink-dark-muted">Nama Nasabah / Usaha</dt>
                    <dd className="font-medium text-ivory">{fullName}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-ink-dark-muted">Rencana Penempatan</dt>
                    <dd className="font-semibold text-ivory tabular-lining">
                      {formatIDR(parsedAmount)}
                    </dd>
                  </div>
                  {selectedId === 'deposito' && (
                    <div className="flex justify-between">
                      <dt className="text-ink-dark-muted">
                        Estimasi Saat Jatuh Tempo ({tenor} bln)
                      </dt>
                      <dd className="font-semibold text-champagne tabular-lining">
                        {formatIDR(calculateTimeDeposit(parsedAmount, tenor).totalAtMaturity)}
                      </dd>
                    </div>
                  )}
                </dl>
                <p className="mt-4 text-[11px] leading-relaxed text-ink-dark-muted">
                  Simulasi ini tersimpan sementara di browser untuk keperluan presentasi proyek
                  akademik dan bukan transaksi perbankan sungguhan.
                </p>
                <div className="mt-5 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setReceiptCode(null)}
                    className="flex-1 cursor-pointer rounded-[14px] border border-gold/55 py-2.5 text-xs font-semibold text-ivory transition-colors hover:bg-umber"
                  >
                    Simulasi Baru
                  </button>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="btn-gold-glow flex-1 cursor-pointer rounded-[14px] py-2.5 text-xs font-semibold text-espresso"
                  >
                    Selesai
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="rounded-[14px] border border-taupe bg-cream px-4 py-3 text-xs">
                  <span className="font-semibold text-bronze">{product.category}:</span>{' '}
                  <span className="text-ink-muted">
                    Setoran min. {product.minDepositLabel} · Suku bunga {product.interestLabel} ·
                    Admin {product.adminFeeLabel}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-espresso">
                      {product.nameLabel}
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={product.namePlaceholder}
                      className="mt-1 w-full rounded-[12px] border border-taupe bg-cream px-3 py-2 text-sm text-espresso focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-espresso">
                      {product.emailLabel}
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={product.emailPlaceholder}
                      className="mt-1 w-full rounded-[12px] border border-taupe bg-cream px-3 py-2 text-sm text-espresso focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-espresso">
                      Nomor HP (Opsional)
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="08xxxxxxxxxx"
                      className="mt-1 w-full rounded-[12px] border border-taupe bg-cream px-3 py-2 text-sm text-espresso focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-espresso">
                      {product.depositLabel}
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={depositRaw}
                      onChange={(e) => {
                        const num = parseIDRInput(e.target.value)
                        setDepositRaw(num ? formatIDR(num) : '')
                      }}
                      className="mt-1 w-full rounded-[12px] border border-taupe bg-cream px-3 py-2 text-sm text-espresso tabular-lining focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                {selectedId === 'deposito' && (
                  <div>
                    <label className="block text-xs font-medium text-espresso">
                      Tenor Penempatan
                    </label>
                    <div className="mt-1.5 grid grid-cols-4 gap-2">
                      {DEPOSIT_TIER_CARDS.map((tier) => (
                        <button
                          key={tier.tenor}
                          type="button"
                          onClick={() => setTenor(tier.tenor)}
                          className={`cursor-pointer rounded-[12px] border py-2 text-xs font-medium transition-colors ${
                            tenor === tier.tenor
                              ? 'border-espresso bg-umber text-ivory'
                              : 'border-taupe bg-cream text-espresso hover:bg-sand/40'
                          }`}
                        >
                          {tier.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {error && (
                  <p className="rounded-[12px] border border-bronze/40 bg-sand/70 px-3 py-2 text-xs font-medium text-espresso">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn-gold-glow w-full cursor-pointer rounded-[14px] py-3 text-xs font-semibold tracking-wide text-espresso"
                >
                  {product.formSubmitLabel}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
