/** Русский блок для theme-package.i18n.ts — вставляется в свежий файл апстрима. */
export const themePackageI18n = {
  ru: {
    'settings.themePackage.error.changed': 'Файл темы изменился во время установки. Установите его ещё раз.',
    'settings.themePackage.success': 'Установлено: {name}.',
    'settings.themePackage.error.invalid': 'Это не файл темы OpenChamber. Файл темы — это пакет .octheme с одним JSON-файлом темы, а также картинками и шрифтами, которые он называет.',
    'settings.themePackage.error.size': 'Файлы тем не должны превышать 48 МБ.',
    'settings.themePackage.error.source': 'Ссылки на темы устанавливаются только с openchamber.dev.',
    'settings.themePackage.error.download': 'Не удалось скачать тему. Проверьте подключение к интернету на сервере OpenChamber и повторите попытку.',
    'settings.themePackage.error.save': 'Не удалось сохранить тему. Проверьте соединение и повторите попытку.',
    'settings.themePackage.replace.title': 'Заменить {name}?',
    'settings.themePackage.replace.description': 'Тема с таким же ID уже установлена. Замена перезапишет её файл, изображение и шрифты.',
    'settings.themePackage.replace.descriptionLocked': 'Тема с таким же ID уже установлена из файла с другим именем, поэтому заменить её отсюда нельзя. Сначала переименуйте или удалите этот файл в папке тем.',
    'settings.themePackage.replace.action': 'Заменить',
    'settings.themePackage.link.title': 'Установить тему с {host}?',
    'settings.themePackage.link.description': 'OpenChamber скачает тему и переключится на неё. Тема содержит только цвета, изображение и шрифты: она не выполняет код и ничего не загружает из сети.',
    'settings.themePackage.link.action': 'Установить',
    'settings.themePackage.export': 'Сохранить файл темы для {name}',
    'settings.themePackage.exportError': 'Не удалось сохранить файл темы.',
    'settings.themePackage.drop': 'Перетащите файл .octheme, чтобы установить тему',
  },
};
