# claude-actions

[![CI](https://github.com/lucaslobasso/claude-actions/actions/workflows/ci.yml/badge.svg)](https://github.com/lucaslobasso/claude-actions/actions/workflows/ci.yml)
[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Flucaslobasso%2Fclaude-actions%2Fmain%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey.svg)](#requirements)
[![Claude Code plugin](https://img.shields.io/badge/Claude%20Code-plugin-d97757.svg)](#install)

<p align="center">
  <img src="docs/screenshot.png" alt="Screenshot: a small row with 'voice' and 'handoff' buttons floating at the right, just above the prompt box, with 'handoff' highlighted under the mouse" width="760">
</p>

A Claude Code plugin that puts a few quick-action buttons at the bottom right of the terminal, just above the prompt. Click one instead of remembering a command.

> Unofficial community project, not affiliated with Anthropic.

**[Requirements](#requirements) · [Install](#install) · [Buttons](#buttons) · [Settings](#settings) · [How it looks](#how-it-looks) · [Update](#update) · [Troubleshooting](#troubleshooting) · [Uninstall](#uninstall) · [Install the whole set](#install-the-whole-set)**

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

## How it looks

| | |
| --- | --- |
| **Voice off** (`○ voice`), mouse over `handoff` | **Voice on** (`● voice`), after a click on the voice button |
| <img src="docs/screenshot.png" alt="Voice and handoff buttons above an empty prompt, voice shown with an empty circle" width="420"> | <img src="docs/screenshot-voice-on.png" alt="The transcript says voice mode is on, and the voice button shows a filled circle" width="420"> |

<sub>Real Claude Code sessions captured offscreen (see [Contributing](#contributing)). The button under the mouse is highlighted.</sub>

## Update

```sh
claude plugin marketplace update claude-actions
claude plugin update actions@claude-actions
```

Third-party marketplaces don't update on their own unless you turn that on in `/plugin` → **Marketplaces**. See [CHANGELOG.md](CHANGELOG.md) for what changed.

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

<!-- bundle:start (copied from claude-launcher/docs/bundle-section.md; edit it there and copy to all seven READMEs) -->
## Install the whole set

This is one of seven small tools that work well together. Each installs on its own, or get them all with one command:

| Tool | What it does | Runs on |
| --- | --- | --- |
| [Claude Launcher](https://github.com/lucaslobasso/claude-launcher) | One click from the taskbar or Start menu straight into Claude Code, with a Claude icon and a loading spinner | Windows, macOS |
| [Claude Taskbar](https://github.com/lucaslobasso/claude-taskbar) | Your Claude sessions and usage limits as dots and bars on the Windows taskbar | Windows |
| [boxed-messages](https://github.com/lucaslobasso/claude-boxed-messages) | Colored boxes around your prompts and Claude's replies | Any |
| [claude-statusline](https://github.com/lucaslobasso/claude-statusline) | A status line with model, context, branch, and usage only when it gets high | Any |
| [claude-sessions](https://github.com/lucaslobasso/claude-sessions) | limit-revive resumes unfinished work after the 5-hour or weekly limit resets, context-handoff continues in a fresh session before the context fills, subagentify splits planned work across Opus and Sonnet subagents | Any |
| [language-spinner](https://github.com/lucaslobasso/claude-language-spinner) | The "thinking" spinner shows words in a language you are learning | Any |
| [claude-actions](https://github.com/lucaslobasso/claude-actions) | A voice toggle and a handoff button floating above the prompt | Any |

**Windows** (PowerShell 7):

```powershell
irm https://raw.githubusercontent.com/lucaslobasso/claude-launcher/main/bundle.ps1 | iex
```

To pick, pass options: `-Only statusline,limit-revive`, `-Skip launcher`, `-List` (show what is installed) or `-Uninstall`:

```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/lucaslobasso/claude-launcher/main/bundle.ps1))) -Skip taskbar
```

**macOS and Linux:** the plugins work everywhere. On macOS the launcher installs with its own one-liner:

```sh
curl -fsSL https://raw.githubusercontent.com/lucaslobasso/claude-launcher/main/bootstrap.sh | bash
```

The plugins, in a shell:

```sh
for p in boxed-messages statusline language-spinner actions; do
  claude plugin marketplace add "lucaslobasso/claude-$p"
  claude plugin install "$p@claude-$p" --scope user
done
claude plugin marketplace add lucaslobasso/claude-sessions
for p in limit-revive context-handoff subagentify; do
  claude plugin install "$p@claude-sessions" --scope user
done
```
<!-- bundle:end -->

## Contributing

```sh
git clone https://github.com/lucaslobasso/claude-actions
cd claude-actions
claude --plugin-dir .            # try your changes in a session
claude plugin test .             # tests (tests/*.test.ts)
claude plugin validate .         # manifest and hooks check
```

- `python docs/screenshots.py` retakes both screenshots offscreen with the capture script shared by the set (claude-boxed-messages `docs/capture.py`; `pip install pyte pillow pywinpty`). It uses your Claude login in a throwaway config folder.

## License

[MIT](LICENSE) © Lucas Lobasso
