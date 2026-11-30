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
    'settings.openchamber.defaults.compaction.keepInfo': 'How much of the latest conversation stays word for word beside the summary after compaction. More keeps exact recent details but leaves less room for new work.',
    'settings.openchamber.defaults.compaction.keepDefault': 'Default ({count})',
    'settings.openchamber.defaults.compaction.tokens': '{count} tokens',
    'settings.openchamber.defaults.compaction.background': 'Compact in the background',
    'settings.openchamber.defaults.compaction.backgroundInfo': 'Experimental OpenCode feature. As a session nears compaction, OpenCode writes the summary ahead of time and swaps it in when compaction is due, so the session doesn\'t pause for it. A summary that ends up unused still costs tokens. Sessions under about 64K tokens skip it.',
  },
};
