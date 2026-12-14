# Progress

## Status
Bootstrap complete - scaffold, repo and cloud build are in place.
- [x] Preflight (git, node 22, npm, gh installed; GitHub username `omergo445-lgtm`)
- [x] Scaffold created
- [x] Dependencies installed (`npm install`, electron 45.7.0, electron-builder 26.18.0)
- [x] Repo `bbb-ide` created and pushed: https://github.com/omergo445-lgtm/bbb-ide
- [x] Cloud build (Windows + Linux) verified: run 49318357941 passed on the first attempt
  (linux 4m19s, windows 4m32s; release job skipped because it only runs on tags)

## Decisions
- GitHub username: `omergo445-lgtm` (lowercased from `gh api user`).
- Git identity is configured repo-locally only:
  `omergo445-lgtm <273420522+omergo445-lgtm@users.noreply.github.com>`.
- In this sandbox `XDG_CONFIG_HOME` points at the OpenCode Flatpak config dir, which
  hides the `gh` credentials in `~/.config/gh`; a symlink in the app config dir was
  added so `gh` finds them.
- Git credential helper is repo-local and points at `gh auth git-credential`
  (the global config referenced `/usr/bin/gh`, which does not exist here).
- AGENTS.md holds the full bootstrap brief. If a project brief was meant to appear
  above the BOOTSTRAP section, it was not included in the request; it will be added
  when the Phase 1 specification arrives.
- Renderer keeps all logic in `src/renderer/renderer.js` so the CSP can stay strict
  (`script-src 'self'`, no inline scripts).

## Deferred items
- Phase 1 (waiting for the go-ahead).
