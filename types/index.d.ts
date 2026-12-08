// State contract of actions: whether voice mode is on, as the last /voice run
// reported it, so the voice button can show it (● on, ○ off).
export type VoiceOn = boolean

declare module 'claude-code' {
  interface PluginState {
    actions: { voiceOn: Shaped<VoiceOn> }
  }
}
