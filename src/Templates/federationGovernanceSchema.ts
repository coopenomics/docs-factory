import type { JSONSchemaType } from 'ajv'
import { Registry } from '@coopenomics/docs-templates'
import { IMetaJSONSchema } from '../Schema/MetaSchema'
import { CooperativeSchema } from '../Schema'
import { VarsSchema } from '../Schema/VarsSchema'
import { decisionSchema } from '../Schema/DecisionSchema'

export type FederationGovernanceDecisionModel = Registry.FederationPauseDecision.Model

/** Общая JSON-схема для протоколов Совета управления связью (icpause, icresume, icsuspend). */
export const FederationGovernanceDecisionSchema: JSONSchemaType<FederationGovernanceDecisionModel> = {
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
    reason: { type: 'string' },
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
    'reason',
  ],
  additionalProperties: true,
}
