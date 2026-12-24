/** Русский блок для update-check-errors.i18n.ts — вставляется в свежий файл апстрима. */
export const updateCheckErrorsI18n = {
  ru: {
    'updateDialog.error.checkServerError': 'GitHub не прислал файлы обновления (HTTP {status}). Проблема на стороне GitHub; повторите проверку через несколько минут.',
    'updateDialog.error.checkOffline': 'Не удалось связаться с GitHub для проверки обновлений. Проверьте подключение к интернету и повторите попытку.',
    'updateDialog.error.checkFailed': 'Не удалось проверить обновления: {detail}',
    'updateDialog.error.checkRegistry': 'Не удалось прочитать последнюю версию из реестра npm: {detail}',
    'updateDialog.error.checkInvalidAnswer': 'Сервер не вернул валидный результат проверки обновлений.',
  },
};
