/**
 * Общие стили, переводы и утилиты для шаблонов Федерации v4.0 (4000–4006).
 *
 * Заголовок документа соответствует правилу от 18.11.2026:
 *  - `<h1>` без собственного `font-size`, выравнивание по центру;
 *  - без капслока в заголовке, без `text-align: justify` и без `white-space: pre-wrap`.
 */
export const FEDERATION_DOC_STYLE = `<style>
.digital-document { padding: 20px; line-height: 1.45; }
h1 { margin: 0px; text-align: center; }
h2, h3 { margin: 16px 0 8px 0; }
.doc-head { text-align: center; margin-bottom: 16px; }
.doc-sub { margin: 6px 0 0 0; text-align: center; }
.doc-city-date { display: flex; justify-content: space-between; margin: 12px 0 16px 0; }
.doc-clause { margin: 8px 0; }
table { width: 100%; border-collapse: collapse; margin: 12px 0 16px 0; }
th, td { border: 1px solid #ccc; padding: 8px; text-align: left; word-wrap: break-word; overflow-wrap: break-word; vertical-align: top; }
th { background-color: #f4f4f4; font-weight: bold; }
.kv th { width: 32%; }
.sign-block { margin-top: 24px; }
.sign-block p { margin: 4px 0; }
</style>`

export const FEDERATION_PROTOCOL_COMMON_RU = {
  protocol_number: 'Протокол № {0}',
  council_meeting_name: 'Собрания Совета {0} «{1}»',
  meeting_format: 'Форма проведения',
  meeting_format_value: 'Заочная',
  meeting_place: 'Место проведения',
  meeting_date: 'Дата проведения',
  opening_time: 'Время открытия',
  council_members: 'Члены Совета',
  chairman_of_the_council: 'Председатель Совета',
  member_of_the_council: 'Член Совета',
  meeting_legality: 'Правомочность собрания',
  voting_results: 'Количество голосов составляет {0} % от общего числа членов Совета.',
  quorum: 'Кворум для принятия решений по вопросам повестки дня имеется (статья 19 Закона Российской Федерации от 19.06.1992 № 3085-1).',
  chairman_of_the_meeting: 'Председатель собрания Совета: {0} {1} {2}.',
  agenda: 'Повестка дня',
  question_header: 'Вопрос',
  heard: 'Слушали',
  voting: 'Голосование',
  vote_results: 'По первому вопросу повестки дня проголосовали:',
  votes_for: 'За',
  votes_against: 'Против',
  votes_abstained: 'Воздержался',
  decision_made: 'Решили',
  closing_time: 'Время закрытия собрания Совета: {0}.',
  signature: 'Документ подписан электронной подписью.',
  chairman: 'Председатель Совета',
} as const

export const FEDERATION_PROTOCOL_CONTEXT = `<div class="digital-document">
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
<p class="doc-clause">{% trans 'heard_text', coop.chairman.last_name, coop.chairman.first_name, coop.chairman.middle_name, peer_full_name, peer_account, edge_key_short, reason %}</p>
<h3>{% trans 'voting' %}</h3>
<p class="doc-clause">{% trans 'vote_results' %}</p>
<table class="kv"><tbody>
<tr><th>{% trans 'votes_for' %}</th><td>{{ decision.votes_for }}</td></tr>
<tr><th>{% trans 'votes_against' %}</th><td>{{ decision.votes_against }}</td></tr>
<tr><th>{% trans 'votes_abstained' %}</th><td>{{ decision.votes_abstained }}</td></tr>
</tbody></table>
<h3>{% trans 'decision_made' %}</h3>
<p class="doc-clause">{% trans 'decision_p1', peer_full_name, peer_account, edge_key_short, reason %}</p>
<p class="doc-clause">{% trans 'decision_p2' %}</p>
<p class="doc-clause">{% trans 'decision_p3' %}</p>
<p class="doc-clause">{% trans 'closing_time', decision.time %}</p>
<div class="sign-block"><p>{% trans 'signature' %}</p><p>{% trans 'chairman' %}: {{ coop.chairman.last_name }} {{ coop.chairman.first_name }} {{ coop.chairman.middle_name }}</p></div>
</div>${FEDERATION_DOC_STYLE}`

export const FEDERATION_EXAMPLE_COOP = {
  city: 'Москва',
  full_name: 'Потребительский кооператив «ВОСХОД»',
  short_name: 'ПК «ВОСХОД»',
  full_address: 'г. Москва, ул. Смольная, д. 3, кв. 84',
  email: 'coopenomics@yandex.ru',
  details: {
    inn: '9728130611',
    ogrn: '1247700283346',
  },
  chairman: {
    last_name: 'Муравьёв',
    first_name: 'Алексей',
    middle_name: 'Николаевич',
  },
  members: [
    { last_name: 'Муравьёв', first_name: 'Алексей', middle_name: 'Николаевич', is_chairman: true },
    { last_name: 'Иванов', first_name: 'Иван', middle_name: 'Иванович', is_chairman: false },
    { last_name: 'Петров', first_name: 'Пётр', middle_name: 'Петрович', is_chairman: false },
  ],
}

export const FEDERATION_EXAMPLE_VARS = {
  name: 'ВОСХОД',
  full_abbr: 'Потребительский кооператив',
  full_abbr_genitive: 'Потребительского кооператива',
  short_abbr: 'ПК',
}

export const FEDERATION_EXAMPLE_DECISION = {
  id: '1',
  date: '31.12.2026',
  time: '12:00',
  votes_for: '3',
  votes_against: '0',
  votes_abstained: '0',
  voters_percent: '100',
}

export function federationManifestModeLabel(mode: string): string {
  switch (mode.toLowerCase()) {
    case 'pinned_custom':
      return 'парно закреплённый собственный манифест совместимости'
    case 'ano_signed':
    default:
      return 'единый манифест совместимости, подписанный оператором стандарта'
  }
}
