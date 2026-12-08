import type { ClientModule } from 'claude-code'

// The floating button row, drawn on the surface's own drawing thread. The
// beside-prompt area takes Box and Text only, so each button is a Text and the
// module finds which one the pointer is on by column. A click posts the
// action's name to the hooks module (a `ui.message` there), which does the work.
export type ButtonsProps = { voice: boolean; handoff: boolean }
type Action = 'voice' | 'handoff'
type State = { hover?: Action; pressed?: Action }

export const BUTTONS: readonly { action: Action; label: string }[] = [
  { action: 'voice', label: ' ● voice ' },
  { action: 'handoff', label: ' → handoff ' },
]
const GAP = 1

// Which button, if any, is at column x of the row.
export const buttonAt = (shown: readonly { label: string }[], x: number): number => {
  let start = 0
  for (const [i, b] of shown.entries()) {
    const end = start + b.label.length
    if (x >= start && x < end) return i
    start = end + GAP
  }
  return -1
}

const Buttons: ClientModule<ButtonsProps, State> = (props, surface) => {
  const { Box, Text } = surface.elements
  const shown = BUTTONS.filter(b => props[b.action])
  const state = surface.state ?? {}
  // One listener; a later call replaces it, so setting it on every draw is safe.
  surface.onPointer(event => {
    const now = surface.state ?? {}
    const hit = event.type === 'leave' ? undefined : shown[buttonAt(shown, event.x)]?.action
    if (event.type === 'down' && event.button === 'left' && hit) {
      surface.setState({ ...now, hover: hit, pressed: hit })
    } else if (event.type === 'up' && now.pressed) {
      if (hit === now.pressed) surface.post({ action: hit })
      surface.setState({ ...now, hover: hit, pressed: undefined })
    } else if (hit !== now.hover) {
      surface.setState({ ...now, hover: hit })
    }
  })
  return (
    <Box flexDirection="row" gap={GAP}>
      {shown.map(b => (
        <Text inverse={state.hover === b.action} dimColor={state.hover !== b.action}>
          {b.label}
        </Text>
      ))}
    </Box>
  )
}

export default Buttons
