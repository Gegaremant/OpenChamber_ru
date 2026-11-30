/** Русский блок для external-opencode-plugin.i18n.ts — вставляется в свежий файл апстрима. */
export const externalOpenCodePluginI18n = {
  ru: {
    'settings.openchamber.externalPlugin.notice': 'OpenChamber is connected to an external OpenCode server. Add the OpenChamber plugin to your global OpenCode config so these tools, failover, and session titles work there.',
    'settings.openchamber.externalPlugin.inGlobal': 'OpenChamber plugin is registered in {path}. Its tools stay active while OpenChamber is running and turn off when OpenChamber closes.',
    'settings.openchamber.externalPlugin.notLoaded': 'OpenChamber plugin is registered in {path}, but OpenCode has not loaded it for this project. Restart OpenCode, or check that the project’s OpenCode config does not turn it off.',
    'settings.openchamber.externalPlugin.added': 'Added OpenChamber plugin to {path}. OpenCode loads it automatically or after a restart.',
    'settings.openchamber.externalPlugin.remote': 'OpenChamber is connected to a remote OpenCode server. OpenChamber tools only work with a local OpenCode server.',
    'settings.openchamber.externalPlugin.add': 'Add to OpenCode config',
    'settings.openchamber.externalPlugin.remove': 'Remove',
    'settings.openchamber.externalPlugin.copyPath': 'Copy path',
    'settings.openchamber.externalPlugin.copied': 'Plugin path copied',
    'settings.openchamber.externalPlugin.toast.addFailed': 'Could not update the OpenCode config.',
    'settings.openchamber.externalPlugin.toast.addFailedReason': 'Could not update the OpenCode config: {reason}',
    'settings.openchamber.externalPlugin.toast.removed': 'Removed OpenChamber plugin from {path}.',
    'settings.openchamber.externalPlugin.toast.removeFailed': 'Could not remove the plugin from the OpenCode config.',
    'settings.openchamber.externalPlugin.toast.removeFailedReason': 'Could not remove the plugin from the OpenCode config: {reason}',
    'settings.openchamber.opencodeCli.field.useSharedService': 'Use shared OpenCode service',
    'settings.openchamber.opencodeCli.field.useSharedServiceInfo': 'Connects to the local opencode serve --service daemon shared with OpenCode CLI and TUI, or starts it if none is running.',
    'settings.openchamber.opencodeCli.field.useSharedServiceAria': 'Use shared OpenCode service',
    'settings.openchamber.opencodeCli.sharedServiceSwitchFailed': 'Could not switch OpenCode service mode: {reason}',
  },
};
