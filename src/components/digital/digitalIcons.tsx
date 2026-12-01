import {
  AirplaneTilt,
  ArrowsLeftRight,
  Bank,
  CellSignalFull,
  CreditCard,
  DeviceMobile,
  Drop,
  GraduationCap,
  Heartbeat,
  Lightning,
  PlugCharging,
  QrCode,
  Receipt,
  ShieldCheck,
  ShoppingBag,
  Wallet,
  WifiHigh,
  type Icon,
} from '@phosphor-icons/react'
import type { BillerCategoryId, TopUpCategoryId } from '../../data/digitalServices'

export const BILLER_ICON_MAP: Record<BillerCategoryId, Icon> = {
  pln: Lightning,
  bpjs: Heartbeat,
  pendidikan: GraduationCap,
  pdam: Drop,
  'tiket-travel': AirplaneTilt,
  ecommerce: ShoppingBag,
  pajak: Bank,
  'kartu-kredit': CreditCard,
  asuransi: ShieldCheck,
  angsuran: Receipt,
  'internet-tv': WifiHigh,
}

export const TOPUP_ICON_MAP: Record<TopUpCategoryId, Icon> = {
  'pln-prabayar': PlugCharging,
  ewallet: Wallet,
  pulsa: DeviceMobile,
  'paket-data': CellSignalFull,
}

export const PILLAR_ICON_MAP = {
  qris: QrCode,
  transfer: ArrowsLeftRight,
  bayar: Receipt,
  topup: PlugCharging,
}
