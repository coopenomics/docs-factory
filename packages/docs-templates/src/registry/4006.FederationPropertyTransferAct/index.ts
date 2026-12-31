import type { IDecisionData, IGenerate, IMetaDocument } from '../../document'
import type { ICooperativeData, IVars } from '../../model'
import {
  FEDERATION_DOC_STYLE,
  FEDERATION_EXAMPLE_COOP,
  FEDERATION_EXAMPLE_DECISION,
  FEDERATION_EXAMPLE_VARS,
} from '../federationDocs'

export const registry_id = 4006

/**
 * Строго двусторонний Акт приёма-передачи имущества в рамках межкооперативного
 * взаимодействия (2 стороны, 2 подписи: Общество ↔ Пайщик-организация).
 *
 * Передача имущества в кооперации и федерации оформляется парами по цепочке:
 * на межкооперативном ребре Пайщиком выступает кооператив-партнёр как
 * юридическое лицо. Анкетные ПДн пайщиков-физлиц отсутствуют; выдача
 * конечному пайщику-физлицу оформляется отдельным двусторонним актом внутри
 * контура его кооператива.
 */
export interface Action extends IGenerate {
  registry_id: number
  act_number: string
  operation_id: string
  agreement_number: string
  agreement_date: string
  decision_id: number
  edge_key: string
  program_name: string
  branch_name?: string
  transmitter_full_name: string
  peer_full_name: string
  peer_ogrn: string
  peer_inn: string
  peer_account: string
  peer_representative_full_name: string
  sku: string
  property_title: string
  unit_of_measurement: string
  fact_quantity: string
  unit_cost: string
  total_amount: string
  currency: string
}

export type Meta = IMetaDocument & Action

export interface Model {
  meta: IMetaDocument
  coop: ICooperativeData
  vars: IVars
  decision: IDecisionData
  act_number: string
  operation_id: string
  agreement_number: string
  agreement_date: string
  edge_key: string
  program_name: string
  branch_name: string
  transmitter_full_name: string
  peer_full_name: string
  peer_ogrn: string
  peer_inn: string
  peer_account: string
  peer_representative_full_name: string
  sku: string
  property_title: string
  unit_of_measurement: string
  fact_quantity: string
  unit_cost: string
  total_amount: string
  currency: string
}

export const title = 'Акт приёма-передачи имущества в рамках межкооперативного взаимодействия'
export const description = 'Двусторонний первичный акт передачи имущества между Обществом и Пайщиком — потребительским обществом по федеративному ребру'

export const context = `<div class="digital-document">
<div class="doc-head"><h1>{% trans 'title' %}</h1><p class="doc-sub">{% trans 'subtitle', act_number, operation_id %}</p></div>
<div class="doc-city-date"><span>г. {{ coop.city }}</span><span>{{ created_at }}</span></div>
<p class="doc-clause">{% trans 'preamble', vars.full_abbr, vars.name, coop.details.ogrn, coop.details.inn, transmitter_full_name, peer_full_name, peer_ogrn, peer_inn, peer_representative_full_name, agreement_date, agreement_number, decision.date, decision.id %}</p>
<h3>{% trans 's1_title' %}</h3>
<p class="doc-clause">{% trans 's1_1', edge_key, program_name %}</p>
<table class="kv"><tbody>
<tr><th>{% trans 'row_sku' %}</th><td>{{ sku }}</td></tr>
<tr><th>{% trans 'row_title' %}</th><td>{{ property_title }}</td></tr>
<tr><th>{% trans 'row_form' %}</th><td>{% trans 'row_form_value' %}</td></tr>
<tr><th>{% trans 'row_unit' %}</th><td>{{ unit_of_measurement }}</td></tr>
<tr><th>{% trans 'row_qty' %}</th><td>{{ fact_quantity }}</td></tr>
<tr><th>{% trans 'row_unit_cost', currency %}</th><td>{{ unit_cost }}</td></tr>
<tr><th>{% trans 'row_total', currency %}</th><td>{{ total_amount }}</td></tr>
</tbody></table>
<p class="doc-clause">{% trans 's1_2', total_amount, currency %}</p>
<p class="doc-clause">{% trans 's1_3' %}</p>
<h3>{% trans 's2_title' %}</h3>
<p class="doc-clause">{% trans 's2_1' %}</p>
<p class="doc-clause">{% trans 's2_2' %}</p>
<h3>{% trans 's3_title' %}</h3>
<p class="doc-clause">{% trans 's3_1' %}</p>
<h3>{% trans 's4_title' %}</h3>
<table class="kv"><tbody>
<tr><th>{% trans 'side_1' %}</th><td>{{ vars.full_abbr }} «{{ vars.name }}», ОГРН {{ coop.details.ogrn }}, ИНН {{ coop.details.inn }}, учётная запись Узла: {{ meta.coopname }}{% if branch_name %}, кооперативный участок: {{ branch_name }}{% endif %}</td></tr>
<tr><th>{% trans 'side_2' %}</th><td>{{ peer_full_name }}, ОГРН {{ peer_ogrn }}, ИНН {{ peer_inn }}, учётная запись Узла: {{ peer_account }}</td></tr>
</tbody></table>
<div class="sign-block">
<p>{% trans 'sign_transferred', transmitter_full_name %}</p>
<p>{% trans 'sign_received', peer_representative_full_name %}</p>
</div>
</div>${FEDERATION_DOC_STYLE}`

export const translations = {
  ru: {
    title: 'Акт приёма-передачи имущества в рамках межкооперативного взаимодействия',
    subtitle: '№ {0} (операция {1})',
    preamble: '{0} «{1}» (ОГРН {2}, ИНН {3}), именуемое в дальнейшем «Общество», в лице уполномоченного представителя {4}, действующего на основании Устава (доверенности), с одной стороны, и {5} (ОГРН {6}, ИНН {7}), являющееся пайщиком — юридическим лицом Общества и именуемое в дальнейшем «Пайщик», в лице уполномоченного представителя {8}, действующего на основании Устава (доверенности), с другой стороны, совместно именуемые «Стороны», во исполнение Соглашения о федеративном взаимодействии от {9} № {10} и решения Совета Общества (протокол от {11} № {12}), руководствуясь Законом Российской Федерации от 19.06.1992 № 3085-1 «О потребительской кооперации (потребительских обществах, их союзах) в Российской Федерации», частью 2 статьи 9 Федерального закона от 06.12.2011 № 402-ФЗ «О бухгалтерском учёте» и частью 2 статьи 6 Федерального закона от 06.04.2011 № 63-ФЗ «Об электронной подписи», составили настоящий Акт приёма-передачи имущества (далее — Акт) о нижеследующем.',
    s1_title: '1. Предмет передачи и сведения об имуществе',
    s1_1: '1.1. В рамках участия в хозяйственной деятельности и исполнения обязательств по Федеративной связи (ключ ребра: {0}; целевая потребительская программа: «{1}») Общество передало, а Пайщик принял в счёт возврата паевого взноса следующее имущество:',
    row_sku: 'Артикул / идентификатор позиции',
    row_title: 'Наименование имущества',
    row_form: 'Форма имущества',
    row_form_value: 'Материальный объект (имущество в натуральной форме)',
    row_unit: 'Единица отпуска',
    row_qty: 'Фактическое количество',
    row_unit_cost: 'Стоимость единицы отпуска, {0}',
    row_total: 'Общая стоимость переданного имущества, {0}',
    s1_2: '1.2. Передача имущества является хозяйственной операцией внутри контура потребительской кооперации в счёт возврата паевого взноса Пайщика в размере {0} {1} и отражается в Книге взаимных обязательств Сторон по Федеративной связи. Настоящий Акт не оформляет коммерческую сделку купли-продажи.',
    s1_3: '1.3. Пайщик принял имущество, указанное в пункте 1.1 настоящего Акта, в согласованном количестве и надлежащем качестве. Претензий к качеству, комплектности и количеству переданного имущества на момент подписания настоящего Акта Стороны не имеют.',
    s2_title: '2. Электронная форма и защита персональных данных',
    s2_1: '2.1. Настоящий Акт является двусторонним первичным учётным документом и считается оформленным с момента подписания электронными подписями обеих Сторон в порядке, установленном Соглашением о федеративном взаимодействии (включая автоматическую электронную подпись информационной системы Стороны по части 5 статьи 12 Федерального закона от 06.04.2011 № 63-ФЗ «Об электронной подписи»).',
    s2_2: '2.2. В соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных» настоящий Акт не содержит анкетных персональных данных пайщиков — физических лиц. Дальнейшая выдача имущества физическому лицу — пайщику Пайщика оформляется отдельным двусторонним актом внутри контура Пайщика.',
    s3_title: '3. Уведомления, изменение и разрешение споров',
    s3_1: '3.1. Изменение содержания настоящего Акта после его подписания обеими Сторонами не допускается. Уведомления, бессрочное хранение электронного комплекта документа и разрешение споров осуществляются в порядке, предусмотренном Соглашением о федеративном взаимодействии.',
    s4_title: '4. Реквизиты и подписи Сторон',
    side_1: 'Общество (Передающая сторона)',
    side_2: 'Пайщик (Принимающая сторона)',
    sign_transferred: 'Передал (от Общества): {0} (подписано электронной подписью)',
    sign_received: 'Получил (от Пайщика): {0} (подписано электронной подписью)',
  },
}

export const exampleData = {
  meta: { created_at: '31.12.2026 12:00', coopname: 'voskhod' },
  created_at: '31.12.2026 12:00',
  coop: FEDERATION_EXAMPLE_COOP,
  vars: FEDERATION_EXAMPLE_VARS,
  decision: FEDERATION_EXAMPLE_DECISION,
  act_number: 'АПФ-2026-12-0001',
  operation_id: 'HOLD-2026-12-0001',
  agreement_number: 'ФЕД-2026-0001',
  agreement_date: '01.12.2026',
  edge_key: '1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
  program_name: 'Стол заказов',
  branch_name: 'КУ-МОСКВА-1',
  transmitter_full_name: 'Муравьёв Алексей Николаевич',
  peer_full_name: 'Потребительский кооператив «СОДРУЖЕСТВО»',
  peer_ogrn: '1247700999888',
  peer_inn: '7701234567',
  peer_account: 'sodruzhestvo',
  peer_representative_full_name: 'Соколов Сергей Сергеевич',
  sku: 'OIL-001',
  property_title: 'Масло сливочное фермерское, 500 г',
  unit_of_measurement: 'уп.',
  fact_quantity: '2',
  unit_cost: '450.00',
  total_amount: '900.00',
  currency: 'RUB',
}
