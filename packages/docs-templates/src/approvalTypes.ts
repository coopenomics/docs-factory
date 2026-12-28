/**
 * Одобрение председателя совета, доступное для автоматизации роботом.
 */
export interface IApprovalTypeInfo {
  /** Имя типа одобрения в контракте soviet (`soviet::createapprv`). */
  type: string
  /** Название одобрения человеческим языком. */
  title: string
  /** Что именно одобряет и подписывает председатель. */
  description: string
  /** Контракт-инициатор, которому `soviet::confirmapprv` отправляет обратный вызов. */
  callback_contract: string
  /** Действие обратного вызова при подтверждении одобрения. */
  callback_action_approve: string
  /**
   * Расширение, которое приносит это одобрение, — имя из реестра расширений
   * платформы (`extensions.registry.ts`). `null` — ядро: одобрение доступно
   * любому кооперативу без установки дополнительных расширений.
   */
  extension: 'capital' | 'market' | 'trustee' | 'edubridge' | null
}

/**
 * ЕДИНСТВЕННОЕ место, где перечислены одобрения председателя, доступные
 * автоматизации роботом совета.
 *
 * Тип входит в реестр, когда контракт заводит одобрение через
 * `Soviet::create_approval` (`soviet::createapprv`).
 *
 * ПОДДЕРЖИВАТЬ ЗДЕСЬ. При добавлении нового вызова `create_approval` в контрактах
 * необходимо внести тип в `approval_actions` (`contracts/cpp/lib/consts.hpp`) и в
 * этот файл. Забыть не даёт гейт
 * `components/controller/tests/unit/soviet/approval-types-registry.test.ts` в
 * mono: он вычитывает все вызовы `create_approval` из исходников контрактов
 * и падает, если тип не описан в реестре.
 */
export const approvalTypesRegistry: Record<string, IApprovalTypeInfo> = {
  createappndx: {
    type: 'createappndx',
    title: 'Допуск к проекту по приложению Благороста',
    description: 'Заявление пайщика на допуск к участию в проекте по программе «Благорост».',
    callback_contract: 'capital',
    callback_action_approve: 'apprvappndx',
    extension: 'capital',
  },
  regcontrib: {
    type: 'regcontrib',
    title: 'Договор УХД по приложению Благороста',
    description: 'Договор участия в хозяйственной деятельности пайщика по программе «Благорост».',
    callback_contract: 'capital',
    callback_action_approve: 'approvereg',
    extension: 'capital',
  },
  createinvest: {
    type: 'createinvest',
    title: 'Заявление на инвестицию в проект по приложению Благороста',
    description: 'Заявление пайщика о внесении инвестиции в проект программы «Благорост».',
    callback_contract: 'capital',
    callback_action_approve: 'approveinvst',
    extension: 'capital',
  },
  createresult: {
    type: 'createresult',
    title: 'Внесение РИД по проекту Благороста',
    description: 'Заявление пайщика о внесении результата интеллектуальной деятельности по проекту программы «Благорост».',
    callback_contract: 'capital',
    callback_action_approve: 'approverslt',
    extension: 'capital',
  },
  act1result: {
    type: 'act1result',
    title: 'Акт приёма-передачи РИД в «Благорост»',
    description: 'Акт приёма-передачи результата интеллектуальной деятельности в программу «Благорост».',
    callback_contract: 'capital',
    callback_action_approve: 'signact2',
    extension: 'capital',
  },
  createpgprp: {
    type: 'createpgprp',
    title: 'Заявление о паевом взносе имуществом в «Благорост»',
    description: 'Заявление пайщика о внесении паевого взноса имуществом в программу «Благорост».',
    callback_contract: 'capital',
    callback_action_approve: 'approvepgprp',
    extension: 'capital',
  },
  act1pgprp: {
    type: 'act1pgprp',
    title: 'Акт приёма-передачи имущества в «Благорост»',
    description: 'Акт приёма-передачи имущества в программу «Благорост».',
    callback_contract: 'capital',
    callback_action_approve: 'act2pgprp',
    extension: 'capital',
  },
  createpjprp: {
    type: 'createpjprp',
    title: 'Паевой взнос имуществом в проект «Благороста»',
    description: 'Запрос одобрения на внесение паевого взноса имуществом в проект программы «Благорост».',
    callback_contract: 'capital',
    callback_action_approve: 'approvepjprp',
    extension: 'capital',
  },
  createdebt: {
    type: 'createdebt',
    title: 'Заявление на ссуду по программе «Благорост»',
    description: 'Заявление пайщика на получение ссуды под будущее задание в программе «Благорост».',
    callback_contract: 'capital',
    callback_action_approve: 'approvedebt',
    extension: 'capital',
  },
  signcontract: {
    type: 'signcontract',
    title: 'Договор УХД преподавателя по программе «Образование»',
    description: 'Договор участия в хозяйственной деятельности преподавателя по ЦПП «Образование».',
    callback_contract: 'edubridge',
    callback_action_approve: 'apprvcontr',
    extension: 'edubridge',
  },
  signridact: {
    type: 'signridact',
    title: 'Акт приёма-передачи результата работы преподавателя по программе «Образование»',
    description: 'Акт приёма-передачи результата интеллектуальной деятельности преподавателя по ЦПП «Образование».',
    callback_contract: 'edubridge',
    callback_action_approve: 'apprvridact',
    extension: 'edubridge',
  },
  act1iprop: {
    type: 'act1iprop',
    title: 'Акт приёма-передачи имущества в кооперативный участок',
    description: 'Акт приёма-передачи имущества паевым взносом в кооперативный участок Стола заказов.',
    callback_contract: 'marketplace',
    callback_action_approve: 'apprvipact',
    extension: 'market',
  },
  branchliab: {
    type: 'branchliab',
    title: 'Договор о материальной ответственности председателя участка',
    description: 'Договор о полной материальной ответственности председателя кооперативного участка.',
    callback_contract: 'branch',
    callback_action_approve: 'apprliab',
    extension: 'trustee',
  },
  branchauth: {
    type: 'branchauth',
    title: 'Доверенность председателю кооперативного участка',
    description: 'Доверенность председателю кооперативного участка на представление кооператива.',
    callback_contract: 'branch',
    callback_action_approve: 'apprauth',
    extension: 'trustee',
  },
}

/**
 * Одобрения, доступные кооперативу: ядровые плюс те, чьё расширение установлено.
 */
export function approvalTypesForExtensions(installedExtensions: readonly string[]): IApprovalTypeInfo[] {
  const installed = new Set(installedExtensions)
  return Object.values(approvalTypesRegistry).filter(
    info => info.extension === null || installed.has(info.extension),
  )
}

/** Расширения, от установки которых зависит хотя бы одно одобрение реестра. */
export function approvalTypeExtensions(): string[] {
  const names = Object.values(approvalTypesRegistry)
    .map(info => info.extension)
    .filter((name): name is NonNullable<IApprovalTypeInfo['extension']> => name !== null)
  return [...new Set(names)]
}

/** Поиск записи реестра одобрений по паре `callback_contract` + `callback_action_approve`. */
export function approvalTypeByCallback(
  callbackContract: string,
  callbackActionApprove: string,
): IApprovalTypeInfo | undefined {
  return Object.values(approvalTypesRegistry).find(
    info => info.callback_contract === callbackContract && info.callback_action_approve === callbackActionApprove,
  )
}
