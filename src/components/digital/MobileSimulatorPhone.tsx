import {
  ArrowLeft,
  ArrowsLeftRight,
  Backspace,
  BatteryFull,
  CellSignalFull,
  Check,
  CheckCircle,
  ClockCounterClockwise,
  Copy,
  Eye,
  EyeSlash,
  House,
  PlugCharging,
  QrCode,
  Receipt,
  Scan,
  ShieldCheck,
  WifiHigh,
  X,
} from '@phosphor-icons/react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { useState } from 'react'
import {
  BILLER_CATEGORIES,
  DESTINATION_BANKS,
  PREVIEW_ACCOUNT_HOLDER,
  PREVIEW_ACCOUNT_NUMBER,
  QRIS_MERCHANTS,
  SAMPLE_TRANSFER_PRESET,
  TOPUP_CATEGORIES,
  TRANSFER_METHODS,
  type BillerCategoryId,
  type DigitalServiceTab,
  type DigitalTransaction,
  type TopUpCategoryId,
  type TransferMethodId,
} from '../../data/digitalServices'
import {
  calculateTransferFee,
  detectTelcoOperator,
  estimatePlnKwh,
  formatCurrentTimestamp,
  generatePlnToken,
  generateReferenceCode,
  validateTransaction,
} from '../../utils/digitalSimulator'
import { formatIDR, parseIDRInput } from '../../utils/finance'
import { ZuveraMark } from '../brand/ZuveraLogo'
import { BILLER_ICON_MAP, TOPUP_ICON_MAP } from './digitalIcons'

export interface PendingTransactionDraft {
  service: 'qris' | 'transfer' | 'bayar' | 'topup'
  categoryLabel: string
  title: string
  subtitle: string
  targetDetail: string
  amount: number
  fee: number
  usesBiFastQuota?: boolean
  isPlnToken?: boolean
  note?: string
}

export interface MobileSimulatorPhoneProps {
  balance: number
  biFastQuota: number
  transactions: DigitalTransaction[]
  activeTab: DigitalServiceTab
  selectedBillerId: BillerCategoryId | null
  selectedTopUpId: TopUpCategoryId
  activeReceipt: DigitalTransaction | null
  onSelectTab: (tab: DigitalServiceTab) => void
  onSelectBiller: (id: BillerCategoryId | null) => void
  onSelectTopUp: (id: TopUpCategoryId) => void
  onOpenReceipt: (tx: DigitalTransaction | null) => void
  onCompleteTransaction: (tx: DigitalTransaction, usesBiFastQuota: boolean) => void
}

/** Deterministic decorative QR matrix for the Receive QRIS view. */
const QR_PATTERN = [
  '111111101011001111111',
  '100000100100101000001',
  '101110101110101011101',
  '101110100011001011101',
  '101110101001101011101',
  '100000100110001000001',
  '111111101010101111111',
  '000000001101000000000',
  '101101110010110101101',
  '010010001101001010010',
  '110110110110110110101',
  '001001001001001001010',
  '101110110101101110111',
  '000000001010010001001',
  '111111101101101011010',
  '100000100010010100101',
  '101110101101101110110',
  '101110100110010001001',
  '101110101001101011101',
  '100000100100101000010',
  '111111101011011101101',
]

export function MobileSimulatorPhone({
  balance,
  biFastQuota,
  transactions,
  activeTab,
  selectedBillerId,
  selectedTopUpId,
  activeReceipt,
  onSelectTab,
  onSelectBiller,
  onSelectTopUp,
  onOpenReceipt,
  onCompleteTransaction,
}: MobileSimulatorPhoneProps) {
  const prefersReducedMotion = useReducedMotion()
  const [hideBalance, setHideBalance] = useState(false)

  // QRIS state
  const [qrisMode, setQrisMode] = useState<'scan' | 'receive'>('scan')
  const [qrisMerchantId, setQrisMerchantId] = useState<string>(QRIS_MERCHANTS[0].id)
  const [qrisAmountInput, setQrisAmountInput] = useState<string>(
    String(QRIS_MERCHANTS[0].defaultAmount),
  )

  // Transfer state
  const [transferMethod, setTransferMethod] = useState<TransferMethodId>('bifast')
  const [transferBank, setTransferBank] = useState<string>(DESTINATION_BANKS[1])
  const [transferAccount, setTransferAccount] = useState<string>('')
  const [transferRecipient, setTransferRecipient] = useState<string>('')
  const [transferAmountInput, setTransferAmountInput] = useState<string>('')
  const [transferNote, setTransferNote] = useState<string>('')

  // Bayar / VA state
  const [billerProvider, setBillerProvider] = useState<string>('')
  const [billerTargetId, setBillerTargetId] = useState<string>('')
  const [billerInquired, setBillerInquired] = useState<boolean>(false)

  // Top-Up state
  const [topUpProviderId, setTopUpProviderId] = useState<string>('')
  const [topUpTarget, setTopUpTarget] = useState<string>('')
  const [topUpNominal, setTopUpNominal] = useState<number>(100_000)
  const [topUpPackageId, setTopUpPackageId] = useState<string>(
    TOPUP_CATEGORIES[3].packages?.[1].id ?? 'data-25gb',
  )

  // Shared form error, PIN sheet & copy feedback
  const [formError, setFormError] = useState<string | null>(null)
  const [pendingTx, setPendingTx] = useState<PendingTransactionDraft | null>(null)
  const [pinDigits, setPinDigits] = useState<string>('')
  const [copiedToken, setCopiedToken] = useState<boolean>(false)
  const [copiedAccount, setCopiedAccount] = useState<boolean>(false)

  const currentMerchant =
    QRIS_MERCHANTS.find((m) => m.id === qrisMerchantId) ?? QRIS_MERCHANTS[0]
  const currentBiller = selectedBillerId
    ? BILLER_CATEGORIES.find((b) => b.id === selectedBillerId) ?? null
    : null
  const currentTopUp =
    TOPUP_CATEGORIES.find((t) => t.id === selectedTopUpId) ?? TOPUP_CATEGORIES[0]

  const effectiveBillerProvider =
    currentBiller && currentBiller.providers.includes(billerProvider)
      ? billerProvider
      : (currentBiller?.providers[0] ?? '')

  const effectiveTopUpProviderId =
    currentTopUp.providers.some((p) => p.id === topUpProviderId)
      ? topUpProviderId
      : (currentTopUp.providers[0]?.id ?? '')

  const activeTopUpProvider =
    currentTopUp.providers.find((p) => p.id === effectiveTopUpProviderId) ??
    currentTopUp.providers[0]

  const clearErrorsAndNavigate = (tab: DigitalServiceTab) => {
    setFormError(null)
    onOpenReceipt(null)
    onSelectTab(tab)
  }

  const openPinForDraft = (draft: PendingTransactionDraft, minAmount = 10_000) => {
    const err = validateTransaction(balance, draft.amount, draft.fee, minAmount)
    if (err) {
      setFormError(err)
      return
    }
    setFormError(null)
    setPinDigits('')
    setPendingTx(draft)
  }

  const finalizePendingTx = () => {
    if (!pendingTx) return
    const plnToken = pendingTx.isPlnToken ? generatePlnToken() : undefined
    const plnKwh = pendingTx.isPlnToken ? estimatePlnKwh(pendingTx.amount) : undefined

    const completed: DigitalTransaction = {
      id: `tx-${Date.now()}`,
      refCode: generateReferenceCode('ZVR'),
      timestamp: formatCurrentTimestamp(),
      service: pendingTx.service,
      categoryLabel: pendingTx.categoryLabel,
      title: pendingTx.title,
      subtitle: pendingTx.subtitle,
      targetDetail: pendingTx.targetDetail,
      amount: pendingTx.amount,
      fee: pendingTx.fee,
      total: pendingTx.amount + pendingTx.fee,
      plnToken,
      plnKwh,
      note: pendingTx.note,
    }

    onCompleteTransaction(completed, Boolean(pendingTx.usesBiFastQuota))
    setPendingTx(null)
    setPinDigits('')
    onOpenReceipt(completed)
  }

  const handlePinKey = (digit: string) => {
    if (!pendingTx) return
    if (digit === 'back') {
      setPinDigits((prev) => prev.slice(0, -1))
      return
    }
    if (pinDigits.length >= 6) return
    const next = `${pinDigits}${digit}`
    setPinDigits(next)
    if (next.length === 6) {
      finalizePendingTx()
    }
  }

  // --- Handlers per service ---
  const handleSelectMerchant = (merchantId: string) => {
    const m = QRIS_MERCHANTS.find((item) => item.id === merchantId) ?? QRIS_MERCHANTS[0]
    setQrisMerchantId(m.id)
    setQrisAmountInput(String(m.defaultAmount))
    setFormError(null)
  }

  const handleQrisSubmit = () => {
    const amount = parseIDRInput(qrisAmountInput)
    openPinForDraft(
      {
        service: 'qris',
        categoryLabel: currentMerchant.currency === 'SGD' ? 'QRIS Cross-Border' : 'QRIS Domestik',
        title: currentMerchant.name,
        subtitle: currentMerchant.category,
        targetDetail: currentMerchant.crossBorderLabel
          ? `${currentMerchant.city} · ${currentMerchant.crossBorderLabel}`
          : `${currentMerchant.city} · NMID ID10248819201`,
        amount,
        fee: 0,
      },
      1_000,
    )
  }

  const handleFillSampleTransfer = () => {
    setFormError(null)
    if (transferMethod === 'sesama') {
      setTransferAccount(SAMPLE_TRANSFER_PRESET.sesamaAccount)
      setTransferRecipient(SAMPLE_TRANSFER_PRESET.sesamaRecipient)
      setTransferAmountInput(String(SAMPLE_TRANSFER_PRESET.defaultAmount))
    } else if (transferMethod === 'rtgs') {
      setTransferBank(SAMPLE_TRANSFER_PRESET.otherBank)
      setTransferAccount(SAMPLE_TRANSFER_PRESET.otherAccount)
      setTransferRecipient(SAMPLE_TRANSFER_PRESET.otherRecipient)
      setTransferAmountInput('100000000')
    } else {
      setTransferBank(SAMPLE_TRANSFER_PRESET.otherBank)
      setTransferAccount(SAMPLE_TRANSFER_PRESET.otherAccount)
      setTransferRecipient(SAMPLE_TRANSFER_PRESET.otherRecipient)
      setTransferAmountInput(String(SAMPLE_TRANSFER_PRESET.defaultAmount))
    }
    setTransferNote('Pembayaran invoice bulanan')
  }

  const transferFeeCalc = calculateTransferFee(transferMethod, biFastQuota)
  const activeTransferMethodSpec =
    TRANSFER_METHODS.find((m) => m.id === transferMethod) ?? TRANSFER_METHODS[1]

  const handleTransferSubmit = () => {
    const cleanAccount = transferAccount.trim()
    if (cleanAccount.length < 6) {
      setFormError('Masukkan nomor rekening tujuan minimal 6 digit atau klik Isi Contoh.')
      return
    }
    const amount = parseIDRInput(transferAmountInput)
    const recipientName =
      transferRecipient.trim() ||
      (transferMethod === 'sesama'
        ? SAMPLE_TRANSFER_PRESET.sesamaRecipient
        : SAMPLE_TRANSFER_PRESET.otherRecipient)
    const bankLabel = transferMethod === 'sesama' ? 'ZUVÉRA BANK' : transferBank

    openPinForDraft(
      {
        service: 'transfer',
        categoryLabel: `Transfer ${activeTransferMethodSpec.name}`,
        title: recipientName,
        subtitle: bankLabel,
        targetDetail: `${bankLabel} · ${cleanAccount}`,
        amount,
        fee: transferFeeCalc.fee,
        usesBiFastQuota: transferFeeCalc.usesFreeQuota,
        note: transferNote.trim() || undefined,
      },
      activeTransferMethodSpec.minAmount,
    )
  }

  const handlePickBillerCategory = (id: BillerCategoryId) => {
    const spec = BILLER_CATEGORIES.find((b) => b.id === id)
    onSelectBiller(id)
    setBillerProvider(spec?.providers[0] ?? '')
    setBillerTargetId('')
    setBillerInquired(false)
    setFormError(null)
  }

  const handleBillerInquiry = () => {
    if (!currentBiller) return
    if (billerTargetId.trim().length < 5) {
      setFormError(`Masukkan ${currentBiller.inputLabel} atau klik Isi Contoh.`)
      return
    }
    setFormError(null)
    setBillerInquired(true)
  }

  const handleBillerPay = () => {
    if (!currentBiller) return
    openPinForDraft(
      {
        service: 'bayar',
        categoryLabel: `Bayar ${currentBiller.shortLabel}`,
        title: effectiveBillerProvider,
        subtitle: currentBiller.sampleCustomerName,
        targetDetail: `${billerTargetId.trim()} · ${currentBiller.samplePeriod}`,
        amount: currentBiller.sampleAmount,
        fee: currentBiller.adminFee,
      },
      1_000,
    )
  }

  const handleTopUpCategoryChange = (id: TopUpCategoryId) => {
    const spec = TOPUP_CATEGORIES.find((t) => t.id === id) ?? TOPUP_CATEGORIES[0]
    onSelectTopUp(id)
    setTopUpProviderId(spec.providers[0]?.id ?? '')
    setTopUpTarget('')
    if (spec.nominals && spec.nominals.length > 0) {
      setTopUpNominal(spec.nominals[Math.min(2, spec.nominals.length - 1)])
    }
    setFormError(null)
  }

  const handleTopUpTargetChange = (value: string) => {
    setTopUpTarget(value)
    if (currentTopUp.id === 'pulsa' || currentTopUp.id === 'paket-data') {
      if (value.replace(/\D/g, '').length >= 4) {
        setTopUpProviderId(detectTelcoOperator(value))
      }
    }
  }

  const handleTopUpSubmit = () => {
    const target = topUpTarget.trim()
    if (target.length < 6) {
      setFormError(`Masukkan ${currentTopUp.inputLabel} atau klik Isi Contoh.`)
      return
    }

    if (currentTopUp.id === 'paket-data') {
      const pkg =
        currentTopUp.packages?.find((p) => p.id === topUpPackageId) ?? currentTopUp.packages?.[0]
      if (!pkg) return
      openPinForDraft(
        {
          service: 'topup',
          categoryLabel: 'Top-Up Paket Data',
          title: `${activeTopUpProvider?.name ?? 'Seluler'} · ${pkg.label}`,
          subtitle: pkg.detail,
          targetDetail: target,
          amount: pkg.price,
          fee: currentTopUp.adminFee,
        },
        1_000,
      )
      return
    }

    const isPln = currentTopUp.id === 'pln-prabayar'
    const fee =
      currentTopUp.id === 'ewallet' &&
      (effectiveTopUpProviderId === 'dana' || effectiveTopUpProviderId === 'shopeepay') &&
      topUpNominal >= 100_000
        ? 0
        : currentTopUp.adminFee

    openPinForDraft(
      {
        service: 'topup',
        categoryLabel: `Top-Up ${currentTopUp.shortLabel}`,
        title: `${activeTopUpProvider?.name ?? currentTopUp.label} · ${formatIDR(topUpNominal)}`,
        subtitle: currentTopUp.sampleHolderName,
        targetDetail: `${currentTopUp.inputLabel}: ${target}`,
        amount: topUpNominal,
        fee,
        isPlnToken: isPln,
      },
      1_000,
    )
  }

  const handleCopyToken = (token: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(token)
    }
    setCopiedToken(true)
    window.setTimeout(() => setCopiedToken(false), 1800)
  }

  const handleCopyAccountNumber = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(PREVIEW_ACCOUNT_NUMBER.replace(/\s+/g, ''))
    }
    setCopiedAccount(true)
    window.setTimeout(() => setCopiedAccount(false), 1600)
  }

  const getTransactionServiceIcon = (service: DigitalTransaction['service']) => {
    switch (service) {
      case 'qris':
        return QrCode
      case 'transfer':
        return ArrowsLeftRight
      case 'bayar':
        return Receipt
      case 'topup':
        return PlugCharging
    }
  }

  const screenTitleMap: Record<DigitalServiceTab, string> = {
    home: 'ZUVÉRA Mobile',
    qris: 'QRIS',
    transfer: 'Transfer Dana',
    bayar: currentBiller ? currentBiller.shortLabel : 'Bayar & Virtual Account',
    topup: 'Top-Up Instan',
    mutasi: 'Mutasi Rekening',
  }

  return (
    <div className="relative mx-auto w-full max-w-[396px] select-none">
      {/* Precision Anodized Hardware Side Buttons (Action, Volume Up/Down, Power) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[3px] top-28 h-7 w-[3px] rounded-l-[2px] bg-gradient-to-b from-champagne/70 via-[#4A362A] to-gold/35 shadow-xs"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[3px] top-40 h-13 w-[3px] rounded-l-[2px] bg-gradient-to-b from-champagne/65 via-[#4A362A] to-gold/30 shadow-xs"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[3px] top-56 h-13 w-[3px] rounded-l-[2px] bg-gradient-to-b from-champagne/65 via-[#4A362A] to-gold/30 shadow-xs"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[3px] top-44 h-20 w-[3px] rounded-r-[2px] bg-gradient-to-b from-champagne/70 via-[#4A362A] to-gold/35 shadow-xs"
      />

      {/* Multi-Layer Brushed Espresso-Titanium Chassis + Champagne Metallic Chamfer */}
      <div
        className="rounded-[48px] p-[2.5px]"
        style={{
          background:
            'linear-gradient(155deg, rgba(235,204,154,0.72) 0%, rgba(112,84,59,0.55) 36%, rgba(44,30,23,0.92) 72%, rgba(194,161,108,0.5) 100%)',
          boxShadow:
            '0 38px 72px -20px rgba(24,15,11,0.62), 0 14px 28px -12px rgba(30,20,16,0.42)',
        }}
      >
        <div
          className="relative rounded-[45.5px] bg-gradient-to-b from-[#2B1E17] via-[#17100C] to-[#0D0806] p-[8.5px]"
          style={{
            boxShadow: 'inset 0 1px 1px rgba(245,223,175,0.28), inset 0 -1px 2px rgba(0,0,0,0.8)',
          }}
        >
          {/* Top Earpiece Speaker Micro-Slit */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[4px] z-30 h-[2.5px] w-13 -translate-x-1/2 rounded-full bg-[#060403] ring-1 ring-ivory/10"
          />

          {/* Obsidian Glass Inner Display Panel */}
          <div className="relative flex h-[748px] flex-col overflow-hidden rounded-[37px] bg-espresso text-espresso ring-1 ring-black/80">
            {/* Subtle Ceramic-Shield Diagonal Specular Glass Sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-30 h-56 opacity-45"
              style={{
                background:
                  'linear-gradient(125deg, rgba(255,248,236,0.09) 0%, rgba(255,248,236,0.02) 34%, rgba(255,248,236,0) 60%)',
              }}
            />

            {/* iOS Status Bar & Optical Dynamic Island */}
            <div className="relative z-20 grid shrink-0 grid-cols-[1fr_auto_1fr] items-center bg-espresso px-6 pb-2.5 pt-3 text-[11px] font-semibold text-ivory">
              <span className="justify-self-start pl-0.5 tabular-lining tracking-tight">09:41</span>
              <div
                aria-hidden="true"
                className="flex h-[24px] w-[102px] items-center justify-between justify-self-center rounded-full bg-[#060403] px-2.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)] ring-1 ring-ivory/10"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#151118] ring-1 ring-ivory/10" />
                <span className="relative flex h-3 w-3 items-center justify-center rounded-full bg-[#0F1523] ring-1 ring-ivory/15">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#243B6B]" />
                  <span className="absolute right-[2.5px] top-[2.5px] h-[2.5px] w-[2.5px] rounded-full bg-sky-200/75" />
                </span>
              </div>
              <span className="flex items-center gap-1.5 justify-self-end pr-0.5 text-ivory/95">
                <CellSignalFull size={13} weight="fill" />
                <WifiHigh size={13} weight="bold" />
                <BatteryFull size={16} weight="fill" className="text-champagne" />
              </span>
            </div>

          {/* App Top Bar (for inner screens & receipt) */}
          {(activeTab !== 'home' || activeReceipt) && (
            <div className="z-20 flex shrink-0 items-center justify-between border-b border-dark-border bg-espresso px-4 py-3 text-ivory">
              <button
                type="button"
                onClick={() => {
                  setFormError(null)
                  if (activeReceipt) {
                    onOpenReceipt(null)
                    return
                  }
                  if (activeTab === 'bayar' && currentBiller) {
                    onSelectBiller(null)
                    setBillerInquired(false)
                    return
                  }
                  onSelectTab('home')
                }}
                aria-label="Kembali"
                className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-champagne transition-colors hover:text-ivory"
              >
                <ArrowLeft size={16} weight="bold" />
                <span>Kembali</span>
              </button>
              <span className="font-display text-sm font-semibold tracking-tight text-ivory">
                {activeReceipt ? 'Bukti Transaksi' : screenTitleMap[activeTab]}
              </span>
              <span className="w-14" aria-hidden="true" />
            </div>
          )}

          {/* Main Scrollable Phone Body */}
          <div className="phone-scroll relative flex-1 overflow-y-auto overscroll-contain bg-ivory">
            <AnimatePresence mode="wait">
              {activeReceipt ? (
                /* ================= E-RECEIPT VIEW ================= */
                <m.div
                  key={`receipt-${activeReceipt.id}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="p-4"
                >
                  <div className="relative overflow-hidden rounded-[14px] border border-taupe bg-cream p-5 shadow-xs">
                    {/* Institutional Watermark Crest Header */}
                    <div className="flex items-center justify-between border-b border-taupe/70 pb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-bronze">
                      <span className="inline-flex items-center gap-1.5">
                        <ZuveraMark variant="light" className="h-4 w-4" />
                        <span>ZUVÉRA BANK</span>
                      </span>
                      <span>RESI DIGITAL SAH</span>
                    </div>

                    <div className="mt-4 flex flex-col items-center pb-4 text-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/45 bg-sand/75 ring-4 ring-sand/35">
                        <CheckCircle size={28} weight="duotone" className="text-bronze" />
                      </div>
                      <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-bronze">
                        Transaksi Berhasil
                      </p>
                      <p
                        data-testid="receipt-total"
                        className="mt-1 font-display text-2xl font-semibold text-espresso tabular-lining"
                      >
                        {formatIDR(activeReceipt.total)}
                      </p>
                      <p className="mt-0.5 text-[11px] text-ink-muted">{activeReceipt.timestamp}</p>
                    </div>

                    {/* Perforated Ticket Divider */}
                    <div aria-hidden="true" className="relative -mx-5 my-1 flex items-center">
                      <span className="h-4 w-2.5 rounded-r-full border-y border-r border-taupe bg-ivory" />
                      <span className="flex-1 border-t border-dashed border-taupe" />
                      <span className="h-4 w-2.5 rounded-l-full border-y border-l border-taupe bg-ivory" />
                    </div>

                    {activeReceipt.plnToken && (
                      <div className="mt-4 rounded-[8px] border border-gold/50 bg-espresso p-3.5 text-center text-ivory">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-champagne">
                          20 Digit Token Listrik (Stroom)
                        </p>
                        <p
                          data-testid="receipt-pln-token"
                          className="mt-1.5 font-display text-base font-semibold tracking-[0.12em] text-ivory tabular-lining"
                        >
                          {activeReceipt.plnToken}
                        </p>
                        <div className="mt-2 flex items-center justify-center gap-3 text-[11px] text-ink-dark-muted">
                          {activeReceipt.plnKwh && <span>Estimasi {activeReceipt.plnKwh}</span>}
                          <button
                            type="button"
                            onClick={() => handleCopyToken(activeReceipt.plnToken ?? '')}
                            className="inline-flex cursor-pointer items-center gap-1 font-semibold text-champagne hover:text-ivory"
                          >
                            {copiedToken ? <Check size={13} /> : <Copy size={13} />}
                            <span>{copiedToken ? 'Tersalin' : 'Salin'}</span>
                          </button>
                        </div>
                      </div>
                    )}

                    <dl className="mt-4 space-y-2.5 text-[12.5px]">
                      <div className="flex justify-between gap-3">
                        <dt className="text-ink-muted">No. Referensi</dt>
                        <dd className="text-right font-semibold text-espresso tabular-lining">
                          {activeReceipt.refCode}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-ink-muted">Layanan</dt>
                        <dd className="text-right font-medium text-espresso">
                          {activeReceipt.categoryLabel}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-ink-muted">Tujuan</dt>
                        <dd className="text-right font-semibold text-espresso">
                          {activeReceipt.title}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-ink-muted">Rincian</dt>
                        <dd className="text-right text-ink-muted">{activeReceipt.targetDetail}</dd>
                      </div>
                      {activeReceipt.note && (
                        <div className="flex justify-between gap-3">
                          <dt className="text-ink-muted">Catatan</dt>
                          <dd className="text-right text-espresso">{activeReceipt.note}</dd>
                        </div>
                      )}
                      <div className="flex justify-between gap-3 border-t border-taupe pt-2.5">
                        <dt className="text-ink-muted">Nominal</dt>
                        <dd className="text-right font-medium text-espresso tabular-lining">
                          {formatIDR(activeReceipt.amount)}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-ink-muted">Biaya Admin</dt>
                        <dd className="text-right font-medium text-espresso tabular-lining">
                          {formatIDR(activeReceipt.fee)}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3 border-t border-taupe pt-2.5 font-semibold">
                        <dt className="text-espresso">Total Debet</dt>
                        <dd className="text-right text-espresso tabular-lining">
                          {formatIDR(activeReceipt.total)}
                        </dd>
                      </div>
                    </dl>

                    <button
                      type="button"
                      onClick={() => {
                        onOpenReceipt(null)
                        onSelectTab('home')
                      }}
                      className="mt-5 w-full cursor-pointer rounded-[8px] bg-umber py-2.5 text-xs font-semibold text-ivory transition-colors hover:bg-espresso"
                    >
                      Kembali ke Beranda
                    </button>
                  </div>
                </m.div>
              ) : activeTab === 'home' ? (
                /* ================= PHONE HOME ================= */
                <m.div
                  key="tab-home"
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="pb-3"
                >
                  {/* Layered Espresso Crown + Overlapping Metallic ZUVÉRA Savings Card */}
                  <div className="relative px-4 pt-2">
                    {/* Deep Espresso Backdrop Half-Crown (bridges header smoothly into ivory) */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[132px] rounded-b-[22px] bg-espresso"
                      style={{
                        boxShadow: '0 10px 24px -14px rgba(30,20,16,0.55)',
                      }}
                    />

                    <div className="relative z-10 flex items-center justify-between text-ivory">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-[8px] border border-gold/35 bg-cocoa/90 shadow-xs">
                          <ZuveraMark variant="dark" className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-[10.5px] tracking-wide text-ink-dark-muted">
                            Selamat datang,
                          </p>
                          <p className="font-display text-[13.5px] font-semibold tracking-tight text-ivory">
                            {PREVIEW_ACCOUNT_HOLDER}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-[6px] border border-gold/30 bg-cocoa/80 px-2 py-1 text-[10.5px] font-medium text-champagne">
                        <ShieldCheck size={13} weight="duotone" />
                        <span>Dijamin LPS</span>
                      </span>
                    </div>

                    {/* Signature Metallic Account Card with EMV Chip, NFC & Songket Foil */}
                    <div
                      className="relative z-10 mt-3.5 overflow-hidden rounded-[16px] border border-gold/45 p-4 text-ivory"
                      style={{
                        backgroundImage:
                          'radial-gradient(circle at 88% 14%, rgba(229,193,138,0.24) 0%, rgba(229,193,138,0) 48%), linear-gradient(135deg, #322219 0%, #1B120E 56%, #110B08 100%)',
                        boxShadow:
                          '0 18px 32px -14px rgba(30,20,16,0.68), inset 0 1px 0 rgba(245,223,175,0.42)',
                      }}
                    >
                      {/* Songket Heritage Gold Foil Watermark */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-28"
                        style={{
                          WebkitMaskImage: "url('/images/card-songket-foil.svg?v=20261211')",
                          maskImage: "url('/images/card-songket-foil.svg?v=20261211')",
                          WebkitMaskSize: '122% 100%',
                          maskSize: '122% 100%',
                          WebkitMaskPosition: 'right center',
                          maskPosition: 'right center',
                          WebkitMaskRepeat: 'no-repeat',
                          maskRepeat: 'no-repeat',
                          background:
                            'linear-gradient(135deg, #F5DFAF 0%, #C2A16C 58%, #806044 100%)',
                        }}
                      />

                      <div className="relative z-10 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {/* Miniature Anodized Gold EMV Chip */}
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 26 20"
                            className="h-[17px] w-[22px] shrink-0"
                          >
                            <defs>
                              <linearGradient id="phoneEmvGold" x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0%" stopColor="#F4DFB4" />
                                <stop offset="52%" stopColor="#C8A56E" />
                                <stop offset="100%" stopColor="#8E6B3E" />
                              </linearGradient>
                            </defs>
                            <rect
                              x="0.5"
                              y="0.5"
                              width="25"
                              height="19"
                              rx="3.5"
                              fill="url(#phoneEmvGold)"
                              stroke="#FCEAC7"
                              strokeOpacity="0.55"
                            />
                            <path
                              d="M9 1v18M17 1v18M1 7h8M17 7h8M1 13h8M17 13h8"
                              stroke="#5A4024"
                              strokeOpacity="0.55"
                              strokeWidth="0.9"
                            />
                          </svg>
                          <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-champagne">
                            ZUVÉRA Savings
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {/* Contactless NFC Wave Glyph */}
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 16 16"
                            fill="none"
                            className="h-3.5 w-3.5 text-champagne/75"
                          >
                            <path
                              d="M4.5 10.5a3.5 3.5 0 0 0 0-5M7 12a5.8 5.8 0 0 0 0-8M9.5 13.5a8.2 8.2 0 0 0 0-11"
                              stroke="currentColor"
                              strokeWidth="1.35"
                              strokeLinecap="round"
                            />
                          </svg>
                          <button
                            type="button"
                            onClick={() => setHideBalance((prev) => !prev)}
                            aria-label={hideBalance ? 'Tampilkan saldo' : 'Sembunyikan saldo'}
                            className="cursor-pointer rounded-[6px] p-1 text-ink-dark-muted transition-colors hover:bg-ivory/10 hover:text-champagne"
                          >
                            {hideBalance ? <EyeSlash size={15} /> : <Eye size={15} />}
                          </button>
                        </div>
                      </div>

                      <p className="relative z-10 mt-2.5 text-[10px] font-medium uppercase tracking-[0.12em] text-ink-dark-muted">
                        Saldo Efektif Tersedia
                      </p>
                      <p
                        data-testid="phone-balance"
                        className="relative z-10 mt-0.5 font-display text-[25px] font-semibold leading-tight text-ivory tabular-lining"
                      >
                        {hideBalance ? 'Rp ••••••••' : formatIDR(balance)}
                      </p>

                      <div className="relative z-10 mt-3 flex items-center justify-between border-t border-ivory/12 pt-2.5 text-[11px]">
                        <button
                          type="button"
                          onClick={handleCopyAccountNumber}
                          className="inline-flex cursor-pointer items-center gap-1.5 text-ivory/85 tabular-lining tracking-wider transition-colors hover:text-champagne"
                          title="Salin nomor rekening"
                        >
                          <span>{PREVIEW_ACCOUNT_NUMBER}</span>
                          {copiedAccount ? (
                            <Check size={12} className="text-champagne" />
                          ) : (
                            <Copy size={12} className="text-ink-dark-muted" />
                          )}
                        </button>
                        <span className="rounded-[5px] border border-gold/35 bg-espresso/80 px-2 py-0.5 text-[10.5px] font-semibold text-champagne tabular-lining">
                          BI-FAST Gratis: {biFastQuota}×
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 4 Primary Service Tiles + Quick Billers + Clean 2-Row Recent Activity */}
                  <div className="px-4 pt-3.5">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-bronze">
                      Layanan Utama
                    </p>
                    <div className="mt-2 grid grid-cols-4 gap-2">
                      {(
                        [
                          { id: 'qris', label: 'QRIS', Icon: QrCode },
                          { id: 'transfer', label: 'Transfer', Icon: ArrowsLeftRight },
                          { id: 'bayar', label: 'Bayar / VA', Icon: Receipt },
                          { id: 'topup', label: 'Top-Up', Icon: PlugCharging },
                        ] as const
                      ).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => clearErrorsAndNavigate(item.id)}
                          className="group flex cursor-pointer flex-col items-center justify-center rounded-[12px] border border-taupe bg-cream px-1.5 py-2.5 text-center shadow-[0_2px_6px_rgba(30,20,16,0.04)] transition-all hover:-translate-y-0.5 hover:border-gold hover:bg-sand/45"
                        >
                          <span className="flex h-9 w-9 items-center justify-center rounded-[9px] border border-gold/35 bg-gradient-to-b from-[#2E1F18] to-[#19100C] text-champagne shadow-[inset_0_1px_0_rgba(245,223,175,0.25)] transition-colors group-hover:from-gold group-hover:to-champagne group-hover:text-espresso">
                            <item.Icon size={19} weight="duotone" />
                          </span>
                          <span className="mt-1.5 text-[11px] font-semibold leading-tight text-espresso">
                            {item.label}
                          </span>
                        </button>
                      ))}
                    </div>

                    {/* Quick Shortcuts to Popular Billers */}
                    <div className="mt-4">
                      <div className="flex items-center justify-between">
                        <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-bronze">
                          Bayar &amp; Isi Cepat
                        </p>
                        <button
                          type="button"
                          onClick={() => clearErrorsAndNavigate('bayar')}
                          className="cursor-pointer text-[11px] font-semibold text-bronze hover:text-espresso"
                        >
                          Lihat 11 Layanan
                        </button>
                      </div>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {(
                          [
                            {
                              label: 'Token PLN',
                              action: () => {
                                handleTopUpCategoryChange('pln-prabayar')
                                clearErrorsAndNavigate('topup')
                              },
                              Icon: TOPUP_ICON_MAP['pln-prabayar'],
                            },
                            {
                              label: 'E-Wallet',
                              action: () => {
                                handleTopUpCategoryChange('ewallet')
                                clearErrorsAndNavigate('topup')
                              },
                              Icon: TOPUP_ICON_MAP.ewallet,
                            },
                            {
                              label: 'BPJS',
                              action: () => {
                                handlePickBillerCategory('bpjs')
                                clearErrorsAndNavigate('bayar')
                              },
                              Icon: BILLER_ICON_MAP.bpjs,
                            },
                            {
                              label: 'Internet & TV',
                              action: () => {
                                handlePickBillerCategory('internet-tv')
                                clearErrorsAndNavigate('bayar')
                              },
                              Icon: BILLER_ICON_MAP['internet-tv'],
                            },
                          ] as const
                        ).map((quick) => (
                          <button
                            key={quick.label}
                            type="button"
                            onClick={quick.action}
                            className="group flex cursor-pointer items-center gap-2.5 rounded-[10px] border border-taupe bg-cream px-3 py-2 text-left transition-colors hover:border-gold hover:bg-sand/45"
                          >
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] border border-taupe/80 bg-sand/65 text-bronze transition-colors group-hover:border-gold/50 group-hover:bg-espresso group-hover:text-champagne">
                              <quick.Icon size={15} weight="duotone" />
                            </span>
                            <span className="text-[12px] font-medium text-espresso">
                              {quick.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Recent Activity Preview (2 crisp unclipped rows with service avatars) */}
                    <div className="mt-4">
                      <div className="flex items-center justify-between">
                        <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-bronze">
                          Mutasi Terakhir
                        </p>
                        <button
                          type="button"
                          onClick={() => clearErrorsAndNavigate('mutasi')}
                          className="cursor-pointer text-[11px] font-semibold text-bronze hover:text-espresso"
                        >
                          Semua ({transactions.length})
                        </button>
                      </div>
                      <div className="mt-2 divide-y divide-taupe/70 overflow-hidden rounded-[10px] border border-taupe bg-cream">
                        {transactions.slice(0, 2).map((tx) => {
                          const TxIcon = getTransactionServiceIcon(tx.service)
                          return (
                            <button
                              key={tx.id}
                              type="button"
                              onClick={() => onOpenReceipt(tx)}
                              className="flex w-full cursor-pointer items-center justify-between gap-2.5 px-3 py-2.5 text-left transition-colors hover:bg-sand/45"
                            >
                              <div className="flex min-w-0 items-center gap-2.5">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-taupe/80 bg-sand/60 text-bronze">
                                  <TxIcon size={16} weight="duotone" />
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate text-[12px] font-semibold text-espresso">
                                    {tx.title}
                                  </p>
                                  <p className="truncate text-[10.5px] text-ink-muted">
                                    {tx.categoryLabel}
                                  </p>
                                </div>
                              </div>
                              <span className="shrink-0 text-[12px] font-semibold text-espresso tabular-lining">
                                -{formatIDR(tx.total)}
                              </span>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </m.div>
              ) : activeTab === 'qris' ? (
                /* ================= 1. QRIS SCREEN ================= */
                <m.div
                  key="tab-qris"
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="p-4"
                >
                  <div className="grid grid-cols-2 gap-1.5 rounded-[8px] border border-taupe bg-sand/50 p-1">
                    <button
                      type="button"
                      onClick={() => {
                        setQrisMode('scan')
                        setFormError(null)
                      }}
                      className={`cursor-pointer rounded-[6px] py-2 text-xs font-semibold transition-colors ${
                        qrisMode === 'scan'
                          ? 'bg-espresso text-ivory'
                          : 'text-ink-muted hover:text-espresso'
                      }`}
                    >
                      Scan QRIS
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setQrisMode('receive')
                        setFormError(null)
                      }}
                      className={`cursor-pointer rounded-[6px] py-2 text-xs font-semibold transition-colors ${
                        qrisMode === 'receive'
                          ? 'bg-espresso text-ivory'
                          : 'text-ink-muted hover:text-espresso'
                      }`}
                    >
                      QR Terima Dana
                    </button>
                  </div>

                  {qrisMode === 'scan' ? (
                    <div className="mt-4 space-y-3.5">
                      {/* Optical Camera Viewfinder with Laser Reticle & Gold Corner Brackets */}
                      <div className="relative overflow-hidden rounded-[14px] border border-gold/45 bg-espresso p-4 text-ivory shadow-sm">
                        <div className="flex items-center justify-between text-[11px] text-champagne">
                          <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.14em]">
                            <Scan size={14} weight="duotone" />
                            <span>
                              {currentMerchant.currency === 'SGD'
                                ? 'QRIS Cross-Border'
                                : 'QRIS Terdeteksi'}
                            </span>
                          </span>
                          <span className="rounded-[4px] border border-gold/35 bg-cocoa px-1.5 py-0.5 text-[10px] font-semibold">
                            MDR 0%
                          </span>
                        </div>

                        <div
                          className="relative my-3 overflow-hidden rounded-[10px] border border-gold/25 bg-[#120B08] p-4"
                          style={{
                            backgroundImage:
                              'linear-gradient(rgba(229,193,138,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(229,193,138,0.05) 1px, transparent 1px)',
                            backgroundSize: '18px 18px',
                          }}
                        >
                          {/* Animated Optical Laser Scan Sweep */}
                          <div
                            aria-hidden="true"
                            className="animate-qris-sweep pointer-events-none absolute inset-x-4 top-3 h-[1.5px] bg-gradient-to-r from-transparent via-champagne to-transparent shadow-[0_0_10px_rgba(229,193,138,0.8)]"
                          />

                          {/* Corner Scanner Brackets */}
                          <span aria-hidden="true" className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 border-l-2 border-t-2 border-champagne" />
                          <span aria-hidden="true" className="pointer-events-none absolute right-2.5 top-2.5 h-3.5 w-3.5 border-r-2 border-t-2 border-champagne" />
                          <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b-2 border-l-2 border-champagne" />
                          <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 h-3.5 w-3.5 border-b-2 border-r-2 border-champagne" />

                          <div className="relative z-10 px-1.5 py-1">
                            <p className="text-[11px] font-medium text-champagne">
                              {currentMerchant.category}
                            </p>
                            <p className="mt-0.5 font-display text-base font-semibold text-ivory">
                              {currentMerchant.name}
                            </p>
                            <p className="mt-0.5 text-[11px] text-ink-dark-muted">
                              {currentMerchant.crossBorderLabel ??
                                `${currentMerchant.city} · NMID ID10248819201`}
                            </p>
                          </div>
                        </div>

                        <label
                          htmlFor="qris-merchant-select"
                          className="block text-[11px] text-ink-dark-muted"
                        >
                          Pilih merchant QRIS
                        </label>
                        <select
                          id="qris-merchant-select"
                          value={qrisMerchantId}
                          onChange={(e) => handleSelectMerchant(e.target.value)}
                          className="mt-1 w-full rounded-[6px] border border-dark-border bg-cocoa px-2.5 py-2 text-[12px] text-ivory focus:border-gold focus:outline-none"
                        >
                          {QRIS_MERCHANTS.map((m) => (
                            <option key={m.id} value={m.id}>
                              {m.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="rounded-[10px] border border-taupe bg-cream p-3.5">
                        <label
                          htmlFor="qris-amount"
                          className="block text-[11px] font-semibold uppercase tracking-wider text-bronze"
                        >
                          Nominal Pembayaran (IDR)
                        </label>
                        <input
                          id="qris-amount"
                          type="text"
                          inputMode="numeric"
                          value={
                            parseIDRInput(qrisAmountInput)
                              ? formatIDR(parseIDRInput(qrisAmountInput))
                              : ''
                          }
                          onChange={(e) => setQrisAmountInput(e.target.value.replace(/\D/g, ''))}
                          className="mt-1.5 w-full rounded-[6px] border border-taupe bg-ivory px-3 py-2 font-display text-lg font-semibold text-espresso tabular-lining focus:border-gold focus:outline-none"
                        />
                        <div className="mt-2 flex items-center justify-between text-[11px] text-ink-muted">
                          <span>Biaya transaksi nasabah</span>
                          <span className="font-semibold text-espresso">Rp0</span>
                        </div>
                      </div>

                      {formError && (
                        <p className="rounded-[6px] border border-red-300 bg-red-50 px-3 py-2 text-[12px] text-red-800">
                          {formError}
                        </p>
                      )}

                      <button
                        type="button"
                        onClick={handleQrisSubmit}
                        className="btn-gold-glow w-full cursor-pointer rounded-[8px] py-3 text-xs font-semibold tracking-wide text-espresso"
                      >
                        Bayar dengan QRIS
                      </button>
                    </div>
                  ) : (
                    /* QR Terima Dana — Framed National Standard Card with ZUVÉRA Crest */
                    <div className="mt-4 overflow-hidden rounded-[14px] border border-taupe bg-cream text-center shadow-xs">
                      <div className="flex items-center justify-between border-b border-taupe/75 bg-espresso px-4 py-2.5 text-ivory">
                        <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-champagne">
                          QRIS · STANDAR NASIONAL
                        </span>
                        <span className="text-[10.5px] text-ink-dark-muted">GPN · BI</span>
                      </div>
                      <div className="p-5">
                        <p className="font-display text-base font-semibold text-espresso">
                          {PREVIEW_ACCOUNT_HOLDER}
                        </p>
                        <p className="mt-0.5 text-[11px] text-ink-muted tabular-lining">
                          ZUVÉRA Savings · {PREVIEW_ACCOUNT_NUMBER}
                        </p>

                        <div className="relative mx-auto mt-4 inline-flex items-center justify-center rounded-[12px] border border-taupe bg-white p-3.5 shadow-xs">
                          <svg
                            viewBox="0 0 21 21"
                            width={168}
                            height={168}
                            role="img"
                            aria-label="Kode QR Terima Dana ZUVÉRA"
                            className="block"
                          >
                            {QR_PATTERN.map((row, y) =>
                              row.split('').map((cell, x) =>
                                cell === '1' ? (
                                  <rect
                                    key={`${x}-${y}`}
                                    x={x}
                                    y={y}
                                    width={1}
                                    height={1}
                                    fill="#1E1410"
                                  />
                                ) : null,
                              ),
                            )}
                          </svg>
                          {/* Centered ZUVÉRA Emblem Badge */}
                          <span className="pointer-events-none absolute flex h-9 w-9 items-center justify-center rounded-[8px] border border-gold/60 bg-espresso shadow-md ring-3 ring-white">
                            <ZuveraMark variant="dark" className="h-5 w-5" />
                          </span>
                        </div>

                        <p className="mt-3.5 text-[11px] leading-relaxed text-ink-muted">
                          Tunjukkan kode ini untuk menerima transfer instan bebas biaya dari bank
                          atau e-wallet mana pun yang mendukung QRIS.
                        </p>
                      </div>
                    </div>
                  )}
                </m.div>
              ) : activeTab === 'transfer' ? (
                /* ================= 2. TRANSFER SCREEN ================= */
                <m.div
                  key="tab-transfer"
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3.5 p-4"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                      Metode Transfer
                    </p>
                    <div className="mt-2 grid grid-cols-3 gap-1.5">
                      {TRANSFER_METHODS.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            setTransferMethod(m.id)
                            setFormError(null)
                          }}
                          className={`cursor-pointer rounded-[6px] border px-2 py-2 text-left transition-colors ${
                            transferMethod === m.id
                              ? 'border-espresso bg-espresso text-ivory'
                              : 'border-taupe bg-cream text-espresso hover:bg-sand/50'
                          }`}
                        >
                          <span className="block text-[11px] font-semibold">{m.shortLabel}</span>
                          <span
                            className={`block text-[10px] ${
                              transferMethod === m.id ? 'text-champagne' : 'text-ink-muted'
                            }`}
                          >
                            {m.id === 'bifast' && biFastQuota > 0 ? 'Rp0' : m.feeLabel}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[8px] border border-taupe bg-cream p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-bronze">
                        Rekening Tujuan
                      </span>
                      <button
                        type="button"
                        onClick={handleFillSampleTransfer}
                        className="cursor-pointer text-[11px] font-semibold text-bronze underline underline-offset-2 hover:text-espresso"
                      >
                        Isi Contoh
                      </button>
                    </div>

                    {transferMethod !== 'sesama' && (
                      <div className="mt-2.5">
                        <label htmlFor="transfer-bank" className="block text-[11px] text-ink-muted">
                          Bank Tujuan
                        </label>
                        <select
                          id="transfer-bank"
                          value={transferBank}
                          onChange={(e) => setTransferBank(e.target.value)}
                          className="mt-1 w-full rounded-[6px] border border-taupe bg-ivory px-2.5 py-2 text-[12px] font-medium text-espresso focus:border-gold focus:outline-none"
                        >
                          {DESTINATION_BANKS.map((b) => (
                            <option key={b} value={b}>
                              {b}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    <div className="mt-2.5">
                      <label htmlFor="transfer-account" className="block text-[11px] text-ink-muted">
                        Nomor Rekening {transferMethod === 'sesama' ? 'ZUVÉRA' : ''}
                      </label>
                      <input
                        id="transfer-account"
                        type="text"
                        inputMode="numeric"
                        placeholder={
                          transferMethod === 'sesama'
                            ? SAMPLE_TRANSFER_PRESET.sesamaAccount
                            : SAMPLE_TRANSFER_PRESET.otherAccount
                        }
                        value={transferAccount}
                        onChange={(e) => setTransferAccount(e.target.value)}
                        className="mt-1 w-full rounded-[6px] border border-taupe bg-ivory px-2.5 py-2 text-[12.5px] font-medium text-espresso tabular-lining focus:border-gold focus:outline-none"
                      />
                    </div>

                    {transferAccount.trim().length >= 6 && (
                      <div className="mt-2 rounded-[6px] border border-taupe/70 bg-sand/55 px-2.5 py-2 text-[11px]">
                        <span className="text-ink-muted">Penerima terverifikasi: </span>
                        <strong className="font-semibold text-espresso">
                          {transferRecipient ||
                            (transferMethod === 'sesama'
                              ? SAMPLE_TRANSFER_PRESET.sesamaRecipient
                              : SAMPLE_TRANSFER_PRESET.otherRecipient)}
                        </strong>
                      </div>
                    )}

                    <div className="mt-2.5">
                      <label htmlFor="transfer-amount" className="block text-[11px] text-ink-muted">
                        Nominal Transfer
                      </label>
                      <input
                        id="transfer-amount"
                        type="text"
                        inputMode="numeric"
                        placeholder="Rp500.000"
                        value={
                          parseIDRInput(transferAmountInput)
                            ? formatIDR(parseIDRInput(transferAmountInput))
                            : ''
                        }
                        onChange={(e) => setTransferAmountInput(e.target.value.replace(/\D/g, ''))}
                        className="mt-1 w-full rounded-[6px] border border-taupe bg-ivory px-2.5 py-2 font-display text-base font-semibold text-espresso tabular-lining focus:border-gold focus:outline-none"
                      />
                      <div className="mt-1.5 flex gap-1.5">
                        {[100_000, 500_000, 1_000_000].map((val) => (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setTransferAmountInput(String(val))}
                            className="cursor-pointer rounded-[4px] border border-taupe bg-ivory px-2 py-1 text-[10.5px] font-medium text-espresso hover:border-gold"
                          >
                            {val === 1_000_000 ? 'Rp1 jt' : `Rp${val / 1000}rb`}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-2.5">
                      <label htmlFor="transfer-note" className="block text-[11px] text-ink-muted">
                        Catatan (opsional)
                      </label>
                      <input
                        id="transfer-note"
                        type="text"
                        placeholder="Keperluan transfer"
                        value={transferNote}
                        onChange={(e) => setTransferNote(e.target.value)}
                        className="mt-1 w-full rounded-[6px] border border-taupe bg-ivory px-2.5 py-1.5 text-[12px] text-espresso focus:border-gold focus:outline-none"
                      />
                    </div>

                    <div className="mt-3 border-t border-taupe pt-2.5 text-[11px]">
                      <div className="flex justify-between">
                        <span className="text-ink-muted">Biaya admin</span>
                        <span className="font-semibold text-espresso tabular-lining">
                          {formatIDR(transferFeeCalc.fee)}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[10.5px] text-bronze">{transferFeeCalc.note}</p>
                    </div>
                  </div>

                  {formError && (
                    <p className="rounded-[6px] border border-red-300 bg-red-50 px-3 py-2 text-[12px] text-red-800">
                      {formError}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handleTransferSubmit}
                    className="btn-gold-glow w-full cursor-pointer rounded-[8px] py-3 text-xs font-semibold tracking-wide text-espresso"
                  >
                    Lanjutkan Transfer
                  </button>
                </m.div>
              ) : activeTab === 'bayar' ? (
                /* ================= 3. BAYAR / VA (11 CATEGORIES) ================= */
                <m.div
                  key={`tab-bayar-${selectedBillerId ?? 'grid'}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="p-4"
                >
                  {!currentBiller ? (
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                        11 Kategori Tagihan &amp; Virtual Account
                      </p>
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        {BILLER_CATEGORIES.map((biller) => {
                          const Icon = BILLER_ICON_MAP[biller.id]
                          return (
                            <button
                              key={biller.id}
                              type="button"
                              onClick={() => handlePickBillerCategory(biller.id)}
                              className="flex cursor-pointer flex-col items-center justify-center rounded-[8px] border border-taupe bg-cream px-2 py-3 text-center transition-colors hover:border-gold hover:bg-sand/50"
                            >
                              <Icon size={22} weight="duotone" className="text-bronze" />
                              <span className="mt-1.5 text-[11px] font-semibold leading-tight text-espresso">
                                {biller.shortLabel}
                              </span>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3.5">
                      <div className="rounded-[8px] border border-taupe bg-cream p-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            {(() => {
                              const Icon = BILLER_ICON_MAP[currentBiller.id]
                              return <Icon size={20} weight="duotone" className="text-bronze" />
                            })()}
                            <span className="font-display text-sm font-semibold text-espresso">
                              {currentBiller.label}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setBillerTargetId(currentBiller.sampleId)
                              setBillerInquired(true)
                              setFormError(null)
                            }}
                            className="cursor-pointer text-[11px] font-semibold text-bronze underline underline-offset-2 hover:text-espresso"
                          >
                            Isi Contoh
                          </button>
                        </div>

                        <div className="mt-3">
                          <label htmlFor="biller-provider" className="block text-[11px] text-ink-muted">
                            Penyedia Layanan
                          </label>
                          <select
                            id="biller-provider"
                            value={effectiveBillerProvider}
                            onChange={(e) => {
                              setBillerProvider(e.target.value)
                              setBillerInquired(false)
                            }}
                            className="mt-1 w-full rounded-[6px] border border-taupe bg-ivory px-2.5 py-2 text-[12px] font-medium text-espresso focus:border-gold focus:outline-none"
                          >
                            {currentBiller.providers.map((prov) => (
                              <option key={prov} value={prov}>
                                {prov}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="mt-2.5">
                          <label htmlFor="biller-target" className="block text-[11px] text-ink-muted">
                            {currentBiller.inputLabel}
                          </label>
                          <input
                            id="biller-target"
                            type="text"
                            placeholder={currentBiller.inputPlaceholder}
                            value={billerTargetId}
                            onChange={(e) => {
                              setBillerTargetId(e.target.value)
                              setBillerInquired(false)
                            }}
                            className="mt-1 w-full rounded-[6px] border border-taupe bg-ivory px-2.5 py-2 text-[12.5px] font-medium text-espresso tabular-lining focus:border-gold focus:outline-none"
                          />
                        </div>

                        {!billerInquired && (
                          <button
                            type="button"
                            onClick={handleBillerInquiry}
                            className="mt-3 w-full cursor-pointer rounded-[6px] bg-umber py-2 text-xs font-semibold text-ivory transition-colors hover:bg-espresso"
                          >
                            Cek Tagihan
                          </button>
                        )}
                      </div>

                      {billerInquired && (
                        <div className="rounded-[8px] border border-taupe bg-sand/65 p-3.5 text-[12px]">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-bronze">
                            Rincian Tagihan Ditemukan
                          </p>
                          <dl className="mt-2.5 space-y-1.5">
                            <div className="flex justify-between gap-2">
                              <dt className="text-ink-muted">Pelanggan</dt>
                              <dd className="text-right font-semibold text-espresso">
                                {currentBiller.sampleCustomerName}
                              </dd>
                            </div>
                            <div className="flex justify-between gap-2">
                              <dt className="text-ink-muted">Periode</dt>
                              <dd className="text-right text-espresso">{currentBiller.samplePeriod}</dd>
                            </div>
                            <div className="flex justify-between gap-2">
                              <dt className="text-ink-muted">Nominal Tagihan</dt>
                              <dd className="text-right font-medium text-espresso tabular-lining">
                                {formatIDR(currentBiller.sampleAmount)}
                              </dd>
                            </div>
                            <div className="flex justify-between gap-2">
                              <dt className="text-ink-muted">Biaya Admin</dt>
                              <dd className="text-right font-medium text-espresso tabular-lining">
                                {formatIDR(currentBiller.adminFee)}
                              </dd>
                            </div>
                            <div className="flex justify-between gap-2 border-t border-taupe pt-2 font-semibold">
                              <dt className="text-espresso">Total Bayar</dt>
                              <dd className="text-right text-espresso tabular-lining">
                                {formatIDR(currentBiller.sampleAmount + currentBiller.adminFee)}
                              </dd>
                            </div>
                          </dl>

                          <button
                            type="button"
                            onClick={handleBillerPay}
                            className="btn-gold-glow mt-3.5 w-full cursor-pointer rounded-[8px] py-2.5 text-xs font-semibold text-espresso"
                          >
                            Bayar Tagihan Sekarang
                          </button>
                        </div>
                      )}

                      {formError && (
                        <p className="rounded-[6px] border border-red-300 bg-red-50 px-3 py-2 text-[12px] text-red-800">
                          {formError}
                        </p>
                      )}
                    </div>
                  )}
                </m.div>
              ) : activeTab === 'topup' ? (
                /* ================= 4. TOP-UP (4 CATEGORIES) ================= */
                <m.div
                  key={`tab-topup-${selectedTopUpId}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3.5 p-4"
                >
                  {/* 4 Top-Up Category Tabs */}
                  <div className="grid grid-cols-4 gap-1.5">
                    {TOPUP_CATEGORIES.map((cat) => {
                      const Icon = TOPUP_ICON_MAP[cat.id]
                      const active = cat.id === currentTopUp.id
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => handleTopUpCategoryChange(cat.id)}
                          className={`flex cursor-pointer flex-col items-center justify-center rounded-[8px] border px-1 py-2 text-center transition-colors ${
                            active
                              ? 'border-espresso bg-espresso text-ivory'
                              : 'border-taupe bg-cream text-espresso hover:bg-sand/50'
                          }`}
                        >
                          <Icon
                            size={18}
                            weight="duotone"
                            className={active ? 'text-champagne' : 'text-bronze'}
                          />
                          <span className="mt-1 text-[10px] font-semibold leading-tight">
                            {cat.shortLabel}
                          </span>
                        </button>
                      )
                    })}
                  </div>

                  {/* Provider Picker */}
                  {currentTopUp.providers.length > 1 && (
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-bronze">
                        Pilih {currentTopUp.id === 'ewallet' ? 'E-Wallet' : 'Operator'}
                      </p>
                      <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                        {currentTopUp.providers.map((prov) => {
                          const selected = prov.id === effectiveTopUpProviderId
                          return (
                            <button
                              key={prov.id}
                              type="button"
                              onClick={() => setTopUpProviderId(prov.id)}
                              className={`cursor-pointer rounded-[6px] border px-2 py-1.5 text-[11px] font-semibold transition-colors ${
                                selected
                                  ? 'border-gold bg-sand/80 text-espresso'
                                  : 'border-taupe bg-cream text-ink-muted hover:text-espresso'
                              }`}
                            >
                              {prov.name}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Target Input */}
                  <div className="rounded-[8px] border border-taupe bg-cream p-3.5">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="topup-target"
                        className="text-[11px] font-semibold uppercase tracking-wider text-bronze"
                      >
                        {currentTopUp.inputLabel}
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          handleTopUpTargetChange(currentTopUp.sampleTarget)
                          setFormError(null)
                        }}
                        className="cursor-pointer text-[11px] font-semibold text-bronze underline underline-offset-2 hover:text-espresso"
                      >
                        Isi Contoh
                      </button>
                    </div>
                    <input
                      id="topup-target"
                      type="text"
                      inputMode="numeric"
                      placeholder={currentTopUp.inputPlaceholder}
                      value={topUpTarget}
                      onChange={(e) => handleTopUpTargetChange(e.target.value)}
                      className="mt-1.5 w-full rounded-[6px] border border-taupe bg-ivory px-2.5 py-2 text-[12.5px] font-medium text-espresso tabular-lining focus:border-gold focus:outline-none"
                    />

                    {/* Nominals or Data Packages */}
                    {currentTopUp.packages ? (
                      <div className="mt-3 space-y-1.5">
                        {currentTopUp.packages.map((pkg) => {
                          const selected = pkg.id === topUpPackageId
                          return (
                            <button
                              key={pkg.id}
                              type="button"
                              onClick={() => setTopUpPackageId(pkg.id)}
                              className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-[6px] border px-3 py-2 text-left transition-colors ${
                                selected
                                  ? 'border-gold bg-sand/75 text-espresso'
                                  : 'border-taupe bg-ivory text-espresso hover:border-gold/60'
                              }`}
                            >
                              <div>
                                <p className="text-[12px] font-semibold">{pkg.label}</p>
                                <p className="text-[10.5px] text-ink-muted">{pkg.detail}</p>
                              </div>
                              <span className="shrink-0 text-[12px] font-semibold tabular-lining">
                                {formatIDR(pkg.price)}
                              </span>
                            </button>
                          )
                        })}
                      </div>
                    ) : (
                      <div className="mt-3 grid grid-cols-3 gap-1.5">
                        {currentTopUp.nominals?.map((nom) => {
                          const selected = nom === topUpNominal
                          return (
                            <button
                              key={nom}
                              type="button"
                              onClick={() => setTopUpNominal(nom)}
                              className={`cursor-pointer rounded-[6px] border py-2 text-[11.5px] font-semibold tabular-lining transition-colors ${
                                selected
                                  ? 'border-gold bg-sand/80 text-espresso'
                                  : 'border-taupe bg-ivory text-espresso hover:border-gold/60'
                              }`}
                            >
                              {nom >= 1_000_000 ? 'Rp1 jt' : `Rp${nom / 1000}rb`}
                            </button>
                          )
                        })}
                      </div>
                    )}

                    <div className="mt-3 flex items-center justify-between border-t border-taupe pt-2.5 text-[11px]">
                      <span className="text-ink-muted">Biaya admin</span>
                      <span className="font-semibold text-espresso tabular-lining">
                        {formatIDR(currentTopUp.adminFee)}
                      </span>
                    </div>
                  </div>

                  {formError && (
                    <p className="rounded-[6px] border border-red-300 bg-red-50 px-3 py-2 text-[12px] text-red-800">
                      {formError}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handleTopUpSubmit}
                    className="btn-gold-glow w-full cursor-pointer rounded-[8px] py-3 text-xs font-semibold tracking-wide text-espresso"
                  >
                    {currentTopUp.id === 'pln-prabayar'
                      ? 'Beli Token Listrik'
                      : `Lanjutkan Top-Up ${currentTopUp.shortLabel}`}
                  </button>
                </m.div>
              ) : (
                /* ================= MUTASI SCREEN ================= */
                <m.div
                  key="tab-mutasi"
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="p-4"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                    Riwayat Transaksi ({transactions.length})
                  </p>
                  <div className="mt-2.5 divide-y divide-taupe/70 overflow-hidden rounded-[10px] border border-taupe bg-cream">
                    {transactions.map((tx) => {
                      const TxIcon = getTransactionServiceIcon(tx.service)
                      return (
                        <button
                          key={tx.id}
                          type="button"
                          onClick={() => onOpenReceipt(tx)}
                          className="flex w-full cursor-pointer items-center justify-between gap-2.5 px-3.5 py-3 text-left transition-colors hover:bg-sand/45"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-taupe/80 bg-sand/60 text-bronze">
                              <TxIcon size={16} weight="duotone" />
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-[12.5px] font-semibold text-espresso">
                                {tx.title}
                              </p>
                              <p className="text-[11px] text-ink-muted">
                                {tx.categoryLabel} · {tx.timestamp}
                              </p>
                            </div>
                          </div>
                          <span className="shrink-0 text-[12.5px] font-semibold text-espresso tabular-lining">
                            -{formatIDR(tx.total)}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </div>

            {/* Phone Bottom Navigation Bar + iOS Home Indicator */}
            <div className="z-20 shrink-0 border-t border-taupe bg-cream/95 px-3 pb-2 pt-2 backdrop-blur-xs">
              <nav aria-label="Navigasi ZUVÉRA Mobile" className="grid grid-cols-3 items-center">
                <button
                  type="button"
                  onClick={() => clearErrorsAndNavigate('home')}
                  className={`relative flex cursor-pointer flex-col items-center gap-0.5 py-1 text-[10.5px] font-semibold transition-colors ${
                    activeTab === 'home' && !activeReceipt
                      ? 'text-espresso'
                      : 'text-ink-muted hover:text-espresso'
                  }`}
                >
                  {activeTab === 'home' && !activeReceipt && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-2 h-[2px] w-7 rounded-full bg-bronze"
                    />
                  )}
                  <House
                    size={20}
                    weight={activeTab === 'home' && !activeReceipt ? 'duotone' : 'regular'}
                    className={activeTab === 'home' && !activeReceipt ? 'text-bronze' : ''}
                  />
                  <span>Beranda</span>
                </button>

                <button
                  type="button"
                  onClick={() => clearErrorsAndNavigate('qris')}
                  className={`mx-auto flex cursor-pointer items-center justify-center gap-1.5 rounded-[11px] border px-4 py-2 text-[11px] font-semibold transition-all ${
                    activeTab === 'qris' && !activeReceipt
                      ? 'border-gold bg-umber text-champagne shadow-[0_6px_16px_-4px_rgba(30,20,16,0.55)]'
                      : 'border-gold/40 bg-gradient-to-b from-[#2C1E17] to-[#170F0B] text-champagne shadow-[0_6px_14px_-5px_rgba(30,20,16,0.5)] hover:border-gold'
                  }`}
                >
                  <QrCode size={18} weight="duotone" />
                  <span>QRIS</span>
                </button>

                <button
                  type="button"
                  onClick={() => clearErrorsAndNavigate('mutasi')}
                  className={`relative flex cursor-pointer flex-col items-center gap-0.5 py-1 text-[10.5px] font-semibold transition-colors ${
                    activeTab === 'mutasi' && !activeReceipt
                      ? 'text-espresso'
                      : 'text-ink-muted hover:text-espresso'
                  }`}
                >
                  {activeTab === 'mutasi' && !activeReceipt && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-2 h-[2px] w-7 rounded-full bg-bronze"
                    />
                  )}
                  <ClockCounterClockwise
                    size={20}
                    weight={activeTab === 'mutasi' && !activeReceipt ? 'duotone' : 'regular'}
                    className={activeTab === 'mutasi' && !activeReceipt ? 'text-bronze' : ''}
                  />
                  <span>Mutasi</span>
                </button>
              </nav>
              <div
                aria-hidden="true"
                className="mx-auto mt-2 h-[4px] w-28 rounded-full bg-espresso/25"
              />
            </div>

            {/* 6-Digit PIN Overlay Sheet inside Phone */}
            <AnimatePresence>
              {pendingTx && (
                <m.div
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                  className="absolute inset-0 z-30 flex flex-col justify-end bg-espresso/82 backdrop-blur-[3px]"
                >
                  <m.div
                    initial={prefersReducedMotion ? false : { y: 40 }}
                    animate={{ y: 0 }}
                    exit={prefersReducedMotion ? undefined : { y: 40 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-t-[20px] border-t border-gold/45 bg-ivory px-4 pb-4 pt-2.5 text-espresso shadow-2xl"
                  >
                    <div
                      aria-hidden="true"
                      className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-taupe"
                    />
                    <div className="flex items-start justify-between gap-2 border-b border-taupe pb-3">
                      <div>
                        <p className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                          <ShieldCheck size={14} weight="duotone" />
                          <span>Konfirmasi PIN Transaksi</span>
                        </p>
                        <p className="mt-0.5 text-[12.5px] font-semibold text-espresso">
                          {pendingTx.title} · {formatIDR(pendingTx.amount + pendingTx.fee)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setPendingTx(null)
                          setPinDigits('')
                        }}
                        aria-label="Batalkan PIN"
                        className="cursor-pointer rounded-[6px] p-1 text-ink-muted hover:bg-sand/60 hover:text-espresso"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    {/* 6 PIN Dots */}
                    <div className="my-4 flex items-center justify-center gap-3">
                      {[0, 1, 2, 3, 4, 5].map((idx) => (
                        <span
                          key={idx}
                          className={`h-3.5 w-3.5 rounded-[4px] border transition-all ${
                            idx < pinDigits.length
                              ? 'scale-105 border-gold bg-espresso shadow-xs'
                              : 'border-taupe bg-cream'
                          }`}
                        />
                      ))}
                    </div>

                    {/* Numeric Keypad */}
                    <div className="grid grid-cols-3 gap-1.5">
                      {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'back'].map(
                        (key, idx) =>
                          key === '' ? (
                            <span key={`empty-${idx}`} />
                          ) : (
                            <button
                              key={key}
                              type="button"
                              onClick={() => handlePinKey(key)}
                              aria-label={key === 'back' ? 'Hapus digit PIN' : `Digit ${key}`}
                              className="flex h-10 cursor-pointer items-center justify-center rounded-[7px] border border-taupe bg-cream font-display text-base font-semibold text-espresso shadow-[0_1px_0_rgba(30,20,16,0.06)] transition-all hover:border-gold/60 hover:bg-sand/60 active:scale-95"
                            >
                              {key === 'back' ? <Backspace size={18} /> : key}
                            </button>
                          ),
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={finalizePendingTx}
                      className="btn-gold-glow mt-3 w-full cursor-pointer rounded-[8px] py-2.5 text-xs font-semibold text-espresso"
                    >
                      Konfirmasi Cepat
                    </button>
                  </m.div>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
