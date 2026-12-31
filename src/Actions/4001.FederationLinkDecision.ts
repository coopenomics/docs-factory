import { Registry } from '@coopenomics/docs-templates'
import { defineBuilder } from '../Builder'
import * as Format from '../Format'
import { FederationLinkDecision } from '../Templates'

export { FederationLinkDecision as Template } from '../Templates'

/** Протокол Совета об установлении федеративной связи (iclink). */
export const Factory = defineBuilder<FederationLinkDecision.Action, FederationLinkDecision.Model>()({
  registry_id: FederationLinkDecision.registry_id,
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
    peer_chain_id: data.peer_chain_id.toLowerCase(),
    accounting_unit: data.accounting_unit.toUpperCase(),
    open_balance_limit: Format.formatAsset(data.open_balance_limit),
    manifest_mode_label: Registry.federationManifestModeLabel(data.manifest_mode),
    manifest_hash_short: Format.shortHash(data.manifest_hash),
    protocol_min: data.protocol_min,
    protocol_max: data.protocol_max,
  }),
})
