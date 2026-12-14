# Progress

## Status
- [x] Preflight (git, node 22, npm, gh installed; GitHub username `omergo445-lgtm`)
- [ ] Scaffold created
- [ ] Dependencies installed (`npm install`)
- [ ] Repo `bbb-ide` created and pushed
- [ ] Cloud build (Windows + Linux) verified

## Decisions
- GitHub username: `omergo445-lgtm` (lowercased from `gh api user`).
- Git identity is configured repo-locally only:
  `omergo445-lgtm <273420522+omergo445-lgtm@users.noreply.github.com>`.
- In this sandbox `XDG_CONFIG_HOME` points at the OpenCode Flatpak config dir, which
  hides the `gh` credentials in `~/.config/gh`; a symlink in the app config dir was
  added so `gh` finds them.
- AGENTS.md holds the full bootstrap brief. If a project brief was meant to appear
  above the BOOTSTRAP section, it was not included in the request; it will be added
  when the Phase 1 specification arrives.

## Deferred items
- Phase 1 (waiting for the go-ahead).
