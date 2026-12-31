import { defineBuilder } from '../Builder'
import * as Format from '../Format'
import { FederationPropertyTransferAct } from '../Templates'

export { FederationPropertyTransferAct as Template } from '../Templates'

/** Двусторонний Акт приёма-передачи имущества между Обществом и Пайщиком-организацией (4006). */
export const Factory = defineBuilder<FederationPropertyTransferAct.Action, FederationPropertyTransferAct.Model>()({
  registry_id: FederationPropertyTransferAct.registry_id,
  version: '1.0',
  reads: ({ data, f }) => ({
    coop: () => f.getCooperative(data.coopname, data.block_num),
    vars: () => f.getVars(data.coopname, data.block_num),
  }),
  derive: ({ data, f, meta, reads: { coop } }) => ({
    decision: () => f.getDecision(coop, data.coopname, data.decision_id, meta.created_at, meta.timezone),
  }),
  assemble: ({ data, meta, reads: { coop, vars }, derived: { decision } }) => ({
    meta,
    coop,
    vars,
    decision,
    act_number: data.act_number,
    operation_id: data.operation_id,
    agreement_number: data.agreement_number,
    agreement_date: data.agreement_date,
    edge_key: data.edge_key.toLowerCase(),
    program_name: data.program_name,
    branch_name: data.branch_name ?? '',
    transmitter_full_name: data.transmitter_full_name,
    peer_full_name: data.peer_full_name,
    peer_ogrn: data.peer_ogrn,
    peer_inn: data.peer_inn,
    peer_account: data.peer_account,
    peer_representative_full_name: data.peer_representative_full_name,
    sku: data.sku,
    property_title: data.property_title,
    unit_of_measurement: data.unit_of_measurement,
    fact_quantity: data.fact_quantity,
    unit_cost: Format.formatAsset(data.unit_cost),
    total_amount: Format.formatAsset(data.total_amount),
    currency: data.currency.toUpperCase(),
  }),
})
