/** Русский блок для opencode-voice.i18n.ts — вставляется в свежий файл апстрима. */
export const openCodeVoiceI18n = {
  ru: {
    'settings.voice.page.provider.opencode': 'OpenCode',
    'settings.voice.opencode.ttsTooltip': 'Speech models of the providers you connected in OpenCode, billed by them. No key to enter again.',
    'settings.voice.opencode.sttTooltip': 'Transcription models of the providers you connected in OpenCode, billed by them. Your audio goes to the model\'s provider.',
    'settings.voice.opencode.external': 'OpenCode voice requires an OpenCode server started by OpenChamber. Choose another source on this server.',
    'settings.voice.opencode.voiceInfo': 'A voice name or ID the model\'s provider knows. Some providers, such as ElevenLabs, always need one.',
    'settings.voice.opencode.defaultVoice': 'Model\'s default voice',
    'settings.voice.opencode.previewLine': 'This is how OpenChamber will read replies to you.',
    'settings.voice.opencode.noSpeechModels': 'None of your providers has a speech model. Connect one in Settings → Providers.',
    'settings.voice.opencode.noTranscriptionModels': 'None of your providers has a transcription model. Connect one in Settings → Providers.',
    'settings.voice.opencode.unsupported': 'Needs OpenCode 2.6 or newer and a current OpenChamber on this server. Update them, or pick another source.',
    'settings.voice.opencode.enterprise': 'Off in enterprise mode: speech and dictation stay on this machine. Pick a local source.',
    'chat.messageBody.tts.readFailed': 'Couldn\'t read the text aloud',
  },
};
