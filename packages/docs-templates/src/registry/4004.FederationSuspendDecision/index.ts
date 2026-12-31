import type { IDecisionData, IGenerate, IMetaDocument } from '../../document'
import type { ICooperativeData, IVars } from '../../model'
import {
  FEDERATION_EXAMPLE_COOP,
  FEDERATION_EXAMPLE_DECISION,
  FEDERATION_EXAMPLE_VARS,
  FEDERATION_PROTOCOL_COMMON_RU,
  FEDERATION_PROTOCOL_CONTEXT,
} from '../federationDocs'

export const registry_id = 4004

/**
 * Протокол решения Совета о выходе из федеративной связи (`icsuspend`, статус suspended).
 */
export interface Action extends IGenerate {
  registry_id: number
  decision_id: number
  edge_key: string
  peer_full_name: string
  peer_account: string
  reason?: string
}

export type Meta = IMetaDocument & Action

export interface Model {
  meta: IMetaDocument
  coop: ICooperativeData
  vars: IVars
  decision: IDecisionData
  edge_key: string
  edge_key_short: string
  peer_full_name: string
  peer_account: string
  reason: string
}

export const title = 'Протокол Совета о выходе из федеративной связи'
export const description = 'Протокол решения Совета о прекращении федеративной связи с доведением открытых операций и финальной сверкой (icsuspend)'

export const context = FEDERATION_PROTOCOL_CONTEXT

export const translations = {
  ru: {
    ...FEDERATION_PROTOCOL_COMMON_RU,
    agenda_item: 'Прекращение федеративной связи и выход из взаимодействия с {0} (учётная запись {1}, ключ ребра {2}).',
    heard_text: '{0} {1} {2} с предложением прекратить федеративную связь с {3} (учётная запись {4}, ключ ребра {5}). Основание: {6}.',
    decision_p1: '1. Прекратить участие Общества в федеративной связи с {0} (учётная запись {1}, ключ ребра {2}) с переводом ребра в статус выхода (suspended). Основание: {3}.',
    decision_p2: '2. Запретить принятие новых межкооперативных операций по указанной связи; ранее начатые операции довести до завершения.',
    decision_p3: '3. Поручить Председателю Совета и бухгалтеру обеспечить составление и подписание итогового двустороннего Акта сверки взаимных расчётов, полное погашение итогового сальдо и последующее закрытие связи в распределённом реестре с бессрочным сохранением архива подписанных документов.',
  },
}

export const exampleData = {
  meta: { created_at: '31.12.2026 12:00' },
  created_at: '31.12.2026 12:00',
  coop: FEDERATION_EXAMPLE_COOP,
  vars: FEDERATION_EXAMPLE_VARS,
  decision: FEDERATION_EXAMPLE_DECISION,
  edge_key: '1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
  edge_key_short: '1A2B3C4D5E6F7A8B',
  peer_full_name: 'Потребительский кооператив «СОДРУЖЕСТВО»',
  peer_account: 'sodruzhestvo',
  reason: 'добровольный выход кооператива из федеративной связи по решению Совета',
}
