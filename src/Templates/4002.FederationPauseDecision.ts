import { Registry } from '@coopenomics/docs-templates'
import type { ITemplate } from '../Interfaces'
import { FederationGovernanceDecisionSchema } from './federationGovernanceSchema'

export const registry_id = Registry.FederationPauseDecision.registry_id

export type Action = Registry.FederationPauseDecision.Action

export type Model = Registry.FederationPauseDecision.Model

export const Schema = FederationGovernanceDecisionSchema

export const Template: ITemplate<Model> = {
  title: Registry.FederationPauseDecision.title,
  description: Registry.FederationPauseDecision.description,
  model: Schema,
  context: Registry.FederationPauseDecision.context,
  translations: Registry.FederationPauseDecision.translations,
}
