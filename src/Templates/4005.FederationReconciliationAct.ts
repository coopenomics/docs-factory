import type { JSONSchemaType } from 'ajv'
import { Registry } from '@coopenomics/docs-templates'
import type { ITemplate } from '../Interfaces'
import { IMetaJSONSchema } from '../Schema/MetaSchema'
import { CooperativeSchema } from '../Schema'
import { VarsSchema } from '../Schema/VarsSchema'

export const registry_id = Registry.FederationReconciliationAct.registry_id

export type Action = Registry.FederationReconciliationAct.Action

export type Model = Registry.FederationReconciliationAct.Model

export const Schema: JSONSchemaType<Model> = {
  type: 'object',
  properties: {
    meta: IMetaJSONSchema,
    coop: CooperativeSchema,
    vars: VarsSchema,
    act_number: { type: 'string' },
    period_id: { type: 'string' },
    agreement_number: { type: 'string' },
    agreement_date: { type: 'string' },
    edge_key: { type: 'string' },
    peer_full_name: { type: 'string' },
    peer_ogrn: { type: 'string' },
    peer_inn: { type: 'string' },
    peer_chairman_full_name: { type: 'string' },
    peer_account: { type: 'string' },
    unit: { type: 'string' },
    limit_mode_label: { type: 'string' },
    from_seq: { type: 'string' },
    to_seq: { type: 'string' },
    ledger_chain_hash: { type: 'string' },
    outbound_total: { type: 'string' },
    inbound_total: { type: 'string' },
    offset_amount: { type: 'string' },
    net_amount: { type: 'string' },
    net_creditor_name: { type: 'string' },
    payment_days: { type: 'number' },
    by_app: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          app: { type: 'string' },
          count: { type: 'number' },
          outbound_total: { type: 'string' },
          inbound_total: { type: 'string' },
        },
        required: ['app', 'count', 'outbound_total', 'inbound_total'],
        additionalProperties: false,
      },
    },
    entries: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          seq: { type: 'string' },
          app: { type: 'string' },
          direction: { type: 'string' },
          amount: { type: 'string' },
          doc_hash: { type: 'string' },
        },
        required: ['seq', 'app', 'direction', 'amount', 'doc_hash'],
        additionalProperties: false,
      },
    },
  },
  required: [
    'meta',
    'coop',
    'vars',
    'act_number',
    'period_id',
    'agreement_number',
    'agreement_date',
    'edge_key',
    'peer_full_name',
    'peer_ogrn',
    'peer_inn',
    'peer_chairman_full_name',
    'peer_account',
    'unit',
    'limit_mode_label',
    'from_seq',
    'to_seq',
    'ledger_chain_hash',
    'outbound_total',
    'inbound_total',
    'offset_amount',
    'net_amount',
    'net_creditor_name',
    'payment_days',
    'by_app',
    'entries',
  ],
  additionalProperties: true,
}

export const Template: ITemplate<Model> = {
  title: Registry.FederationReconciliationAct.title,
  description: Registry.FederationReconciliationAct.description,
  model: Schema,
  context: Registry.FederationReconciliationAct.context,
  translations: Registry.FederationReconciliationAct.translations,
}
