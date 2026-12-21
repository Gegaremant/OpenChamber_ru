/** Русский блок для compaction-settings.i18n.ts — вставляется в свежий файл апстрима. */
export const compactionSettingsI18n = {
  ru: {
    'settings.openchamber.defaults.compaction.title': 'Компактизация',
    'settings.openchamber.defaults.compaction.auto': 'Компактизировать автоматически',
    'settings.openchamber.defaults.compaction.autoInfo': 'OpenCode сам подводит итог сессии по мере приближения к лимиту контекста модели, и ещё раз — когда провайдер отклоняет запрос как слишком длинный. При выключении только /compact выполняет компактизацию, а сессия, достигшая лимита, останавливается с ошибкой.',
    'settings.openchamber.defaults.compaction.projectNote': 'Применяется ко всем проектам. Проект, у которого в собственной конфигурации OpenCode заданы эти значения, сохраняет свои настройки.',
    'settings.openchamber.defaults.compaction.buffer': 'Запас перед лимитом',
    'settings.openchamber.defaults.compaction.bufferInfo': 'Доля окна контекста модели, которая остаётся свободной. Компактизация начинается, когда заполняется остальное, поэтому 20% означает компактизацию при заполнении 80%. По умолчанию OpenCode оставляет 15% свободными, минимум 16К.',
    'settings.openchamber.defaults.compaction.bufferDefault': 'По умолчанию (15%)',
    'settings.openchamber.defaults.compaction.keep': 'Сохраняемый недавний контекст',
    'settings.openchamber.defaults.compaction.keepInfo': 'Сколько последних сообщений диалога сохраняется дословно рядом с описанием после сжатия. Большее значение сохраняет точные недавние детали, но оставляет меньше места для новой работы.',
    'settings.openchamber.defaults.compaction.keepDefault': 'По умолчанию ({count})',
    'settings.openchamber.defaults.compaction.tokens': '{count} токенов',
    'settings.openchamber.defaults.compaction.background': 'Сжимать в фоне',
    'settings.openchamber.defaults.compaction.backgroundInfo': 'Experimental OpenCode feature. As a session nears compaction, OpenCode writes the summary ahead of time and swaps it in when compaction is due, so the session doesn\'t pause for it. A summary that ends up unused still costs tokens. Sessions under about 64K tokens skip it.',
    'settings.openchamber.defaults.compaction.bufferUsed': '{percent} использовано',
    'settings.openchamber.defaults.compaction.bufferTokens': 'оставлено {count} токенов',
    'settings.openchamber.defaults.compaction.bufferOther': 'Другое значение…',
    'settings.openchamber.defaults.compaction.bufferInvalid': 'Введите число от 1 до 99',
  },
};
