import type { JSONSchemaType } from 'ajv'
import { Registry } from '@coopenomics/docs-templates'
import type { ITemplate } from '../Interfaces'
import { IMetaJSONSchema } from '../Schema/MetaSchema'
import { CooperativeSchema } from '../Schema'
import { VarsSchema } from '../Schema/VarsSchema'
import { decisionSchema } from '../Schema/DecisionSchema'

export const registry_id = Registry.FederationLinkDecision.registry_id

export type Action = Registry.FederationLinkDecision.Action

export type Model = Registry.FederationLinkDecision.Model

export const Schema: JSONSchemaType<Model> = {
  type: 'object',
  properties: {
    meta: IMetaJSONSchema,
    coop: CooperativeSchema,
    vars: VarsSchema,
    decision: decisionSchema,
    edge_key: { type: 'string' },
    edge_key_short: { type: 'string' },
    peer_full_name: { type: 'string' },
    peer_account: { type: 'string' },
    peer_chain_id: { type: 'string' },
    accounting_unit: { type: 'string' },
    open_balance_limit: { type: 'string' },
    manifest_mode_label: { type: 'string' },
    manifest_hash_short: { type: 'string' },
    protocol_min: { type: 'number' },
    protocol_max: { type: 'number' },
  },
  required: [
    'meta',
    'coop',
    'vars',
    'decision',
    'edge_key',
    'edge_key_short',
    'peer_full_name',
    'peer_account',
    'peer_chain_id',
    'accounting_unit',
    'open_balance_limit',
    'manifest_mode_label',
    'manifest_hash_short',
    'protocol_min',
    'protocol_max',
  ],
  additionalProperties: true,
}

export const Template: ITemplate<Model> = {
  title: Registry.FederationLinkDecision.title,
  description: Registry.FederationLinkDecision.description,
  model: Schema,
  context: Registry.FederationLinkDecision.context,
  translations: Registry.FederationLinkDecision.translations,
}
