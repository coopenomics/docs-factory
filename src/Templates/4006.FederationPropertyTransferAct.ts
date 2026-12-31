import type { JSONSchemaType } from 'ajv'
import { Registry } from '@coopenomics/docs-templates'
import type { ITemplate } from '../Interfaces'
import { IMetaJSONSchema } from '../Schema/MetaSchema'
import { CooperativeSchema } from '../Schema'
import { VarsSchema } from '../Schema/VarsSchema'
import { decisionSchema } from '../Schema/DecisionSchema'

export const registry_id = Registry.FederationPropertyTransferAct.registry_id

export type Action = Registry.FederationPropertyTransferAct.Action

export type Model = Registry.FederationPropertyTransferAct.Model

export const Schema: JSONSchemaType<Model> = {
  type: 'object',
  properties: {
    meta: IMetaJSONSchema,
    coop: CooperativeSchema,
    vars: VarsSchema,
    decision: decisionSchema,
    act_number: { type: 'string' },
    operation_id: { type: 'string' },
    agreement_number: { type: 'string' },
    agreement_date: { type: 'string' },
    edge_key: { type: 'string' },
    program_name: { type: 'string' },
    branch_name: { type: 'string' },
    transmitter_full_name: { type: 'string' },
    peer_full_name: { type: 'string' },
    peer_ogrn: { type: 'string' },
    peer_inn: { type: 'string' },
    peer_account: { type: 'string' },
    peer_representative_full_name: { type: 'string' },
    sku: { type: 'string' },
    property_title: { type: 'string' },
    unit_of_measurement: { type: 'string' },
    fact_quantity: { type: 'string' },
    unit_cost: { type: 'string' },
    total_amount: { type: 'string' },
    currency: { type: 'string' },
  },
  required: [
    'meta',
    'coop',
    'vars',
    'decision',
    'act_number',
    'operation_id',
    'agreement_number',
    'agreement_date',
    'edge_key',
    'program_name',
    'branch_name',
    'transmitter_full_name',
    'peer_full_name',
    'peer_ogrn',
    'peer_inn',
    'peer_account',
    'peer_representative_full_name',
    'sku',
    'property_title',
    'unit_of_measurement',
    'fact_quantity',
    'unit_cost',
    'total_amount',
    'currency',
  ],
  additionalProperties: true,
}

export const Template: ITemplate<Model> = {
  title: Registry.FederationPropertyTransferAct.title,
  description: Registry.FederationPropertyTransferAct.description,
  model: Schema,
  context: Registry.FederationPropertyTransferAct.context,
  translations: Registry.FederationPropertyTransferAct.translations,
}
