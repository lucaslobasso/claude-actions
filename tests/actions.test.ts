import { expect, test } from 'claude-code/testing'
import { BUTTONS, buttonAt, labelOf } from '../hooks/buttons'
import { HANDOFF_PROMPT, pickHandoff, voiceStateFrom } from '../hooks/register'

test("the voice state follows /voice's reply", () => {
  expect(
    voiceStateFrom('Turned on voice mode (tap). Tap space (with input empty) to start, tap again to send.'),
  ).toBe(true)
  expect(voiceStateFrom('Turned off voice mode')).toBe(false)
  expect(voiceStateFrom('Unknown mode: "status". Use hold, tap, or off.')).toBe(undefined)
  expect(voiceStateFrom(undefined)).toBe(undefined)
})

test('the voice dot is full while voice mode is on, empty while off, same width', () => {
  const [voice, handoff] = [BUTTONS[0]!, BUTTONS[1]!]
  expect(labelOf(voice, true)).toBe(' ● voice ')
  expect(labelOf(voice, false)).toBe(' ○ voice ')
  expect(labelOf(voice, false).length).toBe(voice.label.length)
  expect(labelOf(handoff, false)).toBe(handoff.label)
})

test('the handoff button runs the configured command, slash or not', () => {
  expect(pickHandoff('/my-handoff', [])).toEqual({ command: 'my-handoff' })
  expect(pickHandoff('my-handoff', [{ name: 'context-handoff' }])).toEqual({ command: 'my-handoff' })
})

test('with none configured it finds an installed handoff command', () => {
  const commands = [{ name: 'status' }, { name: 'context-handoff:handoff' }, { name: 'handoff-2' }]
  expect(pickHandoff('', commands)).toEqual({ command: 'context-handoff:handoff' })
})

test('with no handoff command it asks Claude for a HANDOFF.md', () => {
  expect(pickHandoff('  ', [{ name: 'status' }])).toEqual({ prompt: HANDOFF_PROMPT })
  expect(HANDOFF_PROMPT).toMatch(/HANDOFF\.md/)
})

test('a click lands on the button under it, not on the gap', () => {
  // " ● voice " is 9 columns, then 1 blank, then " → handoff ".
  expect(buttonAt(BUTTONS, 0)).toBe(0)
  expect(buttonAt(BUTTONS, 8)).toBe(0)
  expect(buttonAt(BUTTONS, 9)).toBe(-1)
  expect(buttonAt(BUTTONS, 10)).toBe(1)
  expect(buttonAt(BUTTONS, 40)).toBe(-1)
  expect(buttonAt(BUTTONS.slice(1), 0)).toBe(0)
})
