import { describe, expect, it } from 'vitest'
import type { IActionQuery, IChainDataSource } from '../src/DataSource'
import type { IFactoryStorage } from '../src/Storage'
import { type IVoteAction, activeDecisionVotes, decisionData } from '../src/Format/votes'
import { FactorySources } from '../src/Sources'

/**
 * Снятие голоса членом совета (задача C28-104): протокол решения совета
 * считает только действующие голоса. Снятие (`cancelvote`) аннулирует
 * последний голос этого члена совета; без снятий подсчёт прежний.
 */

let sequence = 0
function act(member: string, block: number, field: 'username' | 'member' = 'username'): IVoteAction {
  sequence++
  return { block_num: block, global_sequence: String(sequence), data: { [field]: member } }
}

describe('действующие голоса по решению совета', () => {
  it('без снятий — число действий «за» и «против», как в старых протоколах', () => {
    // Эталоны фабрики держат повторные голоса одного члена совета: их число
    // не должно меняться.
    const votesFor = [act('ant', 1), act('ant', 1), act('petr', 2)]
    const votesAgainst = [act('anna', 3)]
    expect(activeDecisionVotes(votesFor, votesAgainst, [])).toEqual({ votes_for: 3, votes_against: 1 })
  })

  it('снятый голос «против» и новый голос «за» — в протоколе только «за»', () => {
    const against = act('ant', 10)
    const cancel = act('ant', 11, 'member')
    const vote = act('ant', 12)
    expect(activeDecisionVotes([vote], [against], [cancel])).toEqual({ votes_for: 1, votes_against: 0 })
  })

  it('голос снят и не подан заново — следа в подсчёте нет', () => {
    const against = act('ant', 20)
    const cancel = act('ant', 21, 'member')
    expect(activeDecisionVotes([], [against], [cancel])).toEqual({ votes_for: 0, votes_against: 0 })
  })

  it('снятие касается только своего члена совета', () => {
    const antAgainst = act('ant', 30)
    const petrFor = act('petr', 30)
    const antCancel = act('ant', 31, 'member')
    const antFor = act('ant', 32)
    expect(activeDecisionVotes([petrFor, antFor], [antAgainst], [antCancel])).toEqual({ votes_for: 2, votes_against: 0 })
  })

  it('голос, снятие и новый голос в одном блоке упорядочены сквозным номером действия', () => {
    // История отдаёт действия от свежих к старым; внутри блока порядок задаёт global_sequence.
    const against = act('ant', 40)
    const cancel = act('ant', 40, 'member')
    const vote = act('ant', 40)
    expect(activeDecisionVotes([vote], [against], [cancel])).toEqual({ votes_for: 1, votes_against: 0 })
    // Обратный случай: голос «за» снят и подан «против».
    const voteFor = act('ant', 41)
    const cancel2 = act('ant', 41, 'member')
    const voteAgainst = act('ant', 41)
    expect(activeDecisionVotes([voteFor], [voteAgainst], [cancel2])).toEqual({ votes_for: 0, votes_against: 1 })
  })

  it('снятый голос переходит в воздержавшиеся, кворум не меняется', () => {
    const votes = activeDecisionVotes([act('petr', 50)], [act('ant', 50)], [act('ant', 51, 'member')])
    const data = decisionData(votes, 3, 7, '2026-12-07T10:00:00.000Z', 'Europe/Moscow')
    expect(data).toMatchObject({ votes_for: 1, votes_against: 0, votes_abstained: 2, voters_percent: 100 })
  })
})

describe('источник голосов decisionVotes — голоса для протокола из истории цепи', () => {
  function sourcesWith(actions: Record<string, IVoteAction[]>): { sources: FactorySources, queries: IActionQuery[] } {
    const queries: IActionQuery[] = []
    const chain: IChainDataSource = {
      getTableRows: async () => [],
      getActions: async <T>(query: IActionQuery) => {
        queries.push(query)
        // История отдаёт действия от свежих к старым.
        return [...(actions[query.name ?? ''] ?? [])].reverse() as T[]
      },
      getCurrentBlock: async () => 0,
    }
    return { sources: new FactorySources({} as IFactoryStorage, () => chain), queries }
  }

  it('читает голоса и снятия по решению и кооперативу и считает действующие', async () => {
    const { sources, queries } = sourcesWith({
      voteagainst: [act('ant', 60)],
      cancelvote: [act('ant', 61, 'member')],
      votefor: [act('ant', 62), act('petr', 62)],
    })
    expect(await sources.decisionVotes('voskhod', 118)).toEqual({ votes_for: 2, votes_against: 0 })
    expect(queries.map(q => q.name).sort()).toEqual(['cancelvote', 'voteagainst', 'votefor'])
    for (const q of queries)
      expect(q.data).toEqual({ decision_id: '118', coopname: 'voskhod' })
  })

  it('все голоса «за» сняты — фабрика отказывает в протоколе', async () => {
    const { sources } = sourcesWith({
      votefor: [act('ant', 70)],
      cancelvote: [act('ant', 71, 'member')],
    })
    await expect(sources.decisionVotes('voskhod', 119)).rejects.toThrow('Голоса за решение не найдены')
  })
})
