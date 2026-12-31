import { Registry } from '@coopenomics/docs-templates'
import type { ITemplate } from '../Interfaces'
import { FederationGovernanceDecisionSchema } from './federationGovernanceSchema'

export const registry_id = Registry.FederationSuspendDecision.registry_id

export type Action = Registry.FederationSuspendDecision.Action

export type Model = Registry.FederationSuspendDecision.Model

export const Schema = FederationGovernanceDecisionSchema

export const Template: ITemplate<Model> = {
  title: Registry.FederationSuspendDecision.title,
  description: Registry.FederationSuspendDecision.description,
  model: Schema,
  context: Registry.FederationSuspendDecision.context,
  translations: Registry.FederationSuspendDecision.translations,
}
