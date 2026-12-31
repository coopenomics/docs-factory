/**
 * Документы Федерации цифровых кооперативов v4.0 (задача 99D-9):
 *  - 4000: Соглашение о федеративном взаимодействии (договор УХД);
 *  - 4001–4004: протоколы Совета (iclink, icpause, icresume, icsuspend);
 *  - 4005: Единый двусторонний Акт сверки и соглашение о зачёте;
 *  - 4006: Двусторонний Акт приёма-передачи имущества между кооперативами.
 *
 * Каждая сборка сверяется со снимком в test/golden/<номер>.
 */
import { beforeAll, describe, expect, it } from 'vitest'
import { Registry, decisionTypesRegistry } from '@coopenomics/docs-templates'
import { generator, testStorage } from './utils'
import { testDocumentGeneration } from './utils/testDocument'

beforeAll(async () => {
  await generator.connect(testStorage())
})

const EDGE_KEY = '1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b'
const SELF_CHAIN_ID = '1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b'
const PEER_CHAIN_ID = '2a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2c'
const MANIFEST_HASH = '9f8e7d6c5b4a392817161514131211100f0e0d0c0b0a09080706050403020100'
const LEDGER_HASH = 'abcdef0123456789abcdef0123456789abcdef0123456789abcdef0123456789'

const PEER = {
  peer_full_name: 'Потребительский кооператив «СОДРУЖЕСТВО»',
  peer_ogrn: '1247700999888',
  peer_inn: '7701234567',
  peer_address: 'г. Казань, ул. Баумана, д. 10',
  peer_email: 'info@sodruzhestvo.coop',
  peer_chairman_full_name: 'Соколов Сергей Сергеевич',
  peer_account: 'sodruzhestvo',
  peer_chain_id: PEER_CHAIN_ID,
}

describe('документы Федерации v4.0 (4000–4006)', () => {
  it('реестр решений робота содержит iclink, icpause, icresume и icsuspend', () => {
    expect(decisionTypesRegistry.iclink).toMatchObject({
      type: 'iclink',
      protocol_registry_id: Registry.FederationLinkDecision.registry_id,
      extension: 'federation',
    })
    expect(decisionTypesRegistry.icpause).toMatchObject({
      type: 'icpause',
      protocol_registry_id: Registry.FederationPauseDecision.registry_id,
      extension: 'federation',
    })
    expect(decisionTypesRegistry.icresume).toMatchObject({
      type: 'icresume',
      protocol_registry_id: Registry.FederationResumeDecision.registry_id,
      extension: 'federation',
    })
    expect(decisionTypesRegistry.icsuspend).toMatchObject({
      type: 'icsuspend',
      protocol_registry_id: Registry.FederationSuspendDecision.registry_id,
      extension: 'federation',
    })
  })

  it('4000 Соглашение о федеративном взаимодействии', async () => {
    const doc = await testDocumentGeneration<Registry.FederationAgreement.Action>({
      registry_id: Registry.FederationAgreement.registry_id,
      coopname: 'voskhod',
      username: 'ant',
      agreement_number: 'ФЕД-2026-0001',
      edge_key: EDGE_KEY,
      protocol_number: '41',
      protocol_date: '31.12.2026',
      ...PEER,
      peer_protocol_number: '12',
      peer_protocol_date: '31.12.2026',
      self_chain_id: SELF_CHAIN_ID,
      accounting_unit: 'RUB',
      open_balance_limit: '100000.0000 RUB',
      manifest_mode: 'ano_signed',
      manifest_hash: MANIFEST_HASH,
      protocol_min: 1,
      protocol_max: 1,
    })
    expect(doc.html).toContain('Соглашение о федеративном взаимодействии')
    expect(doc.html).toContain('статьёй 410 ГК РФ')
  })

  it('4001 Протокол Совета об установлении федеративной связи (iclink)', async () => {
    await testDocumentGeneration<Registry.FederationLinkDecision.Action>({
      registry_id: Registry.FederationLinkDecision.registry_id,
      coopname: 'voskhod',
      username: 'ant',
      decision_id: 1,
      edge_key: EDGE_KEY,
      peer_full_name: PEER.peer_full_name,
      peer_account: PEER.peer_account,
      peer_chain_id: PEER.peer_chain_id,
      accounting_unit: 'RUB',
      open_balance_limit: '100000.0000 RUB',
      manifest_mode: 'ano_signed',
      manifest_hash: MANIFEST_HASH,
      protocol_min: 1,
      protocol_max: 1,
    })
  })

  it('4002 Протокол Совета о временной приостановке федеративной связи (icpause)', async () => {
    await testDocumentGeneration<Registry.FederationPauseDecision.Action>({
      registry_id: Registry.FederationPauseDecision.registry_id,
      coopname: 'voskhod',
      username: 'ant',
      decision_id: 1,
      edge_key: EDGE_KEY,
      peer_full_name: PEER.peer_full_name,
      peer_account: PEER.peer_account,
      reason: 'временное ограничение исходящих операций по расчётному счёту кредитной организацией в рамках банковского контроля (115-ФЗ)',
    })
  })

  it('4003 Протокол Совета о возобновлении федеративной связи (icresume)', async () => {
    await testDocumentGeneration<Registry.FederationResumeDecision.Action>({
      registry_id: Registry.FederationResumeDecision.registry_id,
      coopname: 'voskhod',
      username: 'ant',
      decision_id: 1,
      edge_key: EDGE_KEY,
      peer_full_name: PEER.peer_full_name,
      peer_account: PEER.peer_account,
      reason: 'снятие ограничений по расчётному счёту и восстановление штатного режима расчётов',
    })
  })

  it('4004 Протокол Совета о выходе из федеративной связи (icsuspend)', async () => {
    await testDocumentGeneration<Registry.FederationSuspendDecision.Action>({
      registry_id: Registry.FederationSuspendDecision.registry_id,
      coopname: 'voskhod',
      username: 'ant',
      decision_id: 1,
      edge_key: EDGE_KEY,
      peer_full_name: PEER.peer_full_name,
      peer_account: PEER.peer_account,
      reason: 'добровольный выход кооператива из федеративной связи по решению Совета',
    })
  })

  it('4005 Единый двусторонний Акт сверки и соглашение о зачёте', async () => {
    const doc = await testDocumentGeneration<Registry.FederationReconciliationAct.Action>({
      registry_id: Registry.FederationReconciliationAct.registry_id,
      coopname: 'voskhod',
      username: 'ant',
      act_number: 'АСФ-2026-12-0001',
      period_id: '2026-12',
      agreement_number: 'ФЕД-2026-0001',
      agreement_date: '01.12.2026',
      edge_key: EDGE_KEY,
      peer_full_name: PEER.peer_full_name,
      peer_ogrn: PEER.peer_ogrn,
      peer_inn: PEER.peer_inn,
      peer_chairman_full_name: PEER.peer_chairman_full_name,
      peer_account: PEER.peer_account,
      unit: 'RUB',
      limit_mode: 'clearing',
      open_balance_limit: '100000.0000 RUB',
      from_seq: '1',
      to_seq: '2',
      ledger_chain_hash: LEDGER_HASH,
      outbound_total: '100000.0000',
      inbound_total: '85000.0000',
      offset_amount: '85000.0000',
      net_amount: '15000.0000',
      net_creditor_name: 'в пользу Стороны 2',
      payment_days: 5,
      by_app: [
        { app: 'marketplace', count: 2, outbound_total: '100000.0000', inbound_total: '85000.0000' },
      ],
      entries: [
        {
          seq: '1',
          app: 'marketplace',
          direction: 'outbound',
          amount: '100000.0000',
          doc_hash: 'aaaa1111222233334444555566667777888899990000aaaabbbbccccddddeeee',
        },
        {
          seq: '2',
          app: 'marketplace',
          direction: 'inbound',
          amount: '85000.0000',
          doc_hash: 'bbbb1111222233334444555566667777888899990000aaaabbbbccccddddeeee',
        },
      ],
    })
    expect(doc.html.toLowerCase()).not.toContain('клиринг')
    expect(doc.html).toContain('статьи 410 ГК РФ')
  })

  it('4006 Двусторонний Акт приёма-передачи имущества между кооперативами', async () => {
    const doc = await testDocumentGeneration<Registry.FederationPropertyTransferAct.Action>({
      registry_id: Registry.FederationPropertyTransferAct.registry_id,
      coopname: 'voskhod',
      username: 'ant',
      act_number: 'АПФ-2026-12-0001',
      operation_id: 'HOLD-2026-12-0001',
      agreement_number: 'ФЕД-2026-0001',
      agreement_date: '01.12.2026',
      decision_id: 1,
      edge_key: EDGE_KEY,
      program_name: 'Стол заказов',
      branch_name: 'КУ-МОСКВА-1',
      transmitter_full_name: 'Муравьёв Алексей Николаевич',
      peer_full_name: PEER.peer_full_name,
      peer_ogrn: PEER.peer_ogrn,
      peer_inn: PEER.peer_inn,
      peer_account: PEER.peer_account,
      peer_representative_full_name: PEER.peer_chairman_full_name,
      sku: 'OIL-001',
      property_title: 'Масло сливочное фермерское, 500 г',
      unit_of_measurement: 'уп.',
      fact_quantity: '2',
      unit_cost: '450.0000',
      total_amount: '900.0000',
      currency: 'RUB',
    })
    expect(doc.html).toContain('Передал (от Общества)')
    expect(doc.html).toContain('Получил (от Пайщика)')
    expect(doc.html).toContain('не содержит анкетных персональных данных пайщиков — физических лиц')
  })
})
