import { TRANSFER_METHODS, type TransferMethodId } from '../data/digitalServices'

export function generateReferenceCode(prefix = 'ZVR'): string {
  const randomSix = String(Math.floor(100_000 + Math.random() * 900_000))
  return `${prefix}-20261201-${randomSix}`
}

export function generatePlnToken(): string {
  const groups: string[] = []
  for (let i = 0; i < 5; i += 1) {
    groups.push(String(Math.floor(1000 + Math.random() * 9000)))
  }
  return groups.join('-')
}

export function estimatePlnKwh(nominal: number): string {
  const kwh = nominal / 1444.7
  return `${kwh.toFixed(1).replace('.', ',')} kWh`
}

export function detectTelcoOperator(phone: string): string {
  const digits = phone.replace(/\D/g, '')
  const normalized = digits.startsWith('62') ? `0${digits.slice(2)}` : digits
  const prefix = normalized.slice(0, 4)

  if (['0811', '0812', '0813', '0821', '0822', '0823', '0851', '0852', '0853'].includes(prefix)) {
    return 'telkomsel'
  }
  if (['0814', '0815', '0816', '0855', '0856', '0857', '0858'].includes(prefix)) {
    return 'indosat'
  }
  if (['0817', '0818', '0819', '0859', '0877', '0878'].includes(prefix)) {
    return 'xl'
  }
  if (['0895', '0896', '0897', '0898', '0899'].includes(prefix)) {
    return 'tri'
  }
  if (['0881', '0882', '0883', '0884', '0885', '0886', '0887', '0888', '0889'].includes(prefix)) {
    return 'smartfren'
  }
  return 'telkomsel'
}

export function calculateTransferFee(
  methodId: TransferMethodId,
  remainingBiFastQuota: number,
): { fee: number; usesFreeQuota: boolean; note: string } {
  const method = TRANSFER_METHODS.find((m) => m.id === methodId) ?? TRANSFER_METHODS[1]

  if (method.id === 'sesama') {
    return { fee: 0, usesFreeQuota: false, note: 'Bebas biaya sesama rekening ZUVÉRA' }
  }

  if (method.id === 'bifast') {
    if (remainingBiFastQuota > 0) {
      return {
        fee: 0,
        usesFreeQuota: true,
        note: `Gratis menggunakan kuota BI-FAST (sisa ${remainingBiFastQuota}× bulan ini)`,
      }
    }
    return {
      fee: method.baseFee,
      usesFreeQuota: false,
      note: 'Kuota gratis bulan ini habis · tarif standar BI-FAST Rp2.500',
    }
  }

  return {
    fee: method.baseFee,
    usesFreeQuota: false,
    note: `${method.name} · ${method.settlement}`,
  }
}

export function validateTransaction(
  balance: number,
  amount: number,
  fee: number,
  minAmount = 10_000,
): string | null {
  if (!Number.isFinite(amount) || amount <= 0) {
    return 'Masukkan nominal transaksi yang valid.'
  }
  if (amount < minAmount) {
    return `Minimal nominal transaksi adalah Rp${minAmount.toLocaleString('id-ID')}.`
  }
  if (amount + fee > balance) {
    return 'Saldo rekening tidak mencukupi untuk transaksi beserta biaya admin.'
  }
  return null
}

export function formatCurrentTimestamp(): string {
  const now = new Date()
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  return `01 Des 2026 · ${hours}:${minutes} WIB`
}
