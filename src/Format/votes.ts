/**
 * Итоги голосований для текста документа: решения совета, общие собрания,
 * вопросы повестки (шаг 2 фабрики v2). Чистые функции над уже прочитанными
 * данными; чтение голосов и строк собрания — в слое источников.
 */
import type { Interfaces, MeetContract } from 'cooptypes'
import type { IDecisionData, IMeetExtended, IQuestionExtended } from '@coopenomics/docs-templates'
import type { IDecisionVotes } from '../Sources'
import { formatDateTime } from '../Utils'
import { splitCreatedAt } from '../Utils/documentCreatedAt'

/** Действие голоса или снятия голоса из истории цепи — нужные подсчёту поля. */
export interface IVoteAction {
  block_num?: number | string
  global_sequence?: number | string
  data: { username?: string, member?: string }
}

interface IVoteEntry {
  action: IVoteAction
  kind: 'for' | 'against' | 'cancel'
}

/** Порядок действий в цепи: блок, затем сквозной номер действия внутри цепи. */
function chainOrder(a: IVoteAction, b: IVoteAction): number {
  const block = Number(a.block_num ?? 0) - Number(b.block_num ?? 0)
  if (block !== 0)
    return block
  if (a.global_sequence == null || b.global_sequence == null)
    return 0
  const left = BigInt(a.global_sequence)
  const right = BigInt(b.global_sequence)
  return left === right ? 0 : left < right ? -1 : 1
}

/**
 * Действующие голоса по решению совета.
 *
 * Член совета снимает свой голос действием `cancelvote`: снятие аннулирует
 * последний действующий голос этого члена совета, и в протоколе от него не
 * остаётся следа, пока он не проголосует снова. Голоса считаются по истории
 * действий, а не по строке решения: когда голосование и утверждение
 * проходят в одном блоке, строки решения в цепи уже нет.
 *
 * Без снятий результат равен числу действий «за» и «против», как до
 * появления снятия голоса, поэтому старые протоколы пересобираются теми же.
 */
export function activeDecisionVotes(votesFor: IVoteAction[], votesAgainst: IVoteAction[], cancels: IVoteAction[]): IDecisionVotes {
  const entries: IVoteEntry[] = [
    ...votesFor.map(action => ({ action, kind: 'for' as const })),
    ...votesAgainst.map(action => ({ action, kind: 'against' as const })),
    ...cancels.map(action => ({ action, kind: 'cancel' as const })),
  ].sort((a, b) => chainOrder(a.action, b.action))

  const active = new Map<string, Array<'for' | 'against'>>()
  for (const { action, kind } of entries) {
    const member = String(action.data.username ?? action.data.member ?? '')
    const votes = active.get(member) ?? []
    if (kind === 'cancel')
      votes.pop()
    else
      votes.push(kind)
    active.set(member, votes)
  }

  let votes_for = 0
  let votes_against = 0
  for (const votes of active.values()) {
    for (const side of votes) {
      if (side === 'for')
        votes_for++
      else
        votes_against++
    }
  }
  return { votes_for, votes_against }
}

/**
 * Решение совета по голосам из действий цепи. Заседание совета заочное:
 * повестку получают все члены совета, и все они участвуют в заседании. Кто не
 * проголосовал, записан воздержавшимся, поэтому участников столько же,
 * сколько членов совета, и кворум составляет 100 %.
 */
export function decisionData(votes: IDecisionVotes, totalMembers: number, decision_id: number, created_at: string, timezone: string): IDecisionData {
  const { votes_for, votes_against } = votes
  const total_voters = votes_for + votes_against
  const votes_abstained = totalMembers - total_voters
  const participants = total_voters + votes_abstained
  const voters_percent: number = Number.parseFloat((participants / totalMembers * 100).toFixed(0))

  const { date, time } = splitCreatedAt(created_at, timezone)

  return {
    id: decision_id,
    date,
    time,
    votes_for,
    votes_against,
    votes_abstained,
    voters_percent,
  }
}

/**
 * Решение общего собрания: кворум берётся из собрания, а голоса «за» и
 * «против» лежат в каждом вопросе отдельно, поэтому здесь они нулевые.
 */
export function generalMeetingDecisionData(meet: Interfaces.Meet.IMeet, created_at: string, timezone: string): IDecisionData {
  const { date, time } = splitCreatedAt(created_at, timezone)

  return {
    id: Number(meet.id),
    date,
    time,
    votes_for: 0,
    votes_against: 0,
    votes_abstained: 0,
    voters_percent: Number(meet.current_quorum_percent),
  }
}

/** Строка собрания с датами для человека и именами председателя и секретаря. */
export function extendMeet(meet: MeetContract.Tables.Meets.IOutput, presiderFullName: string, secretaryFullName: string): IMeetExtended {
  return {
    ...meet,
    current_quorum_percent: Number(Number(meet.current_quorum_percent).toFixed(1)),
    close_at_datetime: formatDateTime(meet.close_at),
    open_at_datetime: formatDateTime(meet.open_at),
    presider_full_name: presiderFullName,
    secretary_full_name: secretaryFullName,
  }
}

/** Вопросы собрания с итогами: доли голосов и признак принятия (больше половины «за»). */
export function extendQuestions(questions: MeetContract.Tables.Questions.IOutput[]): IQuestionExtended[] {
  return questions.map((question) => {
    const votesFor = Number(question.counter_votes_for)
    const votesAgainst = Number(question.counter_votes_against)
    const votesAbstained = Number(question.counter_votes_abstained)
    const votesTotal = votesFor + votesAgainst + votesAbstained

    // Без голосов все доли нулевые: деления на ноль нет.
    const percent = (value: number): number => (votesTotal === 0 ? 0 : Math.round((value / votesTotal) * 100))

    return {
      ...question,
      votes_total: votesTotal,
      votes_for_percent: percent(votesFor),
      votes_against_percent: percent(votesAgainst),
      votes_abstained_percent: percent(votesAbstained),
      is_accepted: votesTotal > 0 && votesFor > votesTotal / 2,
    } as IQuestionExtended
  })
}

/** Как пайщик проголосовал по вопросу; не найден ни в одном списке — воздержался. */
export function userVote(question: MeetContract.Tables.Questions.IOutput, username: string): 'for' | 'against' | 'abstained' {
  if (question.voters_for && question.voters_for.includes(username))
    return 'for'
  if (question.voters_against && question.voters_against.includes(username))
    return 'against'
  return 'abstained'
}

/**
 * Кооператив в форме собрания (компонент 76 «Общее собрание уполномоченных»).
 *
 * Шаблоны собрания выбирают текст «собрания пайщиков» или «собрания
 * уполномоченных» по `coop.is_branched`. С выпуска формы собрания запись
 * собрания в цепи несёт форму, закреплённую при одобрении советом (`form`), и
 * документ следует ей: протокол собрания пайщиков остаётся протоколом собрания
 * пайщиков, даже если к закрытию у кооператива стало три участка. Собрание,
 * одобренное до появления формы, следует флагу кооператива, как прежде.
 */
export function meetCooperative<C extends { is_branched: boolean }>(coop: C, meet: object): C {
  const form = (meet as { form?: { is_branched?: boolean | number | string } | null }).form
  if (!form)
    return coop
  return { ...coop, is_branched: Boolean(Number(form.is_branched)) }
}
