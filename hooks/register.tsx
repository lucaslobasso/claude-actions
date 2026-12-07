import type { EngineInterface, Register } from 'claude-code'

// Sent as a prompt when no handoff command is installed: Claude writes the
// handoff, which a fresh session (or another person) can pick up from.
export const HANDOFF_PROMPT = [
  'Prepare a handoff so another session can continue this work with no other context.',
  'Write it to HANDOFF.md in the working directory: the goal, what is done (files, commits, branches),',
  'what is left in order, decisions made and why, open questions, and how to check the work.',
  'Then reply with one line telling me to start a new session and point it at HANDOFF.md.',
].join(' ')

const ROW_BACKGROUND = '#2a2f3a'

export type Handoff = { command: string } | { prompt: string }

// Which handoff to run: the configured command, else the first installed one
// with "handoff" in its name (claude-sessions' context-handoff, for one),
// else the built-in prompt.
export const pickHandoff = (configured: string, commands: readonly { name: string }[]): Handoff => {
  const wanted = configured.trim().replace(/^\//, '')
  if (wanted) return { command: wanted }
  const found = commands.find(c => /handoff/i.test(c.name))
  return found ? { command: found.name } : { prompt: HANDOFF_PROMPT }
}

async function runVoice($: EngineInterface) {
  try {
    // No hook can start a recording; /voice turns voice mode on in tap mode, so
    // tapping Space starts and stops talking. Its own reply says if it can't.
    await $.command.run({ command: 'voice', args: 'tap' })
  } catch (err) {
    $.ui.toast(`Couldn't turn on voice mode: ${err instanceof Error ? err.message : String(err)}`)
  }
}

async function runHandoff($: EngineInterface, configured: string) {
  const pick = pickHandoff(configured, await $.command.list())
  try {
    if ('command' in pick) await $.command.run({ command: pick.command })
    else await $.prompt.submit({ text: pick.prompt })
  } catch (err) {
    $.ui.toast(`Couldn't start the handoff: ${err instanceof Error ? err.message : String(err)}`)
  }
}

export const register: Register = (on, options) => {
  const voice = options.showVoice !== false
  const handoff = options.showHandoff !== false
  const handoffCommand = typeof options.handoffCommand === 'string' ? options.handoffCommand : ''
  if (!voice && !handoff) return

  // A cell beside the prompt that takes no room (width 0); the row floats from
  // it at the right edge, just above the prompt box however tall the prompt
  // grows (`anchor`). The background is what makes the row take the pointer:
  // a float's blank parts pass clicks through to what is under them.
  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    // Raised on the terminal and desktop only; too narrow a window: no row.
    if ((e.surface !== 'terminal' && e.surface !== 'desktop') || e.props.floatColumns < 24) return next(e)
    const { Box, Client } = $.ui.resolve(e)
    return (
      <Box width={0}>
        <Box position="absolute" anchor="above" right={0} backgroundColor={ROW_BACKGROUND}>
          <Client key="buttons" module="./buttons.tsx" props={{ voice, handoff }} />
        </Box>
      </Box>
    )
  })

  // Only this plugin's own Clients post here.
  on('ui.message', async ($, e) => {
    const action = (e.data as { action?: unknown } | null)?.action
    if (action === 'voice') void runVoice($)
    if (action === 'handoff') void runHandoff($, handoffCommand)
    return {}
  })
}
