# BOOTSTRAP (do this once, now, before Phase 1)
The project folder is empty. Set everything up yourself using the terminal.

## Step 0: Preflight
Run `git --version`, `node -v`, `npm -v`, `gh --version`, and `gh auth status`.
- If git, node or gh is missing, stop and tell me exactly what to install.
- If `gh` is not logged in, stop and tell me to run `gh auth login` myself (it needs my browser). Wait for me.
- If `git config user.name` or `user.email` is empty, use `gh api user` to fill them in
  (use the `<id>+<login>@users.noreply.github.com` email). Set them for this repo only.
- Get my GitHub username with `gh api user --jq .login` and use it (lowercased) below.

## Step 1: Save these instructions
Write everything above this BOOTSTRAP section, verbatim, to `AGENTS.md`.

## Step 2: Create the scaffold
Create these files:
- `.gitignore`: node_modules/, dist/, .env, *.log
- `package.json`: name "bbb-ide", productName "Block By Block IDE", version "0.1.0",
  main "src/main/main.js", scripts { start: "electron .", "dist:win": "electron-builder --win --publish never",
  "dist:linux": "electron-builder --linux --publish never" }, devDependencies electron ^45.7.0
  and electron-builder ^26.18.0, author "B.B.B IDE Team <bbb-ide@users.noreply.github.com>",
  homepage "https://github.com/<username>/bbb-ide", license MIT.
- `src/main/main.js`: opens a 1280x800 BrowserWindow (contextIsolation true, nodeIntegration
  false, sandbox true, preload) loading `src/renderer/index.html`; quits when all windows close.
- `src/main/preload.js`: exposes `{ platform, versions }` via contextBridge as `window.bbb`.
- `src/renderer/index.html`: a simple page showing "B.B.B IDE" and the platform.
  Include a CSP meta tag.
- `electron-builder.yml`: appId `io.github.<username>.BlockByBlockIDE`, productName
  "Block By Block IDE", output dir `dist`, files [src/**/*, package.json].
  win targets: nsis (not one-click) + portable, x64, with distinct artifactNames
  (BBB-IDE-Setup-${version}.${ext}, BBB-IDE-Portable-${version}.${ext}).
  linux targets: flatpak + AppImage, x64, category Development, maintainer set,
  artifactName BBB-IDE-${version}-linux-${arch}.${ext}.
- `PROGRESS.md`: status, decisions, deferred items.
- `.github/workflows/build.yml` with this behaviour:
  * triggers: push to main, tags `v*`, pull_request, workflow_dispatch; `permissions: contents: write`
  * job `windows` on windows-latest: checkout, setup-node 22 (npm cache), `npm ci`,
    `npm run dist:win`, upload-artifact `bbb-ide-windows` from `dist/*.exe`
  * job `linux` on ubuntu-24.04: checkout, setup-node 22, then run
    `sudo apt-get update && sudo apt-get install -y flatpak flatpak-builder elfutils fuse3 libfuse2t64`
    and `flatpak remote-add --if-not-exists --user flathub https://dl.flathub.org/repo/flathub.flatpakrepo`,
    then `npm ci`, `npm run dist:linux`, upload-artifact `bbb-ide-linux` from
    `dist/*.flatpak` and `dist/*.AppImage` (if-no-files-found: error)
  * job `release` (only on tags `v*`, needs both): download all artifacts (merge-multiple)
    and attach them with `softprops/action-gh-release@v2` (generate_release_notes: true)
Then run `npm install` (this creates `package-lock.json`, which must be committed).

## Step 3: Create the repo and push
- `git init -b main`, `git add -A`, `git commit -m "Initial scaffold"`.
- Create a PUBLIC repo named `bbb-ide` and push in one step:
  `gh repo create bbb-ide --public --source=. --remote=origin --push`
  (use `--private` instead only if I said so; if the name is taken, tell me and stop).
- Rules: never force-push, never commit secrets or tokens, only touch the repo you just created.

## Step 4: Verify the cloud build
- Run `gh run list --limit 1`, then `gh run watch` on that run (the push already triggered it).
- If a job fails, read the log with `gh run view --log-failed`, fix the cause, commit, push,
  and watch again. Try up to 3 fix cycles, then stop and show me the error.
- When it succeeds, run `gh run download --dir ./_ci-artifacts` (add `_ci-artifacts/` to .gitignore)
  and list the files you got (.exe, .flatpak).
- Print the repo URL and the Actions page URL.

## Step 5: Report, then stop
Update PROGRESS.md, commit and push it, and give me a summary of 10 lines or fewer.
Do NOT start Phase 1 until I say so.
