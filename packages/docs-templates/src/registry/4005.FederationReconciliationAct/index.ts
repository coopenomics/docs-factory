import type { IGenerate, IMetaDocument } from '../../document'
import type { ICooperativeData, IVars } from '../../model'
import {
  FEDERATION_DOC_STYLE,
  FEDERATION_EXAMPLE_COOP,
  FEDERATION_EXAMPLE_VARS,
} from '../federationDocs'

export const registry_id = 4005

export interface IReconciliationAppRow {
  app: string
  count: number
  outbound_total: string
  inbound_total: string
}

export interface IReconciliationEntryRow {
  seq: string
  app: string
  direction: string
  amount: string
  doc_hash: string
}

/**
 * Единый двусторонний Акт сверки взаимных расчётов и соглашение о зачёте
 * встречных обязательств (ч. 2 ст. 9 Закона № 402-ФЗ, ст. 410 ГК РФ,
 * Закон № 3085-1). Без термина «клиринг» и без анкетных ПДн физлиц.
 */
export interface Action extends IGenerate {
  registry_id: number
  act_number: string
  period_id: string
  agreement_number: string
  agreement_date: string
  edge_key: string
  peer_full_name: string
  peer_ogrn: string
  peer_inn: string
  peer_chairman_full_name: string
  peer_account: string
  unit: string
  limit_mode: string
  open_balance_limit: string
  from_seq: string
  to_seq: string
  ledger_chain_hash: string
  outbound_total: string
  inbound_total: string
  offset_amount: string
  net_amount: string
  net_creditor_name: string
  payment_days?: number
  by_app: IReconciliationAppRow[]
  entries: IReconciliationEntryRow[]
}

export type Meta = IMetaDocument & Action

export interface Model {
  meta: IMetaDocument
  coop: ICooperativeData
  vars: IVars
  act_number: string
  period_id: string
  agreement_number: string
  agreement_date: string
  edge_key: string
  peer_full_name: string
  peer_ogrn: string
  peer_inn: string
  peer_chairman_full_name: string
  peer_account: string
  unit: string
  limit_mode_label: string
  from_seq: string
  to_seq: string
  ledger_chain_hash: string
  outbound_total: string
  inbound_total: string
  offset_amount: string
  net_amount: string
  net_creditor_name: string
  payment_days: number
  by_app: IReconciliationAppRow[]
  entries: IReconciliationEntryRow[]
}

export const title = 'Акт сверки взаимных расчётов и соглашение о зачёте встречных обязательств'
export const description = 'Единый двусторонний первичный учётный документ сверки и зачёта обязательств по паевым взносам на федеративном ребре'

export const context = `<div class="digital-document">
<div class="doc-head"><h1>{% trans 'title' %}</h1><p class="doc-sub">{% trans 'subtitle', act_number, period_id %}</p></div>
<div class="doc-city-date"><span>г. {{ coop.city }}</span><span>{{ created_at }}</span></div>
<p class="doc-clause">{% trans 'preamble', vars.full_abbr, vars.name, coop.details.ogrn, coop.details.inn, coop.chairman.last_name, coop.chairman.first_name, coop.chairman.middle_name, peer_full_name, peer_ogrn, peer_inn, peer_chairman_full_name, agreement_date, agreement_number %}</p>
<h3>{% trans 's1_title' %}</h3>
<p class="doc-clause">{% trans 's1_1', edge_key, unit %}</p>
<p class="doc-clause">{% trans 's1_2', from_seq, to_seq %}</p>
<p class="doc-clause">{% trans 's1_3', ledger_chain_hash %}</p>
<p class="doc-clause">{% trans 's1_4', limit_mode_label %}</p>
<h3>{% trans 's2_title' %}</h3>
<p class="doc-clause">{% trans 's2_1' %}</p>
<table class="kv"><tbody>
<tr><th>{% trans 'row_outbound' %}</th><td>{{ outbound_total }} {{ unit }}</td></tr>
<tr><th>{% trans 'row_inbound' %}</th><td>{{ inbound_total }} {{ unit }}</td></tr>
<tr><th>{% trans 'row_offset' %}</th><td>{{ offset_amount }} {{ unit }}</td></tr>
<tr><th>{% trans 'row_net' %}</th><td>{{ net_amount }} {{ unit }} ({{ net_creditor_name }})</td></tr>
</tbody></table>
<p class="doc-clause">{% trans 's2_2', offset_amount, unit %}</p>
<p class="doc-clause">{% trans 's2_3', net_amount, unit, net_creditor_name %}</p>
<p class="doc-clause">{% trans 's2_4', payment_days, act_number, created_at %}</p>
<h3>{% trans 's3_title' %}</h3>
<p class="doc-clause">{% trans 's3_1' %}</p>
<p class="doc-clause">{% trans 's3_2' %}</p>
<h3>{% trans 'app_summary_title' %}</h3>
<table><thead><tr><th>{% trans 'col_app' %}</th><th>{% trans 'col_count' %}</th><th>{% trans 'col_out' %}</th><th>{% trans 'col_in' %}</th></tr></thead><tbody>{% for item in by_app %}<tr><td>{{ item.app }}</td><td>{{ item.count }}</td><td>{{ item.outbound_total }} {{ unit }}</td><td>{{ item.inbound_total }} {{ unit }}</td></tr>{% endfor %}</tbody></table>
<h3>{% trans 'entries_title' %}</h3>
<table><thead><tr><th>{% trans 'col_seq' %}</th><th>{% trans 'col_app' %}</th><th>{% trans 'col_dir' %}</th><th>{% trans 'col_amount' %}</th><th>{% trans 'col_hash' %}</th></tr></thead><tbody>{% for row in entries %}<tr><td>{{ row.seq }}</td><td>{{ row.app }}</td><td>{{ row.direction }}</td><td>{{ row.amount }} {{ unit }}</td><td>{{ row.doc_hash }}</td></tr>{% endfor %}</tbody></table>
<h3>{% trans 's4_title' %}</h3>
<p class="doc-clause">{% trans 's4_1' %}</p>
<p class="doc-clause">{% trans 's4_2' %}</p>
<h3>{% trans 's5_title' %}</h3>
<table class="kv"><tbody>
<tr><th>{% trans 'side_1' %}</th><td>{{ vars.full_abbr }} «{{ vars.name }}», ОГРН {{ coop.details.ogrn }}, ИНН {{ coop.details.inn }}</td></tr>
<tr><th>{% trans 'side_2' %}</th><td>{{ peer_full_name }}, ОГРН {{ peer_ogrn }}, ИНН {{ peer_inn }}</td></tr>
</tbody></table>
<div class="sign-block">
<p>{% trans 'sign_s1', coop.chairman.last_name, coop.chairman.first_name, coop.chairman.middle_name %}</p>
<p>{% trans 'sign_s2', peer_chairman_full_name %}</p>
</div>
</div>${FEDERATION_DOC_STYLE}`

export const translations = {
  ru: {
    title: 'Акт сверки взаимных расчётов и соглашение о зачёте встречных обязательств',
    subtitle: '№ {0} за расчётный период {1}',
    preamble: '{0} «{1}» (ОГРН {2}, ИНН {3}), именуемое в дальнейшем «Сторона 1», в лице Председателя Совета {4} {5} {6}, действующего на основании Устава, и {7} (ОГРН {8}, ИНН {9}), именуемое в дальнейшем «Сторона 2», в лице Председателя Совета {10}, действующего на основании Устава, во исполнение Соглашения о федеративном взаимодействии от {11} № {12}, руководствуясь статьёй 410 Гражданского кодекса Российской Федерации (далее — ГК РФ), Законом Российской Федерации от 19.06.1992 № 3085-1 «О потребительской кооперации (потребительских обществах, их союзах) в Российской Федерации» и частью 2 статьи 9 Федерального закона от 06.12.2011 № 402-ФЗ «О бухгалтерском учёте», составили настоящий Акт сверки взаимных расчётов и соглашение о зачёте встречных обязательств (далее — Акт) о нижеследующем.',
    s1_title: '1. Идентификация расчётного периода и целостность учёта',
    s1_1: '1.1. Настоящий Акт является первичным учётным документом, фиксирующим сверку взаимных обязательств Сторон по паевым взносам и их возврату по Федеративной связи с ключом ребра {0} в единой Учётной валюте связи {1}.',
    s1_2: '1.2. Настоящий Акт охватывает записи Книги взаимных обязательств с порядкового номера {0} по порядковый номер {1} включительно.',
    s1_3: '1.3. Обе Стороны подтверждают полное совпадение контрольного бегущего хэша Книги взаимных обязательств (SHA-256): {0}. Расхождений в учёте операций за расчётный период не выявлено.',
    s1_4: '1.4. Режим расчётов по Федеративной связи за расчётный период: {0}.',
    s2_title: '2. Итоги сверки и зачёт встречных однородных требований',
    s2_1: '2.1. По данным Книги взаимных обязательств, подтверждённым первичными электронными документами за расчётный период, установлены следующие показатели:',
    row_outbound: 'Обязательства Стороны 1 перед Стороной 2',
    row_inbound: 'Обязательства Стороны 2 перед Стороной 1',
    row_offset: 'Сумма зачёта встречных требований (ст. 410 ГК РФ)',
    row_net: 'Итоговое сальдо (нетто-остаток)',
    s2_2: '2.2. На основании статьи 410 ГК РФ Стороны производят двусторонний зачёт встречных однородных денежных требований по паевым взносам и их возврату в размере {0} {1}. С момента подписания настоящего Акта обеими Сторонами указанные встречные обязательства считаются прекращёнными в зачтённой части.',
    s2_3: '2.3. Итоговое сальдо (нетто-остаток), не покрытое зачётом, составляет {0} {1} ({2}). При нулевом нетто-остатке взаимные расчёты за период признаются полностью завершёнными.',
    s2_4: '2.4. При наличии ненулевого нетто-остатка Сторона-должник обязуется перечислить указанную сумму безналичным банковским переводом на расчётный счёт Стороны-кредитора в течение {0} рабочих дней с даты подписания настоящего Акта с назначением платежа: «Перечисление паевого взноса (возврат паевого взноса) по Акту сверки № {1} от {2} без НДС».',
    s3_title: '3. Расшифровка операций по подключённым программам',
    s3_1: '3.1. Сводные итоги по подключённым прикладным программам за расчётный период и построчный реестр операций приведены ниже и являются неотъемлемой частью настоящего Акта.',
    s3_2: '3.2. В настоящем Акте и расшифровке операций персональные данные пайщиков — физических лиц не содержатся.',
    app_summary_title: 'Приложение № 1. Итоги по прикладным программам',
    entries_title: 'Построчный реестр операций расчётного периода',
    col_app: 'Программа',
    col_count: 'Операций',
    col_out: 'Исходящие',
    col_in: 'Входящие',
    col_seq: '№',
    col_dir: 'Направление',
    col_amount: 'Сумма',
    col_hash: 'Хэш первичного документа',
    s4_title: '4. Электронная форма и порядок исправлений',
    s4_1: '4.1. Настоящий Акт составлен в форме электронного документа, подписанного электронными подписями уполномоченных лиц обеих Сторон в соответствии с Соглашением о федеративном взаимодействии (статья 6 Федерального закона от 06.04.2011 № 63-ФЗ «Об электронной подписи»).',
    s4_2: '4.2. Изменение сведений настоящего Акта после его подписания не допускается; при выявлении технической ошибки Стороны составляют корректировочный акт. Уведомления и споры по настоящему Акту регулируются Соглашением о федеративном взаимодействии.',
    s5_title: '5. Реквизиты и подписи Сторон',
    side_1: 'Сторона 1',
    side_2: 'Сторона 2',
    sign_s1: 'От Стороны 1: Председатель Совета {0} {1} {2} (подписано электронной подписью)',
    sign_s2: 'От Стороны 2: Председатель Совета {0} (подписано электронной подписью)',
  },
}

export const exampleData = {
  meta: { created_at: '31.12.2026 12:00' },
  created_at: '31.12.2026 12:00',
  coop: FEDERATION_EXAMPLE_COOP,
  vars: FEDERATION_EXAMPLE_VARS,
  act_number: 'АСФ-2026-12-0001',
  period_id: '2026-12',
  agreement_number: 'ФЕД-2026-0001',
  agreement_date: '01.12.2026',
  edge_key: '1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
  peer_full_name: 'Потребительский кооператив «СОДРУЖЕСТВО»',
  peer_ogrn: '1247700999888',
  peer_inn: '7701234567',
  peer_chairman_full_name: 'Соколов Сергей Сергеевич',
  peer_account: 'sodruzhestvo',
  unit: 'RUB',
  limit_mode_label: 'режим взаимных расчётов с лимитом открытого сальдо 100000.00 RUB',
  from_seq: '1',
  to_seq: '2',
  ledger_chain_hash: 'abcdef0123456789abcdef0123456789abcdef0123456789abcdef0123456789',
  outbound_total: '100000.00',
  inbound_total: '85000.00',
  offset_amount: '85000.00',
  net_amount: '15000.00',
  net_creditor_name: 'в пользу Стороны 2',
  payment_days: 5,
  by_app: [
    { app: 'marketplace', count: 2, outbound_total: '100000.00', inbound_total: '85000.00' },
  ],
  entries: [
    { seq: '1', app: 'marketplace', direction: 'Исходящее', amount: '100000.00', doc_hash: 'aaaa1111222233334444555566667777888899990000aaaabbbbccccddddeeee' },
    { seq: '2', app: 'marketplace', direction: 'Входящее', amount: '85000.00', doc_hash: 'bbbb1111222233334444555566667777888899990000aaaabbbbccccddddeeee' },
  ],
}
