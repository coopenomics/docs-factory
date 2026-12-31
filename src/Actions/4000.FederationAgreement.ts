import { Registry } from '@coopenomics/docs-templates'
import { defineBuilder } from '../Builder'
import * as Format from '../Format'
import { FederationAgreement } from '../Templates'

export { FederationAgreement as Template } from '../Templates'

/** Соглашение о федеративном взаимодействии (договор УХД между двумя кооперативами). */
export const Factory = defineBuilder<FederationAgreement.Action, FederationAgreement.Model>()({
  registry_id: FederationAgreement.registry_id,
  version: '1.0',
  reads: ({ data, f }) => ({
    coop: () => f.getCooperative(data.coopname, data.block_num),
    vars: () => f.getVars(data.coopname, data.block_num),
  }),
  assemble: ({ data, meta, reads: { coop, vars } }) => ({
    meta,
    coop,
    vars,
    agreement_number: data.agreement_number,
    edge_key: data.edge_key.toLowerCase(),
    edge_key_short: Format.shortHash(data.edge_key),
    protocol_number: data.protocol_number,
    protocol_date: data.protocol_date,
    peer_full_name: data.peer_full_name,
    peer_ogrn: data.peer_ogrn,
    peer_inn: data.peer_inn,
    peer_address: data.peer_address,
    peer_email: data.peer_email,
    peer_chairman_full_name: data.peer_chairman_full_name,
    peer_protocol_number: data.peer_protocol_number,
    peer_protocol_date: data.peer_protocol_date,
    peer_account: data.peer_account,
    peer_chain_id: data.peer_chain_id.toLowerCase(),
    self_chain_id: data.self_chain_id.toLowerCase(),
    accounting_unit: data.accounting_unit.toUpperCase(),
    open_balance_limit: Format.formatAsset(data.open_balance_limit),
    manifest_mode_label: Registry.federationManifestModeLabel(data.manifest_mode),
    manifest_hash: data.manifest_hash.toLowerCase(),
    protocol_min: data.protocol_min,
    protocol_max: data.protocol_max,
  }),
})
