import { CheckCircle2, Eye, EyeOff } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useSimulation } from '../../context/SimulationContext'
import { DEPOSIT_TIER_CARDS, type ProductSpec } from '../../data/products'
import {
  calculateTimeDeposit,
  formatIDR,
  formatPercent,
  parseIDRInput,
  type DepositTenor,
} from '../../utils/finance'
import { KineticRevealText, type TextSegment } from '../motion/KineticRevealText'

interface AccountSimulationSectionProps {
  product: ProductSpec
}

function splitHeadingSegments(title: string): TextSegment[] {
  const trimmed = title.trim()
  const lastSpace = trimmed.lastIndexOf(' ')
  if (lastSpace === -1) {
    return [{ text: trimmed, accent: true }]
  }
  return [
    { text: trimmed.slice(0, lastSpace + 1) },
    { text: trimmed.slice(lastSpace + 1), accent: true },
  ]
}

/**
 * Reusable split panel for Product Detail pages inside the 97%-width rounded dark shell:
 * - Left: Validated Account Opening / Time Deposit Simulation Form
 * - Right: Dark "Informasi Saldo (Contoh)" / "Bilyet Deposito (Contoh)" with eye toggle & live receipt
 */
export function AccountSimulationSection({ product }: AccountSimulationSectionProps) {
  const { addApplication, latestByProduct } = useSimulation()
  const existingApp = latestByProduct(product.id)

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [depositRaw, setDepositRaw] = useState(formatIDR(product.defaultDeposit))
  const [tenor, setTenor] = useState<DepositTenor>(12)
  const [error, setError] = useState<string | null>(null)
  const [submittedRef, setSubmittedRef] = useState<string | null>(
    existingApp?.referenceCode ?? null,
  )
  const [balanceHidden, setBalanceHidden] = useState(false)

  const parsedDeposit = parseIDRInput(depositRaw)

  const previewAmount =
    product.id === 'deposito'
      ? existingApp
        ? calculateTimeDeposit(
            existingApp.initialDeposit,
            existingApp.tenorMonths ?? 12,
          ).totalAtMaturity
        : product.sampleBalanceAmount
      : existingApp
        ? existingApp.initialDeposit
        : product.sampleBalanceAmount

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!fullName.trim()) {
      setError(`Mohon isi ${product.nameLabel.toLowerCase()}.`)
      return
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Mohon isi alamat email yang valid.')
      return
    }
    if (product.phoneLabel && phone.replace(/\D/g, '').length < 9) {
      setError('Mohon isi nomor HP aktif (minimal 9 digit).')
      return
    }
    if (parsedDeposit < product.minDeposit) {
      setError(
        `Nominal minimal untuk ${product.name} adalah ${formatIDR(product.minDeposit)}.`,
      )
      return
    }

    setError(null)
    const record = addApplication({
      productId: product.id,
      productName: product.name,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim() || undefined,
      initialDeposit: parsedDeposit,
      tenorMonths: product.id === 'deposito' ? tenor : undefined,
    })
    setSubmittedRef(record.referenceCode)
  }

  return (
    <section id="simulasi" className="section-shell-dark py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Form Card */}
          <div className="rounded-[24px] border border-taupe bg-cream p-6 text-espresso shadow-lg sm:p-8 lg:col-span-7">
            <KineticRevealText
              as="h2"
              surface="light"
              segments={splitHeadingSegments(product.formTitle)}
              className="font-display text-2xl font-semibold text-espresso sm:text-3xl"
            />
            <p className="mt-2 rounded-[14px] bg-tint px-3.5 py-2 text-xs italic text-ink-muted lg:hidden">
              Contoh tampilan akademik, bukan pembukaan rekening sungguhan.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-espresso">
                    {product.nameLabel}
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={product.namePlaceholder}
                    className="mt-1.5 w-full rounded-[14px] border border-taupe bg-tint px-3.5 py-2.5 text-sm text-espresso placeholder:text-ink-muted/60 focus:border-gold focus:bg-white focus:outline-none"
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
                    className="mt-1.5 w-full rounded-[14px] border border-taupe bg-tint px-3.5 py-2.5 text-sm text-espresso placeholder:text-ink-muted/60 focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>

                {product.phoneLabel ? (
                  <div>
                    <label className="block text-xs font-medium text-espresso">
                      {product.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={product.phonePlaceholder}
                      className="mt-1.5 w-full rounded-[14px] border border-taupe bg-tint px-3.5 py-2.5 text-sm text-espresso placeholder:text-ink-muted/60 focus:border-gold focus:bg-white focus:outline-none"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-medium text-espresso">
                      Pilihan tenor & suku bunga
                    </label>
                    <select
                      value={tenor}
                      onChange={(e) => setTenor(Number(e.target.value) as DepositTenor)}
                      className="mt-1.5 w-full rounded-[14px] border border-taupe bg-tint px-3.5 py-2.5 text-sm text-espresso focus:border-gold focus:bg-white focus:outline-none"
                    >
                      {DEPOSIT_TIER_CARDS.map((tier) => (
                        <option key={tier.tenor} value={tier.tenor}>
                          {tier.label} · {tier.rateLabel} per tahun
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-espresso">
                    {product.depositLabel}
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={depositRaw}
                    onChange={(e) => {
                      const val = parseIDRInput(e.target.value)
                      setDepositRaw(val ? formatIDR(val) : '')
                    }}
                    placeholder={formatIDR(product.minDeposit)}
                    className="mt-1.5 w-full rounded-[14px] border border-taupe bg-tint px-3.5 py-2.5 text-sm text-espresso tabular-lining focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {error && (
                <p className="rounded-[14px] border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
                  {error}
                </p>
              )}

              {submittedRef && !error && (
                <div className="flex items-start gap-2.5 rounded-[14px] border border-gold/60 bg-ivory px-3.5 py-3 text-xs text-espresso">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                  <div>
                    <p className="font-semibold">
                      Simulasi tercatat ({submittedRef})
                    </p>
                    <p className="mt-0.5 text-ink-muted">
                      {existingApp
                        ? `Atas nama ${existingApp.fullName} · ${formatIDR(existingApp.initialDeposit)}. Kartu informasi di samping telah diperbarui.`
                        : 'Bukti simulasi akademik siap ditinjau.'}
                    </p>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="mt-2 w-full cursor-pointer rounded-[14px] bg-umber py-3 text-xs font-semibold tracking-wide text-ivory transition-colors hover:bg-espresso"
              >
                {product.formSubmitLabel}
              </button>
            </form>
          </div>

          {/* Right Dark Preview Card */}
          <div className="flex flex-col justify-between rounded-[24px] border border-dark-border bg-cocoa p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-ink-dark-muted">
                  {product.id === 'deposito'
                    ? 'Bilyet Deposito (Contoh)'
                    : 'Informasi Saldo (Contoh)'}
                </span>
                <span className="text-gold">
                  {existingApp ? `Ref: ${existingApp.referenceCode}` : 'Contoh tampilan'}
                </span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-semibold text-ivory">
                {product.sampleBalanceTitle}
              </h3>

              {existingApp && (
                <p className="mt-1 text-xs text-champagne">
                  Pemegang simulasi: {existingApp.fullName}
                </p>
              )}
            </div>

            <div className="my-8 border-y border-dark-border py-6">
              <p className="text-xs text-ink-dark-muted">
                {product.id === 'deposito'
                  ? 'Estimasi nilai saat jatuh tempo'
                  : product.id === 'giro'
                    ? 'Saldo operasional tersedia'
                    : 'Saldo tersedia'}
              </p>

              <div className="mt-2 flex items-center justify-between gap-4">
                <p
                  data-testid="balance-preview-value"
                  className="font-display text-3xl font-semibold text-ivory sm:text-4xl"
                >
                  {balanceHidden ? 'Rp ••••••••' : formatIDR(previewAmount)}
                </p>
                <button
                  type="button"
                  onClick={() => setBalanceHidden((prev) => !prev)}
                  aria-label={balanceHidden ? 'Tampilkan saldo' : 'Sembunyikan saldo'}
                  className="cursor-pointer rounded-[14px] border border-dark-border p-2.5 text-ink-dark-muted transition-colors hover:border-gold hover:text-gold"
                >
                  {balanceHidden ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-ivory">
                {product.id === 'deposito' && existingApp?.tenorMonths
                  ? `Tenor ${existingApp.tenorMonths} bulan · Suku bunga ${formatPercent(
                      calculateTimeDeposit(existingApp.initialDeposit, existingApp.tenorMonths)
                        .rate,
                    )} per tahun · Admin Rp0`
                  : product.sampleBalanceCaption}
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-ink-dark-muted">
                Data saldo di atas merupakan contoh tampilan simulasi akademik dan bukan data
                rekening sungguhan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
