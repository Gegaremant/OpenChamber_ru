#!/usr/bin/env node
// Добавляет русские словари в нативное меню и трей Electron.
//
//   node patch-native-locales.mjs [repo_root]
//
// Апстрим держит подписи меню в packages/electron/menu-locales.mjs
// (MENU_LOCALE_DICTIONARIES, CONTEXT_MENU_LABEL_DICTIONARIES) и трея в
// packages/electron/tray-locales.mjs (TRAY_LOCALE_DICTIONARIES). Локали там
// перечислены явно, и без 'ru' normalizeMenuLocale сводит русский к 'en' —
// меню и трей остаются английскими даже при русском интерфейсе.
//
// Скрипт не вставляет огромные литералы в середину файлов: он добавляет в
// конец каждого модуля блок, который собирает ru-словарь как «английские
// значения + русские переопределения». Так новые ключи апстрима не ломают
// проверку одинакового набора ключей (menu-locales.test.mjs, tray-menu.test.mjs)
// и до перевода показываются по-английски, а не сырым ключом.
//
// Идемпотентен: повторный прогон видит маркер и ничего не меняет.
import fs from 'node:fs';
import path from 'node:path';

const root = process.argv[2] || process.cwd();
const MARKER = '/* RU-native-locales:begin */';

const RU_MENU = {
  'dock.markAllRead': 'Отметить все как прочитанные',
  'dock.unread': 'Непрочитанные',
  'dock.untitledSession': 'Сессия без названия',
  'app.name': 'OpenChamber',
  'splash.connectingTo': 'Подключение к {host}…',
  about: 'О программе OpenChamber',
  checkForUpdates: 'Проверить обновления',
  settings: 'Настройки',
  reloadWebview: 'Перезагрузить веб-представление',
  restart: 'Перезапустить',
  commandPalette: 'Палитра команд',
  file: 'Файл',
  edit: 'Правка',
  view: 'Вид',
  go: 'Переход',
  window: 'Окно',
  help: 'Справка',
  newWindow: 'Новое окно',
  newSession: 'Новая сессия',
  newWorktree: 'Новое рабочее дерево',
  newMiniChat: 'Новый мини-чат',
  addWorkspace: 'Добавить рабочую область',
  undo: 'Отменить',
  redo: 'Повторить',
  cut: 'Вырезать',
  copy: 'Копировать',
  addSelectionToChat: 'Добавить выделение в чат',
  paste: 'Вставить',
  selectAll: 'Выделить всё',
  toggleRightSidebar: 'Переключить правую панель',
  openGitSidebar: 'Открыть панель Git',
  openFilesSidebar: 'Открыть панель файлов',
  toggleTerminalDock: 'Переключить терминал',
  toggleContextPanelExpanded: 'Развернуть или свернуть панель',
  lightTheme: 'Светлая тема',
  darkTheme: 'Тёмная тема',
  systemTheme: 'Системная тема',
  toggleSessionSidebar: 'Переключить панель сессий',
  toggleMemoryDebug: 'Отладка памяти',
  toggleDeveloperTools: 'Инструменты разработчика',
  reload: 'Перезагрузить',
  forceReload: 'Перезагрузить без кэша',
  toggleFullScreen: 'Полноэкранный режим',
  back: 'Назад',
  forward: 'Вперёд',
  previousSession: 'Предыдущая сессия',
  nextSession: 'Следующая сессия',
  previousProject: 'Предыдущий проект',
  nextProject: 'Следующий проект',
  minimize: 'Свернуть',
  zoom: 'Масштаб',
  zoomIn: 'Увеличить',
  zoomOut: 'Уменьшить',
  resetZoom: 'Сбросить масштаб',
  close: 'Закрыть',
  keyboardShortcuts: 'Сочетания клавиш',
  showDiagnostics: 'Показать диагностику',
  clearCache: 'Очистить кэш',
  reportABug: 'Сообщить об ошибке',
  suggestFeature: 'Предложить функцию',
  joinDiscord: 'Присоединиться к Discord',
  services: 'Службы',
  hide: 'Скрыть',
  hideOthers: 'Скрыть остальные',
  quit: 'Выйти',
};

const RU_CONTEXT_MENU = {
  copy: '&Копировать',
  copyImage: 'Копировать &изображение',
  copyImageAddress: 'Копировать адрес &изображения',
  copyLink: 'Копировать &ссылку',
  copyVideoAddress: 'Копировать адрес &видео',
  cut: 'Вы&резать',
  inspect: '&Просмотреть элемент',
  learnSpelling: '&Добавить в словарь',
  lookUpSelection: 'Найти «{selection}»',
  paste: '&Вставить',
  saveImage: 'Сохранить &изображение',
  saveImageAs: 'Сохранить изображение &как…',
  saveLinkAs: 'Сохранить ссылку как…',
  saveVideo: 'Сохранить &видео',
  saveVideoAs: 'Сохранить видео как…',
  searchWithGoogle: '&Искать в Google',
  selectAll: 'Выделить &всё',
  services: 'Службы',
};

const RU_TRAY = {
  needsAttention: 'Требует вашего внимания',
  allowOnce: 'Разрешить один раз',
  allowAlways: 'Разрешать всегда',
  deny: 'Запретить',
  openInApp: 'Открыть в приложении',
  more: 'Ещё {count}…',
  sessions: 'Сессии',
  noActiveSessions: 'Нет активных сессий',
  untitledSession: 'Сессия без названия',
  usageUsed: 'Использование (израсходовано)',
  usageRemaining: 'Использование (осталось)',
  showWindow: 'Показать окно',
  hideWindow: 'Скрыть окно',
  showApp: 'Показать OpenChamber',
  quitApp: 'Выйти из OpenChamber',
  sessionFallback: 'Сессия',
  permissionRequest: 'Запрос разрешения',
  question: 'Вопрос',
  tooltipNoSessions: 'OpenChamber — нет активных сессий',
  awaitingApproval: 'Ожидают подтверждения: {count}',
  withErrors: 'С ошибками: {count}',
  working: 'В работе: {count}',
  unread: 'Непрочитанных: {count}',
  sessionOne: '{count} сессия',
  sessionFew: '{count} сессии',
  sessionMany: '{count} сессий',
  idle: 'бездействие',
};

const serialize = (obj, indent) => Object.entries(obj)
  .map(([key, value]) => `${indent}${JSON.stringify(key)}: ${JSON.stringify(value)},`)
  .join('\n');

const MENU_BLOCK = `
${MARKER}
const RU_MENU_OVERRIDES = {
${serialize(RU_MENU, '  ')}
};
MENU_LOCALE_DICTIONARIES.ru = { ...MENU_LOCALE_DICTIONARIES.en, ...RU_MENU_OVERRIDES };
const RU_CONTEXT_MENU_OVERRIDES = {
${serialize(RU_CONTEXT_MENU, '  ')}
};
CONTEXT_MENU_LABEL_DICTIONARIES.ru = { ...CONTEXT_MENU_LABEL_DICTIONARIES.en, ...RU_CONTEXT_MENU_OVERRIDES };
/* RU-native-locales:end */
`;

const TRAY_BLOCK = `
${MARKER}
const RU_TRAY_OVERRIDES = {
${serialize(RU_TRAY, '  ')}
};
TRAY_LOCALE_DICTIONARIES.ru = { ...TRAY_LOCALE_DICTIONARIES.en, ...RU_TRAY_OVERRIDES };
/* RU-native-locales:end */
`;

const patch = (rel, block, requiredAnchors) => {
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) {
    console.warn(`::warning::patch-native-locales: нет ${rel} — пропуск`);
    return;
  }
  const before = fs.readFileSync(file, 'utf8');
  if (before.includes(MARKER)) {
    console.log(`  ✓ ${rel}: русский словарь уже подключён`);
    return;
  }
  for (const anchor of requiredAnchors) {
    if (!before.includes(anchor)) {
      console.warn(`::warning::patch-native-locales: в ${rel} нет «${anchor}» — пропуск`);
      return;
    }
  }
  fs.writeFileSync(file, before.replace(/\s*$/, '') + '\n' + block);
  console.log(`  ✓ ${rel}: добавлен русский словарь`);
};

patch('packages/electron/menu-locales.mjs', MENU_BLOCK, [
  'MENU_LOCALE_DICTIONARIES',
  'CONTEXT_MENU_LABEL_DICTIONARIES',
]);
patch('packages/electron/tray-locales.mjs', TRAY_BLOCK, [
  'TRAY_LOCALE_DICTIONARIES',
]);

// ------------------------------------------------------------
// Язык нативного меню/трея на первом запуске.
// ------------------------------------------------------------
// readPreferredLocale в апстриме возвращает сохранённый settings.locale или
// 'en'. На свежей установке настроек ещё нет, и русская система получала
// английское меню, хотя интерфейс уже русский. Подставляем язык ОС тем же
// набором локалей, что поддерживает приложение, сохраняя явный выбор главнее.
const EARLY = 'packages/electron/early-startup.mjs';
const earlyFile = path.join(root, EARLY);
const EARLY_MARKER = '/* RU-system-locale:begin */';
if (!fs.existsSync(earlyFile)) {
  console.warn(`::warning::patch-native-locales: нет ${EARLY} — язык меню по умолчанию не пропатчен`);
} else {
  const before = fs.readFileSync(earlyFile, 'utf8');
  const original = `export const readPreferredLocale = () => {
  const settings = { ...readSettingsRoot(), ...readPreferencesValues() };
  return typeof settings.locale === 'string' ? settings.locale : 'en';
};`;
  if (before.includes(EARLY_MARKER)) {
    console.log(`  ✓ ${EARLY}: язык по умолчанию уже берётся из системы`);
  } else if (!before.includes(original)) {
    console.warn(`::warning::patch-native-locales: ${EARLY} изменился — readPreferredLocale не пропатчен`);
  } else {
    const replacement = `${EARLY_MARKER}
// Язык ОС в терминах поддерживаемых приложением локалей. Нужен, пока
// пользователь не выбрал язык явно (тогда settings.locale главнее).
const RU_systemLocale = () => {
  const normalize = (value) => {
    const raw = String(value || '').toLowerCase().replace(/_/g, '-');
    if (raw === 'zh' || raw === 'zh-cn' || raw.startsWith('zh-hans')) return 'zh-CN';
    if (raw === 'zh-tw' || raw.startsWith('zh-hk') || raw.startsWith('zh-hant')) return 'zh-TW';
    if (raw === 'pt' || raw.startsWith('pt-br')) return 'pt-BR';
    const base = raw.split('-')[0];
    return ['en', 'de', 'fr', 'nl', 'uk', 'es', 'ko', 'pl', 'ja', 'tr', 'ar', 'he', 'ru'].includes(base) ? base : 'en';
  };
  try {
    return normalize(Intl.DateTimeFormat().resolvedOptions().locale);
  } catch {
    return 'en';
  }
};
/* RU-system-locale:end */

export const readPreferredLocale = () => {
  const settings = { ...readSettingsRoot(), ...readPreferencesValues() };
  return typeof settings.locale === 'string' ? settings.locale : RU_systemLocale();
};`;
    fs.writeFileSync(earlyFile, before.replace(original, replacement));
    console.log(`  ✓ ${EARLY}: язык меню по умолчанию берётся из системы`);
  }
}
