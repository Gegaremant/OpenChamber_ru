/** Русский блок для external-opencode-plugin.i18n.ts — вставляется в свежий файл апстрима. */
export const externalOpenCodePluginI18n = {
  ru: {
    'settings.openchamber.externalPlugin.notice': 'OpenChamber подключён к внешнему серверу OpenCode. Добавьте плагин OpenChamber в глобальную конфигурацию OpenCode, чтобы эти инструменты, фейловер и заголовки сессий работали там.',
    'settings.openchamber.externalPlugin.inGlobal': 'Плагин OpenChamber зарегистрирован в {path}. Его инструменты остаются активными, пока работает OpenChamber, и отключаются при закрытии OpenChamber.',
    'settings.openchamber.externalPlugin.notLoaded': 'Плагин OpenChamber зарегистрирован в {path}, но OpenCode не загрузил его для этого проекта. Перезапустите OpenCode или проверьте, что конфигурация OpenCode проекта не отключает его.',
    'settings.openchamber.externalPlugin.added': 'Добавлен плагин OpenChamber в {path}. OpenCode загружает его автоматически или после перезапуска.',
    'settings.openchamber.externalPlugin.remote': 'OpenChamber подключён к удалённому серверу OpenCode. Инструменты OpenChamber работают только с локальным сервером OpenCode.',
    'settings.openchamber.externalPlugin.add': 'Добавить в конфигурацию OpenCode',
    'settings.openchamber.externalPlugin.remove': 'Удалить',
    'settings.openchamber.externalPlugin.copyPath': 'Копировать путь',
    'settings.openchamber.externalPlugin.copied': 'Путь к плагину скопирован',
    'settings.openchamber.externalPlugin.toast.addFailed': 'Не удалось обновить конфигурацию OpenCode.',
    'settings.openchamber.externalPlugin.toast.addFailedReason': 'Не удалось обновить конфигурацию OpenCode: {reason}',
    'settings.openchamber.externalPlugin.toast.removed': 'Плагин OpenChamber удалён из {path}.',
    'settings.openchamber.externalPlugin.toast.removeFailed': 'Не удалось удалить плагин из конфигурации OpenCode.',
    'settings.openchamber.externalPlugin.toast.removeFailedReason': 'Не удалось удалить плагин из конфигурации OpenCode: {reason}',
    'settings.openchamber.opencodeCli.field.useSharedService': 'Использовать общий сервис OpenCode',
    'settings.openchamber.opencodeCli.field.useSharedServiceInfo': 'Подключается к локальному демону opencode serve --service, общему для OpenCode CLI и TUI, или запускает его, если он не запущен.',
    'settings.openchamber.opencodeCli.field.useSharedServiceAria': 'Использовать общий OpenCode‑сервис',
    'settings.openchamber.opencodeCli.sharedServiceSwitchFailed': 'Не удалось переключить режим OpenCode‑сервиса: {reason}',
    'settings.openchamber.externalPlugin.toast.configReadOnly': 'Не удалось изменить {path}: файл доступен только для чтения.',
  },
};
