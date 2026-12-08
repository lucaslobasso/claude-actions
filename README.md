# claude-actions

[![CI](https://github.com/lucaslobasso/claude-actions/actions/workflows/ci.yml/badge.svg)](https://github.com/lucaslobasso/claude-actions/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude%20Code-plugin-d97757.svg)](#install)

<p align="center">
  <img src="docs/screenshot.png" alt="Screenshot: a small row with 'voice' and 'handoff' buttons floating at the right, just above the prompt box, with 'handoff' highlighted under the mouse" width="760">
</p>

A Claude Code plugin that puts a few quick-action buttons at the bottom right of the terminal, just above the prompt. Click one instead of remembering a command.

> Unofficial community project, not affiliated with Anthropic.

**[Requirements](#requirements) · [Install](#install) · [Buttons](#buttons) · [Settings](#settings) · [Troubleshooting](#troubleshooting) · [Uninstall](#uninstall)**

## Requirements

- Claude Code **2.1.3xx or newer** (`claude --version`), which has the function-hook plugin API. That API is in early access and may change between releases.
- Fullscreen mode and a terminal that sends mouse clicks (Windows Terminal, iTerm2, most Linux terminals).

## Install

In a Claude Code session:

```
/plugin install actions --marketplace lucaslobasso/claude-actions
```

Or from a shell:

```sh
claude plugin marketplace add lucaslobasso/claude-actions
claude plugin install actions@claude-actions --scope user
```

## Buttons

| Button | What it does |
| --- | --- |
| `○ voice` / `● voice` | Turns voice mode on and off, so the dot tells you how to talk to Claude: **`○` off**, type as usual; **`●` on**, tap **Space** (with the prompt empty) to start talking and tap again to send. Plugins can't start a recording themselves, so it's one click plus Space. Each session starts with voice mode off (a `/voice off` row at the top), and the dot follows any `/voice` you type too. Voice mode needs a claude.ai login and an audio recorder (SoX on Linux); if one is missing, `/voice` says so in the transcript. |
| `→ handoff` | Hands the work off to a fresh session. It runs a handoff command if you have one (the `handoffCommand` setting, or else the first installed command with "handoff" in its name, such as [claude-sessions](https://github.com/lucaslobasso/claude-sessions)' context-handoff). With none, it asks Claude to write `HANDOFF.md`: the goal, what is done, what is left, decisions and open questions, so a new session can pick up from it. |

The row hides while Claude asks you something, and when the window is too narrow.

## Settings

In `/config` under **actions**:

| Setting | Default | What it does |
| --- | --- | --- |
| `showVoice` | `true` | Show the voice button |
| `showHandoff` | `true` | Show the handoff button |
| `handoffCommand` | empty | Slash command the handoff button runs, without the slash. Empty: find one, else the `HANDOFF.md` prompt |

## How it works

The plugin draws a zero-width cell beside the prompt (`ui.render` for `BesidePrompt`) with a row floating from it, anchored above the prompt box. The row is a small surface module (`hooks/buttons.tsx`) that highlights the button under the mouse and posts the clicked action to the hooks module, which runs `/voice`, the handoff command or the handoff prompt. Whether voice mode is on is read from what each `/voice` run replies, since no API reports it. The plugin writes no files of its own; `/voice` saves voice mode in your settings, as it does when you type it.

## Troubleshooting

- **No buttons.** They are drawn in fullscreen mode, beside the prompt; check `claude plugin list` shows `actions` enabled and that the window is at least about 25 columns wide.
- **Clicks do nothing.** Your terminal has to send mouse events to Claude Code. Inside tmux, turn on `set -g mouse on`.
- **Voice says it needs SoX** (or another recorder). Install it as the message says; voice mode records through it.

## Uninstall

```sh
claude plugin uninstall actions@claude-actions
claude plugin marketplace remove claude-actions
```

## Contributing

```sh
git clone https://github.com/lucaslobasso/claude-actions
cd claude-actions
claude --plugin-dir .            # try your changes in a session
claude plugin test .             # tests (tests/*.test.ts)
claude plugin validate .         # manifest and hooks check
```

## License

[MIT](LICENSE) © Lucas Lobasso
