#!/usr/bin/env python3
"""Regenerates the README screenshots:  python docs/screenshots.py [name ...]

Real Claude Code sessions, offscreen, with the capture script shared by the set
(claude-boxed-messages docs/capture.py; set CAPTURE_PY to a local copy to skip the download).
Your login is copied into a throwaway config folder, so none of your own settings show up.
Needs `pip install pyte pillow pywinpty` (ptyprocess instead of pywinpty off Windows).
Voice mode must work for screenshot-voice-on.png (a claude.ai login).
"""
from __future__ import annotations

import os
import subprocess
import sys
import tempfile
import urllib.request

DOCS = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(DOCS)
ROW = 19  # the buttons sit on this screen row of a 24-row terminal
HOVER = f'\x1b[<35;95;{ROW}M'  # mouse moves over "handoff"
PRESS, RELEASE = f'\x1b[<0;85;{ROW}M', f'\x1b[<0;85;{ROW}m'  # click "voice"

SHOTS = {  # file name -> extra --send arguments
    'screenshot.png': ['--send', f'{HOVER}@12'],
    'screenshot-voice-on.png': ['--send', f'{PRESS}@8', '--send', f'{RELEASE}@8.3', '--send', f'{HOVER}@12'],
}


def capture_script(tmp: str) -> str:
    if os.environ.get('CAPTURE_PY'):
        return os.environ['CAPTURE_PY']
    url = 'https://raw.githubusercontent.com/lucaslobasso/claude-boxed-messages/main/docs/capture.py'
    path = os.path.join(tmp, 'capture.py')
    urllib.request.urlretrieve(url, path)
    return path


def main() -> int:
    wanted = sys.argv[1:] or list(SHOTS)
    with tempfile.TemporaryDirectory(prefix='actions-shots-') as work:
        script = capture_script(work)
        for name in wanted:
            subprocess.run([
                sys.executable, script, '--out', os.path.join(DOCS, name), '--cwd', work,
                '--sandbox', '{"promptSuggestionEnabled": false}', '--cols', '100', '--rows', '24',
                '--rows-from', '15', '--wait', '16', '--title', 'claude', *SHOTS[name],
                '--', 'claude', '--plugin-dir', REPO,
            ], check=True)
    return 0


if __name__ == '__main__':
    sys.exit(main())
