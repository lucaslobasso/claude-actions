# Changelog

All notable changes to this project. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [0.2.0] - 2026-12-07

### Changed
- The voice button is a toggle: `○ voice` while voice mode is off (type), `● voice` while it is on (tap Space to talk). A click turns it on (`/voice tap`) or off (`/voice off`), and the dot follows any `/voice` you type.
- Each session starts with voice mode off, so the dot is right from the start (voice mode is saved across sessions, and no API reports it).

## [0.1.1] - 2026-12-07

### Fixed
- The handoff button showed a missing-glyph box in fonts without `⇢` (Cascadia Mono, the Windows Terminal default); it is now `→ handoff`.

## [0.1.0] - 2026-12-07

### Added
- First release: a row of buttons floating at the bottom right, above the prompt. `● voice` turns on voice mode (tap Space to talk); `⇢ handoff` runs a handoff command, or asks Claude for a `HANDOFF.md` a fresh session can continue from.
- Settings `showVoice`, `showHandoff` and `handoffCommand`.

[0.2.0]: https://github.com/lucaslobasso/claude-actions/compare/actions--v0.1.1...actions--v0.2.0
[0.1.1]: https://github.com/lucaslobasso/claude-actions/compare/actions--v0.1.0...actions--v0.1.1
[0.1.0]: https://github.com/lucaslobasso/claude-actions/releases/tag/actions--v0.1.0
