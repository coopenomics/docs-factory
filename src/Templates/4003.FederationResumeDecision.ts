import { Registry } from '@coopenomics/docs-templates'
import type { ITemplate } from '../Interfaces'
import { FederationGovernanceDecisionSchema } from './federationGovernanceSchema'

export const registry_id = Registry.FederationResumeDecision.registry_id

export type Action = Registry.FederationResumeDecision.Action

export type Model = Registry.FederationResumeDecision.Model

export const Schema = FederationGovernanceDecisionSchema

export const Template: ITemplate<Model> = {
  title: Registry.FederationResumeDecision.title,
  description: Registry.FederationResumeDecision.description,
  model: Schema,
  context: Registry.FederationResumeDecision.context,
  translations: Registry.FederationResumeDecision.translations,
}
