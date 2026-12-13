import { ArrowCounterClockwise, ArrowRight, CheckCircle } from '@phosphor-icons/react'
import { useState } from 'react'
import {
  BILLER_ICON_MAP,
  PILLAR_ICON_MAP,
  TOPUP_ICON_MAP,
} from '../components/digital/digitalIcons'
import { MobileSimulatorPhone } from '../components/digital/MobileSimulatorPhone'
import { KineticRevealText } from '../components/motion/KineticRevealText'
import { FramedHeroCard } from '../components/ui/FramedHeroCard'
import { useOnboarding } from '../context/useOnboarding'
import {
  BILLER_CATEGORIES,
  DIGITAL_LIMIT_ROWS,
  INITIAL_BIFAST_QUOTA,
  INITIAL_PREVIEW_BALANCE,
  INITIAL_TRANSACTIONS,
  TOPUP_CATEGORIES,
  type BillerCategoryId,
  type DigitalServiceTab,
  type DigitalTransaction,
  type TopUpCategoryId,
} from '../data/digitalServices'
import { formatIDR } from '../utils/finance'

export function LayananDigitalPage() {
  const { openModal } = useOnboarding()
  const [balance, setBalance] = useState<number>(INITIAL_PREVIEW_BALANCE)
  const [biFastQuota, setBiFastQuota] = useState<number>(INITIAL_BIFAST_QUOTA)
  const [transactions, setTransactions] = useState<DigitalTransaction[]>(INITIAL_TRANSACTIONS)
  const [activeTab, setActiveTab] = useState<DigitalServiceTab>('home')
  const [selectedBillerId, setSelectedBillerId] = useState<BillerCategoryId | null>(null)
  const [selectedTopUpId, setSelectedTopUpId] = useState<TopUpCategoryId>('pln-prabayar')
  const [activeReceipt, setActiveReceipt] = useState<DigitalTransaction | null>(null)

  const handleCompleteTransaction = (tx: DigitalTransaction, usesBiFastQuota: boolean) => {
    setBalance((prev) => Math.max(0, prev - tx.total))
    if (usesBiFastQuota) {
      setBiFastQuota((prev) => Math.max(0, prev - 1))
    }
    setTransactions((prev) => [tx, ...prev])
  }

  const handleResetPreview = () => {
    setBalance(INITIAL_PREVIEW_BALANCE)
    setBiFastQuota(INITIAL_BIFAST_QUOTA)
    setTransactions(INITIAL_TRANSACTIONS)
    setActiveReceipt(null)
    setSelectedBillerId(null)
    setActiveTab('home')
  }

  const scrollPhoneIntoViewOnMobile = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      document
        .getElementById('zuvera-mobile-stage')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  const jumpToPhoneTab = (tab: DigitalServiceTab) => {
    setActiveReceipt(null)
    if (tab !== 'bayar') setSelectedBillerId(null)
    setActiveTab(tab)
    scrollPhoneIntoViewOnMobile()
  }

  const jumpToBiller = (id: BillerCategoryId) => {
    setActiveReceipt(null)
    setSelectedBillerId(id)
    setActiveTab('bayar')
    scrollPhoneIntoViewOnMobile()
  }

  const jumpToTopUp = (id: TopUpCategoryId) => {
    setActiveReceipt(null)
    setSelectedTopUpId(id)
    setActiveTab('topup')
    scrollPhoneIntoViewOnMobile()
  }

  const QrisIcon = PILLAR_ICON_MAP.qris
  const TransferIcon = PILLAR_ICON_MAP.transfer
  const BayarIcon = PILLAR_ICON_MAP.bayar
  const TopUpIcon = PILLAR_ICON_MAP.topup

  return (
    <div className="flex flex-col gap-2.5">
      {/* 1. Framed Dark Hero */}
      <FramedHeroCard
        imageName="hero-teller"
        eyebrow="LAYANAN DIGITAL"
        title="ZUVÉRA Mobile Banking"
        description="Satu aplikasi untuk QRIS domestik dan lintas negara, transfer antarbank gratis BI-FAST, 11 kategori tagihan dan Virtual Account, hingga isi ulang token PLN, e-wallet, pulsa, dan paket data."
        rightNote="Gratis 25× BI-FAST · Akses 24/7"
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openModal('savings')}
              className="btn-gold-glow inline-flex cursor-pointer items-center justify-center rounded-[8px] px-6 py-3 text-xs font-semibold tracking-wide text-espresso"
            >
              Buka Rekening &amp; Aktifkan Aplikasi
            </button>
            <a
              href="#pratinjau-aplikasi"
              className="inline-flex items-center justify-center rounded-[8px] border border-gold/40 bg-ivory/5 px-5 py-3 text-xs font-semibold tracking-wide text-ivory transition-colors hover:border-champagne hover:bg-ivory/10"
            >
              Coba Pratinjau Interaktif
            </a>
          </div>
        }
      />

      {/* 2. Interactive Split Showcase: Side Guide + Sticky ZUVÉRA Mobile Phone */}
      <section id="pratinjau-aplikasi" className="bg-ivory py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-bronze">
              PRATINJAU INTERAKTIF ZUVÉRA MOBILE
            </p>
            <KineticRevealText
              as="h2"
              surface="light"
              segments={[
                { text: 'Empat Layanan Utama dalam ' },
                { text: 'Satu Aplikasi', accent: true },
              ]}
              className="mt-2 font-display text-3xl font-semibold text-espresso md:text-4xl"
            />
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Pilih layanan atau kategori tagihan di bawah untuk langsung mencoba alur transaksi,
              pengecekan tagihan, konfirmasi PIN, hingga bukti transaksi pada layar ZUVÉRA Mobile
              di sebelah kanan.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: 4 Pillars Directory + Live Account Preview & Mutasi */}
            <div className="space-y-6 lg:col-span-7">
              {/* Row 1: QRIS & Transfer */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* 1. QRIS */}
                <article
                  className={`flex flex-col justify-between rounded-[16px] border p-6 transition-colors ${
                    activeTab === 'qris'
                      ? 'border-gold bg-sand/55 shadow-xs'
                      : 'border-taupe bg-cream'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-taupe/80 pb-3">
                      <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-bronze">
                        01 · PEMBAYARAN QR
                      </span>
                      <QrisIcon size={24} weight="duotone" className="text-bronze" />
                    </div>
                    <h3 className="mt-3.5 font-display text-xl font-semibold text-espresso">
                      QRIS Domestik &amp; Cross-Border
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                      Bayar di jutaan merchant QRIS Indonesia serta lintas negara (Singapura,
                      Malaysia, Thailand) tanpa biaya tambahan, dilengkapi QR Terima Dana.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToPhoneTab('qris')}
                    className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-bronze transition-colors hover:text-espresso"
                  >
                    <span>Coba Scan &amp; Terima QRIS</span>
                    <ArrowRight size={15} weight="bold" />
                  </button>
                </article>

                {/* 2. Transfer */}
                <article
                  className={`flex flex-col justify-between rounded-[16px] border p-6 transition-colors ${
                    activeTab === 'transfer'
                      ? 'border-gold bg-sand/55 shadow-xs'
                      : 'border-taupe bg-cream'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-taupe/80 pb-3">
                      <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-bronze">
                        02 · KIRIM DANA
                      </span>
                      <TransferIcon size={24} weight="duotone" className="text-bronze" />
                    </div>
                    <h3 className="mt-3.5 font-display text-xl font-semibold text-espresso">
                      Transfer Antarbank &amp; Sesama
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                      Gratis transfer sesama ZUVÉRA dan kuota gratis 25× BI-FAST per bulan, serta
                      dukungan Online Realtime, SKN/LLG, hingga BI-RTGS nominal besar.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToPhoneTab('transfer')}
                    className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-bronze transition-colors hover:text-espresso"
                  >
                    <span>Coba Transfer BI-FAST</span>
                    <ArrowRight size={15} weight="bold" />
                  </button>
                </article>
              </div>

              {/* 3. Bayar / VA (All 11 Categories) */}
              <article className="rounded-[16px] border border-taupe bg-cream p-6">
                <div className="flex items-center justify-between border-b border-taupe/80 pb-3.5">
                  <div>
                    <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-bronze">
                      03 · BAYAR &amp; VIRTUAL ACCOUNT
                    </span>
                    <h3 className="mt-1 font-display text-xl font-semibold text-espresso">
                      11 Kategori Tagihan &amp; Pembayaran Rutin
                    </h3>
                  </div>
                  <BayarIcon size={26} weight="duotone" className="shrink-0 text-bronze" />
                </div>

                <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                  Klik kategori mana saja untuk langsung memeriksa tagihan dan menyelesaikan
                  pembayaran di layar ponsel.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {BILLER_CATEGORIES.map((biller) => {
                    const Icon = BILLER_ICON_MAP[biller.id]
                    const isSelected = activeTab === 'bayar' && selectedBillerId === biller.id
                    return (
                      <button
                        key={biller.id}
                        type="button"
                        onClick={() => jumpToBiller(biller.id)}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-[8px] border px-3 py-2.5 text-left transition-colors ${
                          isSelected
                            ? 'border-espresso bg-espresso text-ivory'
                            : 'border-taupe bg-ivory text-espresso hover:border-gold hover:bg-sand/55'
                        }`}
                      >
                        <Icon
                          size={18}
                          weight="duotone"
                          className={isSelected ? 'shrink-0 text-champagne' : 'shrink-0 text-bronze'}
                        />
                        <span className="text-xs font-medium leading-snug">{biller.shortLabel}</span>
                      </button>
                    )
                  })}
                </div>
              </article>

              {/* 4. Top-Up (All 4 Categories) */}
              <article className="rounded-[16px] border border-taupe bg-cream p-6">
                <div className="flex items-center justify-between border-b border-taupe/80 pb-3.5">
                  <div>
                    <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-bronze">
                      04 · TOP-UP INSTAN
                    </span>
                    <h3 className="mt-1 font-display text-xl font-semibold text-espresso">
                      PLN Prabayar, E-Wallet, Pulsa &amp; Paket Data
                    </h3>
                  </div>
                  <TopUpIcon size={26} weight="duotone" className="shrink-0 text-bronze" />
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {TOPUP_CATEGORIES.map((cat) => {
                    const Icon = TOPUP_ICON_MAP[cat.id]
                    const isSelected = activeTab === 'topup' && selectedTopUpId === cat.id
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => jumpToTopUp(cat.id)}
                        className={`flex cursor-pointer items-start gap-3 rounded-[8px] border p-3.5 text-left transition-colors ${
                          isSelected
                            ? 'border-espresso bg-espresso text-ivory'
                            : 'border-taupe bg-ivory text-espresso hover:border-gold hover:bg-sand/55'
                        }`}
                      >
                        <Icon
                          size={22}
                          weight="duotone"
                          className={
                            isSelected ? 'mt-0.5 shrink-0 text-champagne' : 'mt-0.5 shrink-0 text-bronze'
                          }
                        />
                        <div>
                          <p className="text-xs font-semibold">{cat.label}</p>
                          <p
                            className={`mt-1 text-[12px] leading-relaxed ${
                              isSelected ? 'text-ink-dark-muted' : 'text-ink-muted'
                            }`}
                          >
                            {cat.id === 'ewallet'
                              ? 'GoPay, DANA, ShopeePay, OVO, LinkAja, AstraPay'
                              : cat.id === 'pln-prabayar'
                                ? 'Token listrik 20 digit langsung di bukti transaksi'
                                : cat.id === 'pulsa'
                                  ? 'Telkomsel, Indosat, XL, Tri, Smartfren'
                                  : 'Paket internet kuota bulanan semua operator'}
                          </p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </article>

              {/* Live Account State & Mutasi Rekening Panel */}
              <div className="rounded-[16px] border border-taupe bg-sand/70 p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-taupe pb-4">
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-bronze">
                      MUTASI TRANSAKSI AKTIF
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-espresso">
                      Saldo &amp; Riwayat Pratinjau
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetPreview}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] border border-taupe bg-cream px-3.5 py-2 text-xs font-semibold text-espresso transition-colors hover:border-espresso hover:bg-ivory"
                  >
                    <ArrowCounterClockwise size={15} weight="bold" />
                    <span>Atur Ulang Pratinjau</span>
                  </button>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-4 border-b border-taupe pb-4 sm:grid-cols-3">
                  <div className="col-span-2 sm:col-span-1">
                    <dt className="text-[12px] text-ink-muted">Saldo Pratinjau</dt>
                    <dd
                      data-testid="panel-balance"
                      className="mt-1 font-display text-lg font-semibold text-espresso tabular-lining"
                    >
                      {formatIDR(balance)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[12px] text-ink-muted">Kuota BI-FAST</dt>
                    <dd
                      data-testid="panel-bifast-quota"
                      className="mt-1 font-display text-lg font-semibold text-bronze tabular-lining"
                    >
                      {biFastQuota} / {INITIAL_BIFAST_QUOTA}×
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[12px] text-ink-muted">Total Transaksi</dt>
                    <dd className="mt-1 font-display text-lg font-semibold text-espresso tabular-lining">
                      {transactions.length}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 divide-y divide-taupe/80 rounded-[8px] border border-taupe bg-cream">
                  {transactions.slice(0, 5).map((tx) => (
                    <button
                      key={tx.id}
                      type="button"
                      onClick={() => setActiveReceipt(tx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-sand/40"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-espresso">{tx.title}</p>
                        <p className="text-[12px] text-ink-muted">
                          {tx.categoryLabel} · {tx.refCode}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-xs font-semibold text-espresso tabular-lining">
                          -{formatIDR(tx.total)}
                        </p>
                        <p className="text-[11px] font-medium text-bronze">Lihat Bukti</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Sticky Architectural Studio Stage + Smartphone Bezel */}
            <div
              id="zuvera-mobile-stage"
              className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start"
            >
              <div className="relative mx-auto flex flex-col items-center">
                {/* Warm Ambient Studio Backlight Halo */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-6 top-6 h-[680px] rounded-[36px] opacity-80"
                  style={{
                    background:
                      'radial-gradient(ellipse 68% 58% at 50% 46%, rgba(194,161,108,0.24) 0%, rgba(226,214,195,0.34) 46%, rgba(246,242,234,0) 76%)',
                  }}
                />

                <div className="relative z-10 w-full">
                  <MobileSimulatorPhone
                    balance={balance}
                    biFastQuota={biFastQuota}
                    transactions={transactions}
                    activeTab={activeTab}
                    selectedBillerId={selectedBillerId}
                    selectedTopUpId={selectedTopUpId}
                    activeReceipt={activeReceipt}
                    onSelectTab={setActiveTab}
                    onSelectBiller={setSelectedBillerId}
                    onSelectTopUp={setSelectedTopUpId}
                    onOpenReceipt={setActiveReceipt}
                    onCompleteTransaction={handleCompleteTransaction}
                  />
                </div>

                {/* Grounded Studio Contact Shadow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none -mt-3 h-7 w-[76%] max-w-[300px] rounded-full opacity-55 blur-md"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(30,20,16,0.68) 0%, rgba(30,20,16,0) 75%)',
                  }}
                />

                <p className="mt-2 text-center text-[12px] text-ink-muted">
                  Layar interaktif · Ketuk menu pada ponsel atau pilih kategori di kiri
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Dark Limit & Tarif Layanan Digital Reference Table */}
      <section className="section-shell-dark py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-champagne">
                LIMIT &amp; TARIF TRANSAKSI DIGITAL
              </p>
              <KineticRevealText
                as="h2"
                surface="dark"
                segments={[
                  { text: 'Batas Transaksi & ' },
                  { text: 'Tarif Transparan', accent: true },
                ]}
                className="mt-2 font-display text-3xl font-semibold text-ivory md:text-4xl"
              />
            </div>
            <p className="inline-flex items-center gap-2 text-xs font-medium text-champagne">
              <CheckCircle size={16} weight="duotone" />
              <span>Berlaku 24/7 di ZUVÉRA Mobile</span>
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-[16px] border border-dark-border bg-cocoa">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-dark-border bg-umber/70">
                  <th className="px-6 py-4 font-semibold text-ivory">Jenis Layanan</th>
                  <th className="px-6 py-4 font-medium text-ink-dark-muted">Limit / Transaksi</th>
                  <th className="px-6 py-4 font-medium text-ink-dark-muted">Limit Harian</th>
                  <th className="px-6 py-4 font-medium text-ink-dark-muted">ZUVÉRA Savings</th>
                  <th className="px-6 py-4 font-semibold text-champagne">ZUVÉRA Prestise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-border">
                {DIGITAL_LIMIT_ROWS.map((row) => (
                  <tr key={row.service}>
                    <td className="px-6 py-4 font-medium text-ivory">{row.service}</td>
                    <td className="px-6 py-4 text-ink-dark-muted tabular-lining">
                      {row.perTxLimit}
                    </td>
                    <td className="px-6 py-4 text-ink-dark-muted tabular-lining">
                      {row.dailyLimit}
                    </td>
                    <td className="px-6 py-4 text-ivory tabular-lining">{row.savingsFee}</td>
                    <td className="px-6 py-4 font-semibold text-champagne tabular-lining">
                      {row.prestiseFee}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[16px] border border-gold/35 bg-cocoa-light/85 p-6 sm:flex-row sm:items-center sm:p-7">
            <div>
              <h3 className="font-display text-xl font-semibold text-ivory">
                Aktifkan ZUVÉRA Mobile Hari Ini
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-dark-muted">
                Buka rekening ZUVÉRA Savings secara digital dan nikmati langsung seluruh fitur QRIS,
                BI-FAST gratis 25×/bulan, Bayar/VA, serta Top-Up instan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openModal('savings')}
              className="btn-gold-glow inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-[8px] px-6 py-3 text-xs font-semibold tracking-wide text-espresso"
            >
              <span>Buka Rekening Sekarang</span>
              <ArrowRight size={15} weight="bold" />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
