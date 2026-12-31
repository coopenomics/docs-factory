import type { IDecisionData, IGenerate, IMetaDocument } from '../../document'
import type { ICooperativeData, IVars } from '../../model'
import {
  FEDERATION_DOC_STYLE,
  FEDERATION_EXAMPLE_COOP,
  FEDERATION_EXAMPLE_DECISION,
  FEDERATION_EXAMPLE_VARS,
  FEDERATION_PROTOCOL_COMMON_RU,
} from '../federationDocs'

export const registry_id = 4001

/**
 * Протокол решения Совета об установлении федеративной связи (повестка `iclink`).
 */
export interface Action extends IGenerate {
  registry_id: number
  decision_id: number
  edge_key: string
  peer_full_name: string
  peer_account: string
  peer_chain_id: string
  accounting_unit: string
  open_balance_limit: string
  manifest_mode: string
  manifest_hash: string
  protocol_min: number
  protocol_max: number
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
  peer_chain_id: string
  accounting_unit: string
  open_balance_limit: string
  manifest_mode_label: string
  manifest_hash_short: string
  protocol_min: number
  protocol_max: number
}

export const title = 'Протокол Совета об установлении федеративной связи'
export const description = 'Протокол решения Совета об утверждении параметров федеративной связи и взаимного членства с кооперативом-партнёром (iclink)'

export const context = `<div class="digital-document">
<div class="doc-head"><h1>{% trans 'protocol_number', decision.id %}</h1><p class="doc-sub">{% trans 'council_meeting_name', vars.full_abbr_genitive, vars.name %}</p></div>
<div class="doc-city-date"><span>г. {{ coop.city }}</span><span>{{ created_at }}</span></div>
<table class="kv"><tbody>
<tr><th>{% trans 'meeting_format' %}</th><td>{% trans 'meeting_format_value' %}</td></tr>
<tr><th>{% trans 'meeting_place' %}</th><td>{{ coop.full_address }}</td></tr>
<tr><th>{% trans 'meeting_date' %}</th><td>{{ decision.date }}</td></tr>
<tr><th>{% trans 'opening_time' %}</th><td>{{ decision.time }}</td></tr>
</tbody></table>
<h3>{% trans 'council_members' %}</h3>
<table class="kv"><tbody>{% for member in coop.members %}<tr><th>{% if member.is_chairman %}{% trans 'chairman_of_the_council' %}{% else %}{% trans 'member_of_the_council' %}{% endif %}</th><td>{{ member.last_name }} {{ member.first_name }} {{ member.middle_name }}</td></tr>{% endfor %}</tbody></table>
<h3>{% trans 'meeting_legality' %}</h3>
<p class="doc-clause">{% trans 'voting_results', decision.voters_percent %} {% trans 'quorum' %} {% trans 'chairman_of_the_meeting', coop.chairman.last_name, coop.chairman.first_name, coop.chairman.middle_name %}</p>
<h3>{% trans 'agenda' %}</h3>
<table><tbody><tr><th style="width: 8%">№</th><th>{% trans 'question_header' %}</th></tr><tr><td>1</td><td>{% trans 'agenda_item', peer_full_name, peer_account, edge_key_short %}</td></tr></tbody></table>
<h3>{% trans 'heard' %}</h3>
<p class="doc-clause">{% trans 'heard_text', coop.chairman.last_name, coop.chairman.first_name, coop.chairman.middle_name, peer_full_name, peer_account, accounting_unit, open_balance_limit %}</p>
<h3>{% trans 'voting' %}</h3>
<p class="doc-clause">{% trans 'vote_results' %}</p>
<table class="kv"><tbody>
<tr><th>{% trans 'votes_for' %}</th><td>{{ decision.votes_for }}</td></tr>
<tr><th>{% trans 'votes_against' %}</th><td>{{ decision.votes_against }}</td></tr>
<tr><th>{% trans 'votes_abstained' %}</th><td>{{ decision.votes_abstained }}</td></tr>
</tbody></table>
<h3>{% trans 'decision_made' %}</h3>
<p class="doc-clause">{% trans 'decision_p1', peer_full_name, peer_account, peer_chain_id, edge_key_short, accounting_unit, open_balance_limit, manifest_mode_label, manifest_hash_short, protocol_min, protocol_max %}</p>
<p class="doc-clause">{% trans 'decision_p2' %}</p>
<p class="doc-clause">{% trans 'closing_time', decision.time %}</p>
<div class="sign-block"><p>{% trans 'signature' %}</p><p>{% trans 'chairman' %}: {{ coop.chairman.last_name }} {{ coop.chairman.first_name }} {{ coop.chairman.middle_name }}</p></div>
</div>${FEDERATION_DOC_STYLE}`

export const translations = {
  ru: {
    ...FEDERATION_PROTOCOL_COMMON_RU,
    agenda_item: 'Установление федеративной связи с {0} (учётная запись {1}, ключ ребра {2}) и утверждение параметров взаимодействия.',
    heard_text: '{0} {1} {2} с предложением утвердить установление федеративной связи с {3} (учётная запись {4}) в учётной валюте {5} с лимитом открытого сальдо {6}.',
    decision_p1: '1. Утвердить установление федеративной связи с {0} (учётная запись {1}, подсеть {2}, ключ ребра {3}) на следующих параметрах: учётная валюта связи — {4}; лимит открытого сальдо — {5}; режим манифеста совместимости — {6} (контрольный хэш {7}); диапазон версий протокола — от {8} до {9}.',
    decision_p2: '2. Поручить Председателю Совета обеспечить оформление взаимного членства юридических лиц и подписать Соглашение о федеративном взаимодействии от имени Общества.',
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
  peer_chain_id: '2a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2c',
  accounting_unit: 'RUB',
  open_balance_limit: '100000.00 RUB',
  manifest_mode_label: 'единый манифест совместимости, подписанный оператором стандарта',
  manifest_hash_short: '9F8E7D6C5B4A3928',
  protocol_min: 1,
  protocol_max: 1,
}
