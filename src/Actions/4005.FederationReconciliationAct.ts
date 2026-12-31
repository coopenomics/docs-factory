import { defineBuilder } from '../Builder'
import * as Format from '../Format'
import { FederationReconciliationAct } from '../Templates'

export { FederationReconciliationAct as Template } from '../Templates'

function formatLimitMode(mode: string, openBalanceLimit: string, unit: string): string {
  if (mode.toLowerCase() === 'prepayment') {
    return 'режим предварительного внесения паевых взносов при нулевом лимите открытого сальдо'
  }
  const formattedLimit = Format.formatAsset(openBalanceLimit)
  const withUnit = formattedLimit.includes(unit) ? formattedLimit : `${formattedLimit} ${unit}`
  return `режим взаимных расчётов с лимитом открытого сальдо ${withUnit}`
}

function formatDirection(direction: string): string {
  const lower = direction.trim().toLowerCase()
  if (lower === 'outbound' || lower === 'исходящее')
    return 'Исходящее'
  if (lower === 'inbound' || lower === 'входящее')
    return 'Входящее'
  return direction
}

/** Единый двусторонний Акт сверки взаимных расчётов и соглашение о зачёте (4005). */
export const Factory = defineBuilder<FederationReconciliationAct.Action, FederationReconciliationAct.Model>()({
  registry_id: FederationReconciliationAct.registry_id,
  version: '1.0',
  reads: ({ data, f }) => ({
    coop: () => f.getCooperative(data.coopname, data.block_num),
    vars: () => f.getVars(data.coopname, data.block_num),
  }),
  assemble: ({ data, meta, reads: { coop, vars } }) => {
    const unit = data.unit.toUpperCase()
    return {
      meta,
      coop,
      vars,
      act_number: data.act_number,
      period_id: data.period_id,
      agreement_number: data.agreement_number,
      agreement_date: data.agreement_date,
      edge_key: data.edge_key.toLowerCase(),
      peer_full_name: data.peer_full_name,
      peer_ogrn: data.peer_ogrn,
      peer_inn: data.peer_inn,
      peer_chairman_full_name: data.peer_chairman_full_name,
      peer_account: data.peer_account,
      unit,
      limit_mode_label: formatLimitMode(data.limit_mode, data.open_balance_limit, unit),
      from_seq: data.from_seq,
      to_seq: data.to_seq,
      ledger_chain_hash: data.ledger_chain_hash.toLowerCase(),
      outbound_total: Format.formatAsset(data.outbound_total),
      inbound_total: Format.formatAsset(data.inbound_total),
      offset_amount: Format.formatAsset(data.offset_amount),
      net_amount: Format.formatAsset(data.net_amount),
      net_creditor_name: data.net_creditor_name,
      payment_days: data.payment_days ?? 5,
      by_app: data.by_app.map(item => ({
        app: item.app,
        count: item.count,
        outbound_total: Format.formatAsset(item.outbound_total),
        inbound_total: Format.formatAsset(item.inbound_total),
      })),
      entries: data.entries.map(row => ({
        seq: row.seq,
        app: row.app,
        direction: formatDirection(row.direction),
        amount: Format.formatAsset(row.amount),
        doc_hash: row.doc_hash.toLowerCase(),
      })),
    }
  },
})
