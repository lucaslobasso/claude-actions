# claude-actions

Claude Code mod (function-hook API): quick-action buttons floating at the bottom right, above the prompt. Plugin name
`actions`, marketplace `claude-actions` (this repo), so the installed id is `actions@claude-actions`.

- Code: `hooks/register.tsx` (the `BesidePrompt` cell and what each action runs), `hooks/buttons.tsx` (the surface
  module that draws the row and turns clicks into `post`s).
- `BesidePrompt` takes Box/Text/Client only, and a Client's own tree Box/Text only: no `Button`. Buttons are Text, hit
  by column (`buttonAt`). The floating Box needs a background, or clicks pass through it.
- No API starts a voice recording or reports voice mode: the voice button toggles `/voice tap` / `/voice off`, tracks the
  state from their replies (`voiceStateFrom`, the `actions.voiceOn` state, contract in `types/index.d.ts`) and resets to
  off at session start. A plugin's own hooks don't hear its own `$.command.run`, so `setVoice` reads the reply itself.
- Try changes: `claude --plugin-dir .`. Check: `claude plugin test .` and `claude plugin validate .` (CI runs both).
- Screenshots: claude-boxed-messages' `docs/capture.py` (send SGR mouse sequences like `\x1b[<35;COL;ROWM` to hover).
- Release: bump `version` in `.claude-plugin/plugin.json` **and** both versions in `marketplace.json`, add a CHANGELOG
  entry, merge, then `claude plugin tag . --push` (tags `actions--vX.Y.Z`).
