/** Русский блок для integrate-conflict.i18n.ts — вставляется в свежий файл апстрима. */
export const integrateConflictI18n = {
  ru: {
    'gitView.integrate.conflict.changed': 'This integration moved on in another window. This is its current state.',
    'gitView.integrate.conflict.alreadyOpen': 'An integration of these branches is already open. Continue or abort it first.',
    'gitView.integrate.conflict.gone': 'This integration was already finished or aborted in another window.',
    'gitView.integrate.conflict.busy': 'Another window is integrating commits in this repository. Try again when it finishes.',
    'gitView.integrate.conflict.kept': 'Git couldn\'t remove the temporary checkout. It\'s listed as a worktree now, so you can delete it there.',
    'gitView.integrate.conflict.sessionsHeld': 'The integration is over, but a session in its temporary checkout hasn\'t stopped or moved to the project yet. OpenChamber keeps trying; Continue tries again now.',
  },
};
