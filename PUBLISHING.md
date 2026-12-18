# Publishing to the Omarchy plugin marketplace

**Status 2026-12-04: no Verify request is open and none is planned.**
HANCORE-linux closed #14282 as not planned on 2026-12-04 over the bundled
assets (Microsoft's Clippy sprites, the Rubick sample, four unsourced
sounds). Costa keeps them as they are and won't refile. The listing keeps
the verified `d61ab1b` (v1.49.2) snapshot with the "update unverified"
badge. `omarchy plugin add` clones `main`, so new installs get the latest
release. Work is committed on `main` now (the `next` branch is gone), and
a release is bump + tag + push + GitHub release with no Verify issue. A
push to `main` reaches new installs and rebuilds the Pages docs, so push
what is ready to ship. Everything below is the history.

**The compat check (since 2026-12):** the catalog also runs the
marketplace's Omarchy 4.5 / 4.6+ compatibility rules
(`checkQmlCompatibility` in its `site/assets/js/compat-check.js`) on
`main`'s HEAD and publishes the result as `omarchyCompat` in
`site/catalog.json`. Any `error` there reads "needs fixes", and under its
QA & Lifecycle Policy a plugin that fails it with no commits for 90 days
is delisted. A push is the whole fix: no Verify request, no issue. v1.55.4
cleared the first flag; `node tests/marketplace-compat.mjs` keeps it
cleared.

Written 2026-08-28. Status: **listed since 2026-08-30** (#3395,
`approved-and-verified` by HANCORE-linux; snapshot pinned at `6980662` =
v1.40.11), re-snapshotted at `d61ab1b` = v1.49.2 by **#3903**
(`approved-and-verified` 2026-09-02; see "Submission log" at the end).
v1.50.0 is released and **blocked**: **#4870** (Verify form, filed
2026-09-04 at `a544fc2`) was blocked by a maintainer on 2026-09-10 over
`scripts/setup-voice`'s unpinned package installs and unverified model
downloads (the objection and the lines it names are in the submission log
at the end; the options are COS-159 on the board). Costa closed #4870
unapproved on 2026-09-11 rather than argue it, so **nothing is under
review and there is no issue to retarget**. The fix shipped as
**v1.52.0** (released 2026-09-12, where `main` now sits): the script
neither installs nor downloads anything any more, and the same release
stopped publishing a root `AGENTS.md`. See the last two submission-log
entries for what changed and what the maintainer notes must say. That
submission is **#6429**, filed 2026-09-12 at `ff96fee`, and it was
**blocked again** on 2026-09-12 — by a maintainer comment this time,
not a label, over the *printed* install commands not carrying pinned
digests (both bots came back clean; the full wording is in the
submission log). The answer is **v1.53.0**, this commit: every printed
command pins a version, a commit and a sha256, and `setup-voice` checks
them against the bytes on disk before it wires a voice up. Because a
block means there is no approval to invalidate, this released and
**#6429 was retargeted** to the new HEAD rather than filed again — the
edit is what re-runs the bots. That drew a **third block** on 2026-09-23:
`setup_piper()` still wired a voice absent from the catalog, and the
exact versions installed without wheel hashes. The answer is
**v1.54.0**, this commit: `scripts/pins/` holds a `--generate-hashes`
lock per engine and the printed installs run `--require-hashes` against
it, a voice with no digest is a stop rather than a shrug, and the two
omarchy 4.0.3+ facade fixes (lock/idle over IPC, the bar icon's
`showMenuAt`) ride along. Same rule again: this releases and **#6429
gets retargeted** to the new HEAD, not filed again. A **fourth block**
came on 2026-09-30, with the pinning confirmed done and a new ask: the
clone socket fell back to a fixed `/tmp` path and neither end checked
who held it. The answer is **v1.54.1**, this commit: the fallback is
`~/.cache/clippy-voice` and both ends check the other's uid, with the
Python 3.14 kokoro install riding along. #6429 got retargeted again.
A **fifth block** came on 2026-10-04, with the socket fix confirmed and
a new ask: `clippy-ai` passed the prompt (window titles, transcribed
replies) as agent arguments, readable through `/proc`. The answer is
**v1.54.2**, this commit: every agent reads the prompt on stdin or from
a 0700 file, and the plugin's own hops to `clippy-ai` and `warm-voice`
go over stdin too. #6429 got retargeted again.
A **sixth block** came on 2026-10-08, with the stdin fix confirmed and a
new ask: the clone voice's line cache, prewarmed agent lines included,
sat world-readable under `~/.cache/clippy-voice`. The answer is
**v1.54.3**, this commit: every writer runs under umask 077, and an older
cache is closed to 0700/0600 the next time the clone voice comes up.
#6429 got retargeted again. A **seventh block** came the next day: that
migration only ran for a clone voice, so a cache whose voice was switched
away or turned off stayed open. The answer is **v1.54.4**, this commit:
every mount runs `warm-voice --seal`, whatever the voice. #6429 got
retargeted again. An **eighth block** came on 2026-10-20: `crush run`
approves its own tools on a prompt full of window titles a web page
writes. The answer is **v1.55.0**, this commit: only claude and pi, the
two that start with every tool off, are run, and the look's screenshot
goes inline instead of through claude's Read tool. #6429 got retargeted
again. A **ninth block** came on 2026-10-21: the graveyard POST read its
reply into an unbounded collector in the shell's memory. The answer is
**v1.55.1**, this commit: curl stops at 64 KiB (`--max-filesize`) and an
oversized reply takes the ordinary failure path. #6429 gets retargeted
again, and `main` is frozen here from then on.
A **tenth block** came on 2026-10-25, a voice filename reaching `bash -c`.
The fix was done on `next` by the 29th but never pushed, so nothing answered
the comment, and the marketplace's sweep closed #6429 on 2026-11-02 under its
7-day response rule. An author can't reopen a maintainer's close, so
**v1.55.2** went in on a **new Verify request, #14282**, not a retarget.
HANCORE-linux answered within the hour with one Medium finding: the seal
stopped an old daemon but not the old `speak-clone` beside it. **v1.55.3**
closes both, #14282 is retargeted to it, and `main` is frozen at `7c5010e`
while it is open. The 11-14 review confirmed that fix and kept approval
blocked on the graveyard's default, engine and agent provenance and limits,
and asset rights. Answered on 11-16 with no code change, by Costa's call.
`main` moved to **v1.50.1** on 2026-09-11 regardless, released with no
Verify issue on purpose: the badge had read "update unverified" since
v1.50.0 landed (see flow step 5), and `omarchy plugin add` clones the
default branch, so parking `main` was shipping the 4.0.3-broken v1.50.0
to every new install while protecting nothing. **v1.51.0** and
**v1.52.0** followed on 2026-09-12 on the same reasoning, and `main`
sits on v1.52.0. The listing keeps serving the `d61ab1b` (v1.49.2) snapshot and stays
"update unverified" until that release is verified. The marketplace org renamed
`HANCORE-linux` → `omacom` (old links redirect). Everything below is what an
agent needs to take it from here; it mirrors what was done for
`costafot.autoduck` and `costafot.yeet`.

## The flow (https://omarchyplugins.com/publish.html)

Marketplace repo: https://github.com/omacom/omarchy-plugin-marketplace
(docs there: `SUBMISSION.md`, `SECURITY.md`, `VERIFICATION.md`).

1. Repo prep: root `manifest.json` with every field, README with install
   **and remove** commands, `LICENSE`, optional root `preview.png`
   (the marketplace generates card + detail images from it itself; ≤50 MB,
   ≤40 MP). Public GitHub repo, pushed.
2. `omarchy plugin validate ~/Work/omarchy-inappropriate-clippy` — the real
   checkout, not the symlink in `~/.config/omarchy/plugins`.
3. Open the "Submit a plugin" issue form:
   https://github.com/omacom/omarchy-plugin-marketplace/issues/new?template=submit-plugin.yml
   Title `[Plugin]: <name>`. Fields: repository URL, category (dropdown:
   Appearance, Desktop, Developer Tools, Hardware, Productivity, System,
   Widgets, Other), 1–3 tags (AI, Bar, Games, Hyprland, Launcher, Media,
   Power management, Quickshell, Security, System, Workspaces), optional
   suggested tag, maintainer notes, five checkboxes (all required). The
   six headings must stay in order or the bot ignores the issue.
4. Bots comment: "Marketplace validation" (structure + Quattro
   compatibility at the exact HEAD commit) and "Automated security
   baseline" (`passed` / `review-required` / `needs-fixes`). A maintainer
   then applies `approved-and-verified` and it goes live at
   `https://omarchyplugins.com/plugin.html?id=costafot.clippy`.
5. **Every later release needs its own "Verify plugin" issue** with the
   exact target SHA (template `verify-plugin.yml`, action "Verify and
   publish a newer upstream commit"). The listing is pinned to a commit;
   until you file one, new pushes show as "Update unverified".
   **Freeze pushes while a Verify issue is open**: approval requires the
   repo's default-branch HEAD to still BE the target commit —
   `assertPluginUpdateInspection` (scripts/plugin-update.mjs) throws
   `update-upstream-changed` ("The repository HEAD no longer matches the
   requested update commit") otherwise. A push mid-review means editing
   the issue body's Target commit to the new HEAD (the edit re-runs the
   bots; a comment triggers nothing) and waiting again. Local commits are
   invisible to the inspection; only pushes move HEAD. **After approval
   a push to `main` is NOT harmless either** (learned 2026-09-04): the
   snapshot pin protects installs and the reviewed code, but the
   listing's badge follows HEAD of the default branch — the catalog
   re-validates every new HEAD on its own (`upstreamObservedCommit`),
   and any HEAD newer than `verificationCommit` shows as "Update
   unverified" until the next Verify issue is approved, docs-only
   commits included (v1.50.0's docs follow-up `a544fc2` did exactly
   that). Hence the branch rule below.
   **What the badge does and does not cost** (measured 2026-09-11, in
   the marketplace's own code): `catalogVerificationFields`
   (`scripts/catalog-verification.mjs`) sets `verificationStatus:
   "unverified"` on `observedCommit !== verificationCommit`, nothing
   else — so it is binary, one unverified commit ahead reads the same as
   ten, and `verificationSnapshotStatus` stays `verified` throughout.
   And the pin does not reach installs: `omarchy plugin add <url>` is a
   plain `git clone` of the default branch
   (`/usr/share/omarchy/bin/omarchy-plugin-add:120`), no commit, so HEAD
   of `main` is what a user actually gets. Both together: once the badge
   is already unverified, holding a fix off `main` buys nothing and
   costs every new install — which is why v1.50.1 was released into
   exactly that state.
   **A review comment has seven days.** A maintainer comment with no
   contributor reply for a week gets the Verify issue closed by a sweep
   (2026-11-02, dozens of issues in one run, #6429 among them), and
   GitHub won't let the author reopen it. Reply inside the week, even
   if the release isn't ready.
6. **`main` is the marketplace.** `omarchy plugin add` clones the
   default branch and GitHub Pages builds `docs/` from it, so a push to
   `main` ships. Since 2026-12-04 work is committed on `main` directly;
   the `next` branch and the Verify step are gone. Push when it's ready
   to ship. A release is: bump `manifest.json`, tag, push `main`, `gh
   release create`. Before that, `main` sat on the last release tag and
   work went on `next`, because any push flipped the listing to "Update
   unverified" until the next Verify approval.

## Prior art to copy from

- Autoduck submission: omacom/omarchy-plugin-marketplace#2272
  (Desktop; media, quickshell, bar; suggested "audio"; baseline `passed`;
  published the same day). Update: #2516 (Verify form, target commit SHA).
- Yeet submission: #2651 (Productivity; bar, quickshell, media; suggested
  "sharing"). Got `review-required` for the native-messaging host, a
  maintainer found two real bugs, fixed at a new commit and answered in
  the thread. Still open as of 2026-08-28.
- Both shipped with a `v1.0.0` GitHub release and a ~16:9 `preview.png`
  (4267×2400).
- **There is another Clippy in the queue:** #1900, "[Plugin]: Omarchy
  Clippy" (`dev.ebbo.omaclippy`, BernhardRode, submitted 2026-08-23), stuck
  at `needs-fixes` + `security-review-required` because opening it starts a
  tmux session running `claude --dangerously-skip-permissions`. Different
  id, different plugin, no collision — but say so in the maintainer notes
  before a maintainer conflates them: ours runs the user's agent one-shot
  with tools off (`--tools ""`), only with `ai: true`, and never
  persistently.
- `gh issue view <n> -R omacom/omarchy-plugin-marketplace --json body`
  gives the exact body shape; `SUBMISSION.md` there also has a
  `gh issue create` heredoc for doing it from the CLI.

## What Clippy already has

- Manifest: all required fields, id `costafot.clippy`, version 1.40.10 at
  the time of writing (check `manifest.json` — this file goes stale),
  kinds `panel` + `bar-widget`. Validate passes (exit 0, silent) with the
  `docs/` folder in the tree.
- LICENSE (MIT), README, `preview.png` (4267×2400, 16:9 — since v1.40.11 an
  AI-generated deckchair illustration with the comeback line in the
  bubble, before that the bar strip on the gradient card like the other
  two plugins; also the README's hero image), `main` pushed and clean at the time of writing.
- Docs (v1.40.0): the README is the pitch — install + remove, the mouse
  table, a short section per feature with its **Leaves your machine**
  bullets and a screenshot, an uninstall section and a FAQ (v1.40.5;
  every shot including the slap gif is in) — and
  the manual is `docs/`,
  served by GitHub Pages at
  https://costafot.github.io/omarchy-inappropriate-clippy/ (source `/docs`
  on `main`, `jekyll-theme-primer`). The same folder ships in the plugin
  clone, which is what `help` points agents at. Put the URL in the
  submission's maintainer notes and in the marketplace listing's link
  field if the form has one.
- Network, for the security baseline (declare it, don't let the bot find
  it): `curl` in `scripts/fetch-assets` (dev-time, pipes into `sed | jq >
  file`, never a shell); the graveyard's `curl -X POST` from Clippy.qml
  to graveyard.costafotiadis.com (default-on, anonymous
  alias + kill/slap deltas, `set leaderboard off` silences it — the
  disclosure is the README's graveyard bullet and `docs/graveyard.md`);
  and, only with `ai: true`, `scripts/clippy-ai` running the user's own
  coding-agent CLI (`claude -p` etc.) with tools off. No install/
  setup-named files at the root (`scripts/setup-voice` is opt-in and,
  since v1.52.0, installs nothing and downloads nothing — it points `tts`
  at an engine the user installed and prints the install commands when
  there isn't one; say so), no sudo, no binaries.

## Gaps — do these first

1. ~~**README removal line.**~~ Done in v1.40.2: `omarchy plugin remove
   costafot.clippy` sits under the install command.
2. ~~**Tag/release.**~~ Done 2026-08-30. One release per pushed version,
   never moved (v1.40.10 was moved onto each fix commit the Yeet way
   until we read the marketplace's workflows: the bots validate HEAD of
   `main` — `resolveSnapshot()` in `scripts/build-catalog.mjs` takes
   `snapshotCommit || default branch`, and a `[Plugin]:` issue has no
   snapshot commit — and approval re-inspects HEAD at approval time; the
   release is only read via `releases/latest` as the listing's link, so a
   fresh release per version keeps that link on the listed commit and
   nothing depends on the tag). The bots re-run on `issues: opened |
   edited | reopened | labeled | unlabeled` — an issue-body edit is the
   re-run button; comments and pushes trigger nothing.
3. ~~**Preview aspect.**~~ Done (2026-08-29): `preview.png` is 4267×2400
   like the other two; the 2400×260 strip is gone.
3b. **Orphan screenshots.** Five tracked files under `assets/screenshots/`
   are referenced by nothing (`line-book.png`, `line-book-2.png`,
   `menu-2.png`, `screen-look.png`, `slap-line-2.png`, 1.7 MB together)
   and ship in every plugin clone. Delete or keep — Costa's call; the
   README pass that dropped `screen-look.png` left it on purpose.
4. **Maintainer notes** (the form's free text) — say all of this:
   - Profane by default; `clean: true` (menu row "Clean") drops every line
     tagged `nsfw`. The marketplace has no content policy, but disclose it.
   - Rights. The marketplace has a `rights-request.yml` template, so
     disclose up front rather than waiting to be asked. Paste this:

     > The Clippy character, name and artwork are Microsoft's. The sprite
     > sheet and frame data come from clippy.js
     > (https://github.com/clippyjs/clippy.js), fetched by
     > `scripts/fetch-assets` and committed; clippy.js's own licence covers
     > its JavaScript only and says as much, so the artwork here is
     > unlicensed and reproduced as parody. The plugin's code and text are
     > MIT. It is free, not affiliated with or endorsed by Microsoft, and
     > the README says so. If Microsoft objects I will swap in original
     > artwork — the animation engine is atlas-agnostic, so it is a
     > one-file change — or pull the listing, whichever they prefer.

     If a maintainer pushes back, the prior art is that Microsoft has
     tolerated this for over a decade: clippy.js has hosted the same
     `map.png` publicly on GitHub since 2013, and
     `fleshywaffles.vs-code-clippy` ("Clippy", the real Clippit render as
     its icon, no LICENSE, no attribution) has been on Microsoft's own VS
     Code marketplace since 2020-03-09 with ~24k installs. Tolerance is not
     permission, and the honest answer if pressed is the offer to redraw.
   - Config writes: only its own entry in `~/.config/omarchy/shell.json` —
     settings the user picks in the menu, plus a one-time move of a
     pre-icon entry from `plugins[]` into `bar.layout.right` on mount
     (`adoptIntoBar()`). Never touches other keys or files.
   - Plays WAV sounds via QtMultimedia (stock quickshell); reads an
     optional user-supplied `quotesFile`; no external dependencies; install
     and remove via the standard `omarchy plugin add/remove` flow.
   - Docs link: https://costafot.github.io/omarchy-inappropriate-clippy/
     — the full manual (every setting, the agent/voice/graveyard pages,
     what leaves the machine and when).
   - Not #1900. One sentence: different plugin and id; the agent here is
     opt-in, one-shot, tools off — see the prior-art bullet above.
5. **Category/tags.** Desktop (same as autoduck) or Other; tags Bar +
   Quickshell (Games is a stretch); suggest "Fun" as the missing tag.

## After it's listed

- Add the marketplace URL to the README install section (autoduck's
  README does not, but it's the obvious place) and to `docs/index.md`.
- On each release: bump `manifest.json` version, tag, push, `gh
  release create`. No Verify issue since 2026-12-04 (see the status at
  the top).

## Submission log

- 2026-08-30: #3395 filed at `8abcf7f` (v1.40.8), Desktop, bar +
  quickshell, suggested "fun", maintainer notes as drafted above plus the
  "not #1900" line. Validation ✅. Security baseline 🟡 review-required:
  one finding, `curl-pipe-shell` at `scripts/setup-voice:167` (the uv
  bootstrap `curl … | sh`) — fixed in v1.40.9 (uv must come from pacman;
  the script says so and exits) — plus four informational capabilities
  (a `sudo pacman -S espeak-ng` hint string in Clippy.qml, pip/uv into
  setup-voice's own venv, read-only `systemctl --failed` in clippy-ai,
  setup-voice being an installer file) answered in the thread.
  v1.40.10 pre-empted the finding the maintainer was blocking other
  plugins on that night — `Text` elements without `textFormat` showing
  externally sourced strings — with `Text.PlainText` on all 13; issue
  edited to re-run the bots at each commit, release moved each time.
  v1.40.11 (2026-08-30) swaps `preview.png` for the AI-generated
  deckchair hero; the issue body's "The preview image is a screenshot
  of the plugin" sentence must be edited to say it is an AI illustration
  of the character under the same parody stance (that edit re-runs the
  bots on the new HEAD).
  Outcome: `approved-and-verified` 2026-08-30 by HANCORE-linux, listed at
  `6980662` (v1.40.11) — labels submission/validated/listed on the closed
  issue, the registry entry carries the four reviewed capabilities.
  Still pending from "After it's listed": the marketplace URL in README +
  docs/index.md.
- 2026-08-31: #3903 (Verify form, "publish a newer upstream commit")
  filed at `ae3e6a5` (v1.49.0). Validation ✅, baseline 🟡 with the same
  four capabilities as #3395 (no findings); answered in the thread with
  the per-capability breakdown plus a what-changed-since-v1.40.11
  summary. 2026-09-01: retargeted to `1e2bb79` (v1.49.1, the setup-voice
  self-heal fix) by editing the issue body's Target commit — the edit is
  the re-run button, a comment triggers nothing — and the bots re-ran:
  compatibility ✅ at `1e2bb79`, baseline 🟡 identical but for
  `setup-voice:174` → `:180`; noted for the maintainer in a comment.
  Later that day: v1.49.2 (speak-clone's daemon-death and slow-download
  error paths, prompted by the same reporter's next traceback) released
  and #3903 retargeted a second time to its commit, same
  edit-the-body procedure. 2026-09-02 00:26 UTC: closed
  `approved-and-verified` at the v1.49.2 commit (`d61ab1b`). The freeze
  lifted with it; v1.50.0 (volume knobs) was pushed and released later
  that day with no Verify issue filed — Costa's call ("don't make a
  verification issue yet").
- 2026-09-04: the catalog had picked up v1.50.0 on its own
  (`upstreamValidatedCommit` = `a544fc2`, `upstreamCheckStatus: passed`)
  and the listing showed `verificationCoverage: update-unverified`. #4870
  (Verify form, "publish a newer upstream commit") filed at `a544fc2`
  (v1.50.0 + the docs-only follow-up, which is where the tag sits).
  Validation ✅, baseline 🟡 with the same four capabilities (only
  `Clippy.qml:2712` → `:2736`); answered in the thread with the
  per-capability breakdown plus the what-changed-since-v1.49.2 summary
  (the volume knobs). Same day, checking the listing showed why the
  old "pushes are harmless after approval" note was wrong (the badge
  follows HEAD — see flow step 5/6), so `main` was reset to the
  v1.50.0 tag and this entry's commit moved to the new `next` branch;
  from here on `main` moves only at release time.
- 2026-09-10: **#4870 blocked**, by HANCORE-linux as a maintainer this
  time, not a bot: "Blocked at `a544fc2…`: `scripts/setup-voice`
  installs unpinned Python packages and downloads executable model
  artifacts from mutable or unverified sources without hashes, then
  loads them locally. This leaves the optional voice setup exposed to
  upstream or package compromise." The issue carries
  `security-review-required` and stays open. This is NOT one of the four
  reviewed capabilities — the per-capability answer stands and was not
  what the block is about; it is a new objection about supply chain, and
  every line it covers is in `scripts/setup-voice` on the opt-in path
  the plugin never runs itself: `pip install kokoro-onnx` (:96),
  `pip install piper-tts` (:139), `uv pip install chatterbox-tts`
  (:180), the kokoro model `curl` from a GitHub release (:101-102), the
  piper voices `curl` from `huggingface.co/rhasspy/piper-voices` at
  `resolve/main` (:147-148), and chatterbox's `from_pretrained()` in the
  generated daemon (:275, ~3 GB from HF on its first line). No versions
  pinned, no immutable refs, no checksums.
  **COS-159** on the board holds the four ways out (pin versions +
  immutable refs + sha256; pin only; argue the scope, which already
  failed with this reviewer once; or drop the engine installs from the
  shipped script and document them) and takes the decision; whatever is
  chosen gets recorded here.
- 2026-09-11: **#4870 closed by Costa** at 00:21 UTC, unapproved — the
  labels stayed `validated` + `security-review-required` +
  `plugin-update`, so the listing is untouched at `d61ab1b` (v1.49.2).
  "i closed the submission so we will make a new one when I am happy
  everything is fixed." Consequences for whoever picks this up: nothing
  is under review, so flow step 5's push freeze does not apply (step 6's
  badge rule still does — that is why `main` stays on `a544fc2`), there
  is no Target commit to retarget, and the next marketplace step is a
  brand-new Verify issue filed at the release that fixes COS-159, with
  the supply-chain answer in its maintainer notes rather than argued
  after the fact.
- 2026-09-11: **v1.50.1 released** (merge `next` → `main`, tag, push,
  `gh release create`) with **no Verify issue** — the first release here
  that deliberately leaves the listing unverified. The reasoning is in
  flow step 5's badge note: the listing had been "update unverified"
  since v1.50.0, the badge cannot get worse, and `omarchy plugin add`
  clones the default branch, so the freeze was handing every new
  installer the build that corrupts `shell.json` under omarchy 4.0.3.
  Costa's call, asked and answered. `main` now sits on the v1.50.1 tag,
  the branch rule continues from there, and the next submission is the
  one that carries the COS-159 fix.
- 2026-09-12: **v1.51.0 released**, same shape and same reasoning as
  v1.50.1 — no Verify issue, because the badge is already unverified and
  the default branch is what a new install clones. It restores widget
  avoidance under omarchy 4.0.3 by sampling `omarchy-shell shell
  debugBarGeometry`, which is worth flagging for whoever writes the next
  maintainer notes: the verb is undocumented and read-only, and it is the
  plugin asking the shell it runs in where its own bar widgets are, not a
  new capability. Costa confirmed the behaviour by hand before the
  release (COS-162). `main` sits on the v1.51.0 tag; the COS-159
  supply-chain fix is still the condition for the next submission.

- 2026-09-12: **COS-159 answered** on `next` (v1.52.0, unreleased as this
  is written). Of the four options Costa picked the last one: drop the
  engine installs from the shipped script and document the manual steps.
  `scripts/setup-voice` now installs nothing and downloads nothing — it
  probes for an engine already on disk, writes the glue (kokoro's
  `say.py`, the clone `daemon.py` and `speak-clone`), sets `tts`, and
  when an engine or a model is missing it PRINTS the exact commands to
  stderr and exits 1. The same commands are `docs/voice.md`'s, so a user
  runs them in their own shell with their own pins and hashes. The three
  `pip`/`uv pip` lines, both model `curl` sets and chatterbox's
  `from_pretrained` fetch are gone from the executed paths; the clone
  daemon sets `HF_HUB_OFFLINE` before importing chatterbox and exits with
  a one-line reason on a cold cache, so it cannot pull ~3 GB on its own
  either. Nothing in the repo now resolves a package version or a model
  URL. **Maintainer notes for the next Verify issue should say exactly
  that**, in this order: (1) the blocked lines are gone rather than
  pinned — no unpinned install remains because no install remains; (2)
  what the script still does is local file writing plus one
  `omarchy-shell … set tts`; (3) the install commands moved to
  `docs/voice.md` and to the script's own stderr, where the user runs
  them; (4) `HF_HUB_OFFLINE` on the daemon closes the last fetch. Do not
  re-argue the four reviewed capabilities — that answer stood and was
  never what #4870 blocked on.

- 2026-09-12: **COS-160 done** on `next`, and it has to go out in the same
  release as COS-159 or the submission gets bounced twice for two
  different reasons. The tracked root `AGENTS.md` (86 KB) and `CLAUDE.md`
  are gone: the rules are a tracked `REFERENCE.md`, and the checkout keeps
  one-line untracked pointers to it, both gitignored. `omarchy plugin add`
  is a plain clone of the default branch, so before this every install
  dropped an unreviewed instruction file into
  `~/.config/omarchy/plugins/costafot.clippy/` for any agent opened in or
  above it to read. This is the same maintainer's objection that refused
  Costa's omarchy-android-dev submission (#5546, 2026-09-08, "remove
  `AGENTS.md` (and any equivalent agent-instruction file) from the
  installed/published plugin tree … then submit a newly validated
  commit"), and that fix went on to be approved — so it is pre-empted
  here rather than answered later. A symlink was tried first:
  `omarchy-plugin-validate` refuses symlinks anywhere in a plugin folder.
  **Worth one line in the next Verify issue's maintainer notes**, after
  the setup-voice points: the published tree carries no
  agent-instruction file, by the same reasoning as #5546.
  `PUBLISHING.md` stays tracked on purpose — nothing auto-reads it, and
  omarchy-android-dev ships its own.

- 2026-09-12: **v1.52.0 released** — merge `next` → `main`, tag, push,
  `gh release create`, no Verify issue yet. Third release in a row into
  an already-unverified badge, same reasoning as v1.50.1 and v1.51.0,
  but the first one that is *ready* for the submission rather than just
  better than what `main` was serving: it carries both answers a
  maintainer is now primed to look for — the setup-voice supply-chain
  fix (COS-159) and no published agent-instruction file (COS-160). The
  Verify issue at this commit is the next step and Costa's call when to
  send it; when it goes out, the notes are the two entries above, in
  that order, and COS-159 and COS-160 close with it.

- 2026-09-12: **#6429 filed** (Verify form, "publish a newer upstream
  commit") at `ff96fee` = v1.52.0, with the maintainer notes as a comment
  since the verify template has no notes field. They say, in order: the
  blocked lines are gone rather than pinned (setup-voice installs and
  downloads nothing, prints the commands instead, `docs/voice.md` carries
  them); the clone daemon's `HF_HUB_OFFLINE` closes the third fetch;
  nothing in the repo resolves a package version or a model URL; the
  published tree no longer carries a root `AGENTS.md`, volunteered
  against #5546 rather than waiting to be told; and the user-facing
  changes since v1.49.2, with v1.51.0's `debugBarGeometry` sampling
  flagged as read-only and not a new capability. The four reviewed
  capabilities were deliberately NOT re-argued — that answer stood in
  #3395 and #3903 and was never what #4870 blocked on. **`main` is frozen
  at `ff96fee` while this is open.**
  Bots, same day: validation ✅ at `ff96fee`, baseline 🟡
  review-required with **no findings** and the same four capabilities
  (`privilege`, `package-manager`, `service-management`, `installer`).
  Answered in the thread, because the capability list now needs one
  thing said out loud: the `pip install` / `sudo pacman` lines it cites
  in `scripts/setup-voice` (:89, :108, :132, :134, :169) are all inside
  `cat >&2 <<EOF` heredocs — printed text, not execution. To a maintainer
  who has just blocked this plugin over those exact lines, an unexplained
  capability list naming them again reads as nothing having changed. If
  the script is ever restructured, check what the scanner cites before
  assuming the answer still holds.

- 2026-09-13: **#6429 blocked** — HANCORE-linux, 2026-09-12T20:51Z, at
  `ff96fee`: "optional voice setup downloads executable models and
  dependencies without pinned digests, including content from mutable
  upstream locations. Bind every executed artifact to immutable identity
  and verified integrity, then revalidate." Both bots were clean
  (validation "Ready for verified update review"; baseline the usual
  amber, `"findings":[]`, the same four informational capabilities), and
  the comment landed 11 hours after the thread already explained that
  every cited line sits in a `cat >&2 <<EOF` heredoc. So it was read and
  the bar moved rather than missed: #4870 said "installs unpinned
  packages", this says "every executed artifact", which only has content
  if it covers the commands the script prints — unversioned
  `pip install kokoro-onnx`, and piper voices off `resolve/main`, the
  mutable ref the heredoc itself flagged. **Answered by pinning rather
  than arguing a second time** (v1.53.0, on `next`): exact versions for
  all three engines, the kokoro models by sha256, the piper URL at a
  commit with all 176 voices' digests in `scripts/piper-voices.sha256`,
  the chatterbox model at a revision with its five digests in the
  script — and `setup-voice` verifies each against the bytes on disk
  before it wires a voice up, so the digests are enforced and not just
  printed. The clone daemon stopped calling `from_pretrained` for the
  same reason: it now loads the pinned revision out of the cache. Next
  step is a release, then edit #6429's Target commit to it; the four
  reviewed capabilities stay un-re-argued, as in #3395 and #3903.

- 2026-09-13: **v1.53.0 released at `9f11960` and #6429 retargeted to it**,
  rather than filed again: a block leaves no approval to invalidate, and
  the body edit is what re-runs the bots (a comment triggers nothing).
  The thread comment says, in order: the cited lines still don't execute,
  but "every executed artifact" only has content if it reaches the
  printed ones, so those pin — exact versions for all three engines (a
  PyPI version is immutable once published), the kokoro models by sha256
  on a release tag, the piper voices off commit `1162a917` instead of
  `resolve/main` with all 176 digests in `scripts/piper-voices.sha256`,
  the chatterbox model at revision `5bb1f6ee` with its five in the
  script — that `setup-voice` hashes what is on disk against them and
  refuses on a mismatch, so they gate rather than decorate; that the
  clone daemon stopped calling `from_pretrained()` (it resolves `main`
  at load time, which would undo the pin where it matters) in favour of
  `from_local()` on the pinned snapshot; and that the two `pacman` lines
  are unchanged because distro packages come signed. The four reviewed
  capabilities were again left un-re-argued. `main` is frozen at
  `9f11960` while this is open.

- 2026-09-24: **#6429 blocked again at `9f11960`**, HANCORE-linux, 03:00
  EEST on the 23rd: "`setup_piper()` explicitly wires voices absent from
  the pinned checksum catalog, and exact PyPI versions are installed
  without artifact hashes. Fail closed for unpinned voices and bind
  installed wheels/sdists to verified hashes before revalidating." Both
  true of v1.53.0, both answered on `next` for v1.54.0 by doing rather
  than arguing: `scripts/pins/{kokoro,piper,chatterbox}.txt` are
  `uv pip compile --generate-hashes` locks (every wheel, every sha256;
  chatterbox's constrained to the versions of a venv that runs the
  daemon), and the printed commands are `pip install --require-hashes -r`
  and `uv pip install --require-hashes -r` against them; `setup_piper`'s
  "wiring it up anyway" branch is a stop that names
  `~/.local/share/piper-voices/piper-voices.sha256` as the one place a
  user can vouch for a newer voice (`piper_pins` reads it next to the
  catalog). Next step is the v1.54.0 release, then edit #6429's Target
  commit to it, with a thread comment that quotes the two asks and
  points at the two files.

- 2026-09-26: **v1.54.0 released at `2a52414` and #6429 retargeted to it**,
  the same move as on the 13th, after a run on the live shell first
  (COS-285): asleep 5-8 s after a lock and awake after the unlock, the
  menu centred under the icon over `showMenuAt`, and all four piper paths
  of `setup-voice` (nothing on disk, uncatalogued, wrong bytes, vouched)
  doing what the changelog says. The thread comment opens with thanks
  for the three reviews, then quotes the two asks and answers each with
  the file and line: `setup_piper`'s stop at `:407` plus the user pins
  file it names, and the three `--require-hashes` installs at `:170`,
  `:194`, `:239` against `scripts/pins/`. It flags the host-IPC probe
  (`lock isLocked`, `idle status`, read-only, 10 s) and the `showMenuAt`
  verb so the diff doesn't surprise the reviewer. Labels at posting:
  validated / security-review-required / plugin-update. The bots re-ran
  off the body edit within 30 s and **edited their original 12 Sept
  comments in place** rather than posting new ones (so a "last comment
  isn't mine" check never sees them; only a maintainer trips it):
  validation passed at `2a52414`, baseline amber with `"findings":[]`
  and the same four capabilities. `main` is frozen at `2a52414` while
  it is open.

- 2026-09-30: **#6429 blocked a fourth time at `2a52414`**, HANCORE-linux,
  19:30Z. The pinning asks are confirmed done ("missing Piper digests now
  fail closed and the printed pip installs use `--require-hashes`"); the
  new blocker is the clone socket: with no `XDG_RUNTIME_DIR`, the
  generated `speak-clone` and `scripts/warm-voice` connected to a fixed
  `/tmp/clippy-voice.sock` without checking who held it, so another
  local account could bind it first and read the lines and the sample's
  path. Answered on `next` for v1.54.1 by doing: the fallback is
  `~/.cache/clippy-voice` (all three of daemon, client and warm-voice),
  the daemon `chmod 600`s the socket and drops any connection whose
  `SO_PEERCRED` uid isn't its own, and both clients check the daemon's
  uid the same way before sending anything. `scripts/duck`'s `/tmp`
  fallback went in the same pass, before a fifth block could name it.

- 2026-10-02: **v1.54.1 released at `e6dad8d` and #6429 retargeted to it**,
  the same move as on the 13th and the 26th, carrying the two Python 3.14
  pin commits that were waiting on `next`. The thread comment quotes the
  one ask and answers it with file and line: the `~/.cache/clippy-voice`
  fallback (`scripts/setup-voice:522`, `:632`, `scripts/warm-voice:91`),
  the clients' `SO_PEERCRED` check (`scripts/setup-voice:647-652`,
  `scripts/warm-voice:97-102`), the daemon's `0600` and peer drop
  (`scripts/setup-voice:538`, `:566`); then `scripts/duck:23`, and flatly
  the `--universal` relock and `--ignore-requires-python` so the bigger
  pins diff doesn't surprise anyone. No thanks this time. The bots
  re-ran in place within a minute: validation passed at `e6dad8d`,
  baseline amber with `"findings":[]` and the same four capabilities.
  `main` is frozen at `e6dad8d` while it is open.

- 2026-10-04: **#6429 blocked a fifth time at `e6dad8d`**, HANCORE-linux,
  13:25Z. The socket fix is confirmed; the new blocker is
  `scripts/clippy-ai:468-505` passing the prompt (window titles,
  transcribed replies) as agent arguments, readable by any local account
  through `/proc/<pid>/cmdline`. The comment also says "the complete
  remaining source review is unfinished", so more can come. Answered on
  `next` for v1.54.2 by closing the whole class rather than the cited
  lines: `run_agent` writes system, user and combined prompt into a 0700
  `mktemp -d` under `$XDG_RUNTIME_DIR` and every agent reads it on stdin
  or by path (claude `--system-prompt-file`, codex `exec -`, pi/omp
  `--system-prompt <path>` plus stdin, opencode/copilot/crush/gemini
  stdin, grok `--prompt-file`); and the two hops before it, which the
  "transcribed replies" wording also covers — `clippy-ai --reply/--said/
  --recent` from Clippy.qml and AgentBrain.qml, and `warm-voice --lines`
  carrying agent lines — now go over stdin as JSON. Checked with a
  `/proc/*/cmdline` watcher and a random marker in the reply: zero hits
  for claude, codex, pi, opencode and copilot, all answering; crush,
  gemini, grok and omp aren't logged in here (their argv form fails the
  same way), so those four follow their docs, as before. The TTS path
  was already stdin end to end.
  Live in the shell on 2026-10-08 (repo symlinked in, `ai` on for the
  run): an IPC `reply` carrying a marker came back as a comeback and the
  enable-triggered batch brought 5 lines from claude, with the marker on
  no command line but the test's own `omarchy-shell … reply` call.

- 2026-10-08: **v1.54.2 released at `a618775` and #6429 retargeted to it**,
  the same move as on the 13th, the 26th and the 2nd. The thread comment
  quotes the one ask and answers it with file and line: the `0700`
  `mktemp -d` (`scripts/clippy-ai:484`) and each agent's stdin or path
  form (`:498`-`:531`), then the hop before it (`--stdin` at
  `scripts/clippy-ai:68`, `Clippy.qml:1060`, `AgentBrain.qml:127`), then
  `warm-voice --lines` off argv (`scripts/warm-voice:62`,
  `Clippy.qml:2083`), volunteered before a sixth block could name it.
  No thanks. `main` is frozen at `a618775` while it is open.

- 2026-10-08: **#6429 blocked a sixth time at `a618775`**, HANCORE-linux,
  23:16Z, five hours after the retarget. The stdin and peer-UID fixes
  are confirmed; the new blocker is persisted audio: Clippy.qml prewarms
  private agent lines through `scripts/warm-voice`, and `setup-voice`'s
  daemon saves them under `~/.cache/clippy-voice` with no owner-only
  modes, so under umask 022 another local account can read the WAVs,
  including lines never played. True on this box: the dir was 0755 with
  0644 files. Answered on `next` for v1.54.3 (COS-332) by closing every
  writer, not the one cited: daemon.py, speak-clone and warm-voice set
  umask 077 first (so their ffmpeg, aplay and spawned daemon inherit
  it); the daemon on start and warm-voice on every run seal an older
  cache (dir 0700, any group/other-readable regular file 0600, symlinks
  skipped); speak-clone chmods the dir on every call. warm-voice is what
  reaches existing installs, since it ships with the plugin and runs on
  every mount with a clone voice. Volunteered alongside: setup-voice
  makes the clone's `voices/` dir 0700 (the sample can be the user's
  own voice), and `scripts/duck` runs under umask 077. Checked in a
  scratch HOME under umask 022 with the real GPU and model: a seeded
  0755/0644 cache came out 0700/0600, the fresh render, its tempo
  derivative, daemon.log and the socket all 0600, a symlink in the
  cache left alone, and a `warm-voice --lines` batch on the same daemon
  the same. A user who used a clone and moved off it keeps an old cache
  nothing touches any more; the CHANGELOG gives the one `chmod` for it.

- 2026-10-09: **v1.54.3 released at `6cdff5a` and #6429 retargeted to it**,
  the same move as on the 13th, the 26th, the 2nd and the 8th. The thread
  comment quotes the one ask and answers it with file and line: umask 077
  in the daemon (`scripts/setup-voice:488`), speak-clone (`:625`) and
  `scripts/warm-voice:21`; the 0700 dir (`seal()` at
  `scripts/setup-voice:528-538`, speak-clone `:647-648`,
  `scripts/warm-voice:100-101`); an older cache's files closed in place
  (`scripts/setup-voice:531-536`, `scripts/warm-voice:102-107`) and why
  warm-voice reaches existing installs (`Clippy.qml:2101-2107`); then,
  flatly, the 0700 `voices/` dir (`scripts/setup-voice:437-438`) and
  `scripts/duck:20`. No thanks. The bots re-ran in place within a minute:
  validation passed at `6cdff5a`, baseline review-required with
  `"findings":[]` and the same four capabilities. `main` is frozen at
  `6cdff5a` while it is open.

- 2026-10-09: **#6429 blocked a seventh time at `6cdff5a`**, HANCORE-linux,
  14:04Z, two and a half hours after the retarget. The new writers and
  the clone path are confirmed private; the new blocker is migration:
  an existing cache was only sealed while a clone voice was selected,
  so one switched away or turned off before upgrading stayed readable.
  This was the case the v1.54.3 entry above left to a CHANGELOG `chmod`.
  Answered on `next` for v1.54.4 (COS-333): `warm-voice --seal` closes
  `~/.cache/clippy-voice` if it exists, creates nothing and exits, and
  `sealProc` in Clippy.qml runs it on every mount whatever the voice.
  Checked by running that exact QML block in a throwaway `quickshell -p`
  against a scratch HOME (0755/0644 in, 0700/0600 out), plus `--seal`
  alone on an old cache (symlink left alone), on no cache (nothing
  created), and the normal warm path. Not live in the shell: the session
  was locked and `omarchy restart shell` refuses then. This box is the
  reviewer's exact case (tts false, 1,286 files 0644 in a 0755 dir), so
  the next shell start is the live check.

- 2026-10-09: **v1.54.4 released at `81bee87` and #6429 retargeted to it**,
  the same move as the five before. The thread comment quotes the one ask
  and answers it with file and line: `sealProc` on every mount
  (`Clippy.qml:2145-2154`), `--seal` (`scripts/warm-voice:44-46`) running
  only `seal()` (`:32-42`, creates nothing, reads no setting, contacts no
  daemon), and the clone path's seals unchanged (`scripts/warm-voice:122`,
  `scripts/setup-voice:528-538`). The bots re-ran in place within a
  minute: validation passed at `81bee87`, baseline review-required with
  `"findings":[]` and the same four capabilities. `main` is frozen at
  `81bee87` while it is open.
  Live in the shell the same evening, once unlocked: with tts false,
  `omarchy restart shell` took `~/.cache/clippy-voice` from 0755 with
  1,286 files at 0644 to 0700 with none left open, no clippy warnings in
  the journal (COS-334).

- 2026-10-20: **#6429 blocked an eighth time at `81bee87`**, HANCORE-linux,
  17:40Z, eleven days after the retarget: `scripts/clippy-ai:127-131,
  527-528` feeds window titles, which a web page sets, to `crush run`, and
  Crush v0.98.1 approves that session's shell and file tools, so a page
  could prompt-inject commands against `docs/ai.md`'s "tools off". The
  same was true or unproven for every agent but claude and pi: opencode,
  gemini, copilot and grok ran with no tools flag, codex exec keeps a
  read-only shell and loads `~/.codex/config.toml`'s MCP servers (railway
  on this box), omp's `--no-tools` is built-ins only, and claude's image
  mode switched Read on. Answered on `next` for v1.55.0 (COS-342, Costa's
  option 1 of two): clippy-ai runs claude and pi only, any other agent
  exits 3 before a fact is gathered; claude adds `--strict-mcp-config`
  and takes the screenshot as a stream-json image block, pi adds
  `--no-mcp` and takes it as `@<path>`; the look grims a JPEG. Checked
  here: claude's init event reads `"tools":[]` with no MCP server in both
  modes (and does list railway and linear without `--strict-mcp-config`
  once user settings load), the image turn is accepted up to the API
  call; pi through clippy-ai makes a batch, judges an image, answers
  NONE for its tools and leaves an injected `touch` undone. Not checked
  live: a claude answer (the CLI's login had expired) and the look in the
  shell (the session was locked).
  Live the next day, once Costa logged the CLI back in and unlocked:
  claude through clippy-ai made a batch in 11 s and left an injected
  `touch` undone; the exact image call read "ZEBRA 7431" off a test PNG.
  After `omarchy restart shell` with `ai` on, `aiAgent crush` put "crush
  can't be run with its tools off" in the `ai` verb, and with the
  override cleared the next refill brought 5 lines from claude and
  cleared the reason. A full-screen `grim -t jpeg` on DP-2 came out
  336 KB against 684 KB as PNG. The look itself wasn't run, since it
  would send his real screen; `ai` went back off (COS-342).

- 2026-10-20: **v1.55.0 released at `261242d` and #6429 retargeted to it**,
  the same move as the six before. The thread comment quotes the one ask
  and answers it with file and line: the claude/pi gate
  (`scripts/clippy-ai:109-115`) and what it drops and why; claude's
  `--tools "" --strict-mcp-config` (`:516`) and why the second flag is
  new; pi's `--no-tools --no-mcp` (`:532-533`); the screenshot attached
  instead of opened by a tool (`:522-527`, `:531`) and the JPEG look
  (`Clippy.qml:874`, `:885`); then, flatly, `docs/ai.md:18-25` and the
  `ai` verb's reason (`AgentBrain.qml:54`, `:153`). The bots re-ran in
  place within a minute: validation "Ready for verified update review"
  at `261242d`, baseline review-required with the same four
  capabilities. `main` is frozen at `261242d` while it is open.

- 2026-10-21: **#6429 blocked a ninth time at `261242d`**, HANCORE-linux,
  12:27Z, fifteen hours after the retarget: `Clippy.qml:2233-2253` sends
  the default-on graveyard POST through curl into an unbounded
  `StdioCollector` and parses only once curl exits, so a compromised
  graveyard endpoint could answer 200 with a body big enough to exhaust
  the shared shell's memory before `-m 10` acts. The comment ends "the
  remaining source review is incomplete", so a tenth block is likely.
  Answered on `next` for v1.55.1 (COS-345): `lbProc` passes
  `--max-filesize 65536`. The reply is ~100 bytes (`{handle, kills,
  slaps, rank, total}`), and `lbProc` is the plugin's only curl. Checked
  here against a local server: a 50 MB reply with a Content-Length is
  refused before a byte reaches stdout, one without is cut at exactly
  65,536 bytes, both exit 63 into the existing failure path (deltas held,
  backoff), and a normal reply and a 500 behave as before. The same
  `Process`/`StdioCollector` block in a throwaway `quickshell -p` peaked
  at 191 MB capped against 662 MB uncapped on two 50 MB replies. Live
  in the shell: after `omarchy restart shell` the real `/bump` reply
  parsed under the cap (`leaderboard` read "#2 of 6"), no clippy
  warnings in the journal.

- 2026-10-23: **v1.55.1 released at `43cf733` and #6429 retargeted to it**,
  the same move as the seven before. The thread comment quotes the one ask
  and answers it with file and line: `--max-filesize 65536`
  (`Clippy.qml:2248`) and the ~100-byte reply, refused up front on a
  Content-Length and cut at 65,536 bytes without one (curl 8.4+), so
  `lbOut` (`:2253`) never holds more than 64 KiB; exit 63 into the
  existing failure path (`:2266-2275`, deltas held, backoff up to 16
  minutes); the local-server check; then, flatly, that `lbProc` is the
  only curl the plugin runs. The bots re-ran in place within a minute:
  validation "Ready for verified update review" at `43cf733`, baseline
  review-required with `"findings":[]` and the same four capabilities.
  `main` is frozen at `43cf733` while it is open.

- 2026-10-25: **#6429 blocked a tenth time at `43cf733`**, HANCORE-linux,
  20:34Z, two days after the retarget, rated Medium: `scripts/voice-scan:45-51`
  keeps a downloaded Piper model's basename as-is, `applyVoice` hands it
  to `piperCmd` (`Clippy.qml:489`), which splices it into the command
  unquoted, and `launchTts` (`:1982`) runs that with `bash -c`. The GUI
  picker never goes through `setup_piper`'s checksum gate. The ask:
  structured arguments, or quoting plus validated names and rates; check
  saved settings on upgrade; a regression that keeps shell syntax inert.
  It again ends with the full-source review and approval "still
  pending". Clone wav names had the same shape and weren't flagged.
  Answered on `next` for v1.55.2 (COS-349) with validation, not quoting,
  because warm-voice and `currentVoiceId` parse these strings with `\S+`:
  voice-scan and `piperCmd`/`cloneCmd` refuse a piper name with ASCII
  outside `[A-Za-z0-9_.-]`, a clone name outside `[A-Za-z0-9_-]`, and a
  rate that isn't a whole number, and `ttsCmdSafe` keeps any saved string
  that starts like a picker-built one from reaching bash unless it is
  exactly what the builders make. Checked here: voice-scan on a fake
  HOME with eleven piper models and five wavs offers only the safe ones
  (the old one listed all of them and broke its JSON on a string rate);
  27 node cases on the builders and the gate, nested shapes and knob
  injection included, and `piperCmd` byte-identical for a safe voice.
  Live: the old picker's string for `x;cd;touch${IFS}clippy-pwned;.onnx`,
  saved as `tts`, created `~/clippy-pwned` on the next `say` under the
  old QML; after `omarchy restart shell` the same saved string did not
  run (no marker, one journal line, `voice` "not run", picker "custom"),
  nor once restored from `ttsSaved`; a safe piper voice still listed,
  built and passed the gate. `tts` and `ttsSaved` put back as they were,
  `omarchy-plugin-validate` exit 0.

- 2026-11-02: **#6429 closed unapproved** by HANCORE-linux at 09:41Z, state
  reason "not planned", under the 7-day response rule: the tenth block sat
  a week with no reply, because v1.55.2 was finished on `next` on 10-29 and
  never pushed. It was a sweep, not a verdict; the same run closed dozens
  of Verify issues. The closing note says to reopen or submit an updated
  request once the review points are addressed. `viewerCanReopen` is false
  for Costa, so it's a new request.

- 2026-11-07: **v1.55.2 grew before it was released.** The block's own ask
  for a regression had nothing in the tree, so `tests/voice-names.mjs` went
  in: a fake HOME, the real voice-scan, the builders cut out of Clippy.qml,
  and bash running the old picker's strings, with a control that the
  payloads fire without the gate. 138 checks, and it fails on `43cf733`.
  A read-only self-audit of the whole tree, written to find the next block
  first, turned up these, all fixed here and each checked in a scratch HOME:
  `clippy-ai` ran `git status`/`git log` in every `~/Work` repo, and git
  obeys that repo's `.git/config` (`core.fsmonitor` fired under the old
  script, not the new one), so the last commit's date now comes out of
  `.git/logs/HEAD` and the uncommitted-changes jab is gone; the agent's
  reply had no cap (block 9's shape), now `head -c 65536` plus a cut to the
  count asked for and 280 characters a line; the agent's cwd was `/tmp`,
  now the 0700 `$priv`; clone samples were 0644 in a 0755 dir, `seal()` now
  closes them; a `daemon.py` from before v1.54.3 was never replaced and
  every clone line started it, so `seal()` clears its exec bit and says to
  rerun setup-voice (the three strings it looks for are the fixes of
  v1.53.0, v1.54.1 and v1.54.3); `warmBook` and `warmAgentLines` skipped
  `ttsCmdSafe`; setup-voice took an unchecked voice or clone name into its
  `bash -c "$CMD"` and piper_pins' regex, and an unchecked rate;
  AgentBrain logged a short batch's raw lines to the journal; BarWidget put
  the screen name in a shell string; and the docs said "nothing else" about
  the graveyard while it POSTs empty on every mount and wake (for the
  rank), and "he doesn't read your files" while the agent context counts
  shell history. The docs now say so. Live after `omarchy restart shell`:
  mounts clean, `voice` answers, this box's old daemon lost its exec bit
  with the journal line, samples 0700/0600. Left alone on purpose: the
  picker offers a Piper model with no digest check. The reviewer named
  that path on 10-25 and asked only about the filename, and gating it
  takes away a model you trained or were sent. COS has the issue.

- 2026-11-07: **v1.55.2 released at `f958b93` and #14282 filed at it**, the
  form as on #6429 with the new Target. The form has no notes field, so the
  first comment names #6429, answers the block's three asks with file and
  line, and lists the rest of the diff flatly. The bots ran within two
  minutes: validation passed at `f958b93`, baseline amber with the same
  four capabilities and no findings. `main` is frozen at `f958b93` while
  it is open. Reply to any review comment inside seven days.
- 2026-11-07: **HANCORE-linux's first comment on #14282**, 30 minutes after
  the reply, one Medium at `f958b93`: `warm-voice` sealed an old `daemon.py`
  but `speak-clone` ran anyway, and one from before v1.54.1 sends the line
  and sample path to whoever holds the socket, in `/tmp` when
  `$XDG_RUNTIME_DIR` is unset. True of this box's own client. **v1.55.3**
  (`7c5010e`) judges the pair together and closes both, a clone line that
  beats the mount's seal waits for it, and `tests/voice-seal.mjs` runs the
  real v1.54.0 and v1.54.2 clients (37 of 85 checks fail on `f958b93`).
  Target edited and the reply posted the same evening; the bots rewrote
  their two comments in place: validation passed at `7c5010e`, baseline
  amber with the same four capabilities and no findings.
- 2026-11-14: **HANCORE-linux's second comment on #14282**, at `7c5010e`.
  The Medium is confirmed fixed. One new Low: the graveyard POSTs on mount
  and wake by default (opt-out, not opt-in). Approval stays blocked on three
  things named without a finding: provenance and resource limits for the
  optional engines and agent, and permission for the third-party assets.
  Reply due 2026-11-21.
- 2026-11-16: **replied on #14282**, no code change, Target still `7c5010e`
  (https://github.com/omacom/omarchy-plugin-marketplace/issues/14282#issuecomment-6923743481).
  Costa's calls: the graveyard stays on by default, explained with what is
  sent and what the server keeps (handle, kills, slaps, last update; no IP
  in the app), and the Low is accepted. The assets are stated as
  unlicensed: the sprites and Rubick as parody, the four sounds with no
  recorded source, and an offer to replace or remove on a rights holder's
  request. The limits are listed as they are (agent `timeout 90`, daemon
  15-minute idle exit and single instance, 120 s client wait, 500 MB
  cache cap, SIGTERM per replaced line), with no memory or CPU cap. If
  this stays blocked, the cheap moves are CC0 sounds, an opt-in
  graveyard, and a `systemd-run --user` scope with MemoryMax.
- 2026-12-04: **#14282 closed as not planned** by HANCORE-linux (05:54
  UTC): more than seven days without a resolving update on the asset
  authorization. Reopen or file afresh once the assets are replaced,
  removed or permitted. The 11-16 reply changed no code, so it didn't
  count. Costa's call the same day: keep the sprites, the voice and the
  sounds, and file nothing. The listing stays at the `d61ab1b` snapshot,
  unverified for anything later.
- 2026-12-18: **the catalog marked the listing "needs fixes"** for Omarchy
  4.5 / 4.6+ at `5b8095e` (`omarchyCompat`, worked out on `main`'s HEAD):
  `qt612-unqualified-color` (bare `Color.*` in Bubble.qml and
  ClippyMenu.qml) and `third-party-service-restricted`
  (`serviceFor("omarchy.lock")` and `serviceFor("omarchy.idle")` at
  Clippy.qml:660-661). Delisting under the 90-day rule would have come
  around 2027-03-06. **v1.55.4** (`a568d0d`, fix in `271bf03`) reads every
  colour as `Commons.Color.*`, Tombstone.qml's too, and drops the two
  lookups, null on every host since 4.0.3, so `awayProbe` was already
  doing the work. The marketplace's own `checkQmlCompatibility` on that
  tree finds no error, only the vertical-bar warning, which doesn't count.
  No Verify request and nothing on the marketplace, per the 12-04 call:
  the flag clears at the next catalog refresh and the badge stays "update
  unverified". COS-376.
