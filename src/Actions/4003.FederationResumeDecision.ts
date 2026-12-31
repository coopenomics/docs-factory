import { defineBuilder } from '../Builder'
import * as Format from '../Format'
import { FederationResumeDecision } from '../Templates'

export { FederationResumeDecision as Template } from '../Templates'

/** Протокол Совета о возобновлении федеративной связи (icresume). */
export const Factory = defineBuilder<FederationResumeDecision.Action, FederationResumeDecision.Model>()({
  registry_id: FederationResumeDecision.registry_id,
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
    edge_key: data.edge_key.toLowerCase(),
    edge_key_short: Format.shortHash(data.edge_key),
    peer_full_name: data.peer_full_name,
    peer_account: data.peer_account,
    reason: data.reason?.trim() || 'устранение обстоятельств временной приостановки',
  }),
})
