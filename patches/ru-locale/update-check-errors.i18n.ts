/** Русский блок для update-check-errors.i18n.ts — вставляется в свежий файл апстрима. */
export const updateCheckErrorsI18n = {
  ru: {
    'updateDialog.error.checkServerError': 'GitHub не прислал файлы обновления (HTTP {status}). Проблема на стороне GitHub; повторите проверку через несколько минут.',
    'updateDialog.error.checkOffline': 'Не удалось связаться с GitHub для проверки обновлений. Проверьте подключение к интернету и повторите попытку.',
    'updateDialog.error.checkFailed': 'Не удалось проверить обновления: {detail}',
    'updateDialog.error.checkRegistry': 'Couldn\'t read the latest version from the npm registry: {detail}',
    'updateDialog.error.checkInvalidAnswer': 'The server didn\'t return a valid update check result.',
  },
};
