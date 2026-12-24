/** Русский блок для opencode-voice.i18n.ts — вставляется в свежий файл апстрима. */
export const openCodeVoiceI18n = {
  ru: {
    'settings.voice.page.provider.opencode': 'OpenCode',
    'settings.voice.opencode.ttsTooltip': 'Речевые модели провайдеров, которых вы подключили в OpenCode. Оплата через них. Ключ вводить заново не нужно.',
    'settings.voice.opencode.sttTooltip': 'Модели транскрипции провайдеров, которых вы подключили в OpenCode. Оплата через них. Ваше аудио передаётся провайдеру модели.',
    'settings.voice.opencode.external': 'Голос OpenCode требует сервер OpenCode, запущенный OpenChamber. Выберите другой источник на этом сервере.',
    'settings.voice.opencode.voiceInfo': 'Имя голоса или ID, известный провайдеру модели. Некоторые провайдеры, например ElevenLabs, всегда требуют его указания.',
    'settings.voice.opencode.defaultVoice': 'Голос по умолчанию для модели',
    'settings.voice.opencode.previewLine': 'Так OpenChamber будет читать ответы вам.',
    'settings.voice.opencode.noSpeechModels': 'Ни у одного из ваших провайдеров нет речевой модели. Подключите провайдера в Настройки → Провайдеры.',
    'settings.voice.opencode.noTranscriptionModels': 'Ни у одного из ваших провайдеров нет модели транскрибации. Подключите провайдера в Настройки → Провайдеры.',
    'settings.voice.opencode.unsupported': 'Требуется OpenCode 2.6 или новее и актуальная версия OpenChamber на этом сервере. Обновите их или выберите другой источник.',
    'settings.voice.opencode.enterprise': 'Отключено в корпоративном режиме: распознавание речи и диктовка остаются на этой машине. Выберите локальный источник.',
    'chat.messageBody.tts.readFailed': 'Не удалось прочитать текст вслух',
    'settings.voice.opencode.unreadableResponse': 'OpenCode не удалось прочитать ответ от {model}. Попробуйте снова или выберите другую модель в Настройках → Голос.',
  },
};
