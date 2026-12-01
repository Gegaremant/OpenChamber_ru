/** Русский блок для session-cost.i18n.ts — вставляется в свежий файл апстрима. */
export const sessionCostI18n = {
  ru: {
    'settings.openchamber.sessionCost.title': 'Стоимость сессии',
    'settings.openchamber.sessionCost.field.enabled': 'Предупреждать, когда сессия становится дорогой',
    'settings.openchamber.sessionCost.field.enabledInfo': 'Стоимость в статусе Work становится жёлтой, а затем красной, когда сессия и её субагенты превышают эти суммы. Во время выполнения сессии уведомление появляется в момент превышения одной из сумм. Суммы берутся из отчёта OpenCode; оплата по подписке может их не учитывать.',
    'settings.openchamber.sessionCost.field.warnAt': 'Жёлтый при',
    'settings.openchamber.sessionCost.field.warnAtAria': 'Стоимость сессии, при которой она становится жёлтой, в долларах США',
    'settings.openchamber.sessionCost.field.criticalAt': 'Красный при',
    'settings.openchamber.sessionCost.field.criticalAtAria': 'Стоимость сессии, при которой она становится красной, в долларах США',
    'settings.openchamber.sessionCost.field.orderError': 'Жёлтая сумма должна быть меньше красной. Пока это условие не выполняется, сохраняются последние подходящие суммы.',
    'chat.toast.sessionCost.title': 'Стоимость сессии превысила {threshold}',
    'chat.toast.sessionCost.openSession': 'Открыть сессию',
  },
};
