/** Русский блок для session-cost.i18n.ts — вставляется в свежий файл апстрима. */
export const sessionCostI18n = {
  ru: {
    'settings.openchamber.sessionCost.title': 'Session cost',
    'settings.openchamber.sessionCost.field.enabled': 'Warn when a session gets expensive',
    'settings.openchamber.sessionCost.field.enabledInfo': 'The cost in Work status turns yellow, then red, once a session and its subagents pass these amounts. While a session runs, a notice appears the moment it passes one. The amounts are what OpenCode reports, which a subscription may not bill.',
    'settings.openchamber.sessionCost.field.warnAt': 'Yellow at',
    'settings.openchamber.sessionCost.field.warnAtAria': 'Session cost that turns yellow, in US dollars',
    'settings.openchamber.sessionCost.field.criticalAt': 'Red at',
    'settings.openchamber.sessionCost.field.criticalAtAria': 'Session cost that turns red, in US dollars',
    'settings.openchamber.sessionCost.field.orderError': 'Yellow must be lower than red. The last amounts that fit are kept until it is.',
    'chat.toast.sessionCost.title': 'Session cost passed {threshold}',
    'chat.toast.sessionCost.openSession': 'Open session',
  },
};
