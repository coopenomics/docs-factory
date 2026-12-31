import type { JSONSchemaType } from 'ajv'
import { Registry } from '@coopenomics/docs-templates'
import type { ITemplate } from '../Interfaces'
import { IMetaJSONSchema } from '../Schema/MetaSchema'
import { CooperativeSchema } from '../Schema'
import { VarsSchema } from '../Schema/VarsSchema'

export const registry_id = Registry.FederationAgreement.registry_id

export type Action = Registry.FederationAgreement.Action

export type Model = Registry.FederationAgreement.Model

export const Schema: JSONSchemaType<Model> = {
  type: 'object',
  properties: {
    meta: IMetaJSONSchema,
    coop: CooperativeSchema,
    vars: VarsSchema,
    agreement_number: { type: 'string' },
    edge_key: { type: 'string' },
    edge_key_short: { type: 'string' },
    protocol_number: { type: 'string' },
    protocol_date: { type: 'string' },
    peer_full_name: { type: 'string' },
    peer_ogrn: { type: 'string' },
    peer_inn: { type: 'string' },
    peer_address: { type: 'string' },
    peer_email: { type: 'string' },
    peer_chairman_full_name: { type: 'string' },
    peer_protocol_number: { type: 'string' },
    peer_protocol_date: { type: 'string' },
    peer_account: { type: 'string' },
    peer_chain_id: { type: 'string' },
    self_chain_id: { type: 'string' },
    accounting_unit: { type: 'string' },
    open_balance_limit: { type: 'string' },
    manifest_mode_label: { type: 'string' },
    manifest_hash: { type: 'string' },
    protocol_min: { type: 'number' },
    protocol_max: { type: 'number' },
  },
  required: [
    'meta',
    'coop',
    'vars',
    'agreement_number',
    'edge_key',
    'edge_key_short',
    'protocol_number',
    'protocol_date',
    'peer_full_name',
    'peer_ogrn',
    'peer_inn',
    'peer_address',
    'peer_email',
    'peer_chairman_full_name',
    'peer_protocol_number',
    'peer_protocol_date',
    'peer_account',
    'peer_chain_id',
    'self_chain_id',
    'accounting_unit',
    'open_balance_limit',
    'manifest_mode_label',
    'manifest_hash',
    'protocol_min',
    'protocol_max',
  ],
  additionalProperties: true,
}

export const Template: ITemplate<Model> = {
  title: Registry.FederationAgreement.title,
  description: Registry.FederationAgreement.description,
  model: Schema,
  context: Registry.FederationAgreement.context,
  translations: Registry.FederationAgreement.translations,
}
