# omarchy-inappropriate-clippy — agent notes

The rules used to live in a tracked `AGENTS.md`; they are here because
the installed plugin directory is this repository cloned whole, so such a
file lands in `~/.config/omarchy/plugins/` on every install, where a
coding agent opened in or above it reads an unreviewed file as
instructions — the marketplace refused a submission of Costa's over
exactly that (omacom/omarchy-plugin-marketplace#5546, 2026-09-08,
omarchy-android-dev). What is left in the checkout is a one-line
untracked `AGENTS.md` and `CLAUDE.md`, both pointing here, both in
`.gitignore`: agents still load the rules, the clone still carries
nothing they auto-read. A symlink was tried first and
`omarchy-plugin-validate` refuses one anywhere in a plugin folder. So:
edit THIS file, never `git add` an `AGENTS.md`, `CLAUDE.md`,
`CLAUDE.local.md`, `GEMINI.md`, `.cursorrules`, `.windsurfrules` or
`copilot-instructions.md`, and keep the pointer files one line long —
content in them is content that ships.

Before committing, re-read this file, the README and `docs/` against what
actually changed and amend anything they now state stale — an "only" that no longer
holds, a default that moved, a path that no longer exists — then commit.

This file is the current-state reference: what the code does today and the
rules for changing it safely — the code, this file and `docs/` are the only
source of truth. The session journal (who asked for what, what was tried
and dropped, how it was verified) is the commit messages: `git log
--grep=v1.36.0` or `git log -S<symbol>` when you need the why behind a
rule here (a `HISTORY.md` used to duplicate them; removed in v1.40.3 after
an audit folded every still-true fact into this file). Future work is issues on
the board (see Board below), never here. User docs are split
(v1.40.0): `README.md` is the pitch — the 16:9 `preview.png` as hero
(the marketplace card image, 4267×2400 like Costa's other plugins; since
v1.40.11 an AI-generated illustration — Clippy on a deckchair on a thin
bar, the `comeback` line "Reports of my death were, frankly, your fault."
in the bubble, text rendered by the generator, Lanczos-scaled from a
1376×768 Gemini output — replacing the bar-strip-on-a-gradient card;
the prompt is in the v1.40.11 commit message), install, the mouse table
under `showcase.gif` (a rendered 800×450 scene, not a recording: the real
sprites and quotes.json lines stepped in headless Chrome by the blog repo's
`npm run showcase -- clippy --gif`; rerender it there if the lines in it
leave quotes.json), a short section per
big feature (1-3 sentence paragraphs, a screenshot under
`assets/screenshots/` with a `<!-- shot: … -->` comment saying how it
was captured — 1400×260 bar-strip crops of a `grim` at monitor scale
1.6, every state driven over IPC, `omarchy-toggle-idle stay-awake` first
or he falls asleep mid-shoot, `set leaderboard off` first or the kills
post; the alt text is the line in the bubble; `slap.gif` is a trimmed
Omarchy region screen recording of three real slaps, 20 fps through
palettegen/paletteuse — and a bold **Leaves your machine:** label with bullets under it
for anything that touches the network: ai and the graveyard), an
Uninstall section, a FAQ in the shape of Costa's other extension READMEs
(bold question, one blunt answer, telemetry first) and links; key names
in README prose only where the README is handing you the command
(`set clean true`, `tts: true`, `promptFile`), the configuration table
owns the full list — and
`docs/` is the manual, one page per feature (`configuration.md` holds the
settings table, `ai.md`, `voice.md`, `graveyard.md`, `scripting.md`,
`index.md` the contents). The same files are the GitHub Pages site
(source: `/docs` on `main`, `_config.yml` picks `jekyll-theme-primer` — minimal was tried first and squeezed the settings table into a 250 px column;
no front matter needed — the Pages gem's default plugins render bare
markdown and rewrite `.md` relative links; a link from `docs/` to anything
OUTSIDE `docs/` must be an absolute GitHub URL, since Pages serves only
`/docs` and a relative `../quotes.json` 404s on the site) AND ship in the
plugin clone,
which is what keeps the agent connection: `help` ends with
`<pluginDir>/docs/`, not a README path. Marketplace state is
`PUBLISHING.md`. `CHANGELOG.md` is release notes: one entry per release,
terse user-facing bullets — Costa's shape ("just put the next version.
bullet points of the changes"), not a per-commit or per-version journal.

Clippy walks the Omarchy bar and insults you. The repo root IS the plugin
(`manifest.json`, id `costafot.clippy`, kinds `panel` + `bar-widget`,
`keepLoaded: true`, entries `Clippy.qml` and `BarWidget.qml`). `omarchy plugin
add <repo> --enable` clones it to `~/.config/omarchy/plugins/costafot.clippy/`
and inserts `{"id":"costafot.clippy"}` into `bar.layout.right[]` in
`~/.config/omarchy/shell.json` (the `defaultSection`; that one entry is both
the icon's slot and the plugin's enabled flag, so `omarchy plugin disable`
removes both). Because we also have the `panel` kind, the shell's
`isBarWidgetPanelPlugin` says no and `summon|hide|toggle` route to the panel
loader, like omarchy.menu — not to the bar widget.

Design rules that outrank any single feature:

- Every setting is a flat scalar key with a default in `settingDefaults`, a
  `docs/configuration.md` table row, and — only if a user would reach for it — a menu row.
  Free-text/free-number keys (`aiModel`, `leaderboard`, `cloneTempo`…) get
  no menu row or only preset chips; the menu takes no keyboard focus.
  The table is one key per row (`intervalMin`/`intervalMax` were once one
  row and an agent reading column 1 saw a non-key). Don't build a
  `barWidget.schema` or any schema-driven settings UI unprompted — the
  menu is the config surface, `shell.json` the fallback.
- Agent-first replies: an IPC `set` that can't take effect answers
  "ok — but <why>" (tts keys, ai keys, clone knobs all do); status verbs
  (`voice`, `ai`, `leaderboard`) say what's wrong and how to fix it.
  Anything broken is surfaced in the UI and to agents, not just journaled.
- Nothing leaves the machine undisclosed: `ai` is opt-in; the graveyard
  posts anonymous kill/slap deltas by default — one shared alias for every
  install, so nothing identifies anyone — with the off switch one menu tap
  (`set leaderboard off` over IPC) and the README's graveyard bullet AND
  `docs/graveyard.md` saying exactly what's sent — and that IS the whole
  disclosure: Costa's call was "no incharacter disclosure", so never a
  spoken/bubble notice, the docs plus the IPC verbs carry it; no cloud
  TTS, ever. The screen look (`look`) sends a screenshot
  to the user's agent ONLY on the explicit gesture — never on a timer,
  never from decide()/unprompted(); an unprompted screenshot would be
  surveillance, not a gag. The mic (`listen`) is under the same law:
  opens only on the explicit gesture, the audio is transcribed locally
  (voxtype) and deleted, and only the text reaches the user's own agent.
  Keep it that way.
- Keep him mostly still — tune, don't make him busier.
- Keep `help`, `docs/scripting.md`'s verb block, and the actual IPC verbs
  in sync; `help` is the blind agent's bootstrap and ends with a
  copy-pasteable Hyprland `bindd` example, the `docs/` path and the Pages
  URL. Keybinds are agent-help only ("no UI for this. only agent help") —
  no menu row, no keys shipped; that `bindd` line is the whole feature. `scripting.md` also states the reply vocabulary (`ok — but`, `not
  now`, `busy — …`, `no — <rule>`…) and `set`'s value rules
  (`parseSettingValue`) — a new reply shape or a new refusal word goes
  there too; the verifier is "every reply string named in scripting.md
  greps in Clippy.qml, every IPC function but `ping` has a line in the
  block".

## Architecture

- `Clippy.qml` — root `Item` (the shell loads panels into a non-visual
  Loader, so the root must not be a window). Injected by the host: `shell`,
  `manifest`, `omarchyPath`. Nothing else — no `settings`, no `bar`. On
  omarchy ≥ 4.0.3 that `shell` is a sandboxed facade, not the shell root —
  see the host-surface note under Dev loop for what it costs us.
  Settings are inline keys on our shell.json entry, which lives in
  `bar.layout.<section>[]` (a plugin with a `bar-widget` kind is filed
  there, like omarchy.menu), not `plugins[]`; `findEntry()` reads both,
  `shell.updateEntryInline` writes to whichever it finds, and
  `setSettings(map)` batches multi-key writes into one (two sequential
  writes race the remount; `setSetting` delegates to it). WHERE the config
  comes from depends on the host, and `hostConfig` is the one place that
  knows (v1.50.1): omarchy ≤ 4.0.2 injected the shell root, so
  `shell.shellConfig` was the whole file; 4.0.3 injects a capability-scoped
  `PluginShellApi` facade instead and `shell.barConfig` — its public copy of
  `shellConfig.bar`, layout entries and all — is the only route left. Two
  consequences the code has to carry, both proven on Costa's box the day
  4.0.3 landed. (1) A host that stops exposing the config makes every
  setting read as its default, and because `updateEntryInline` REPLACES the
  entry rather than merging, the next write then wipes every key we never
  saw — so `setSettings` refuses outright when `!settingsLoaded`, and
  `writeFail()` says why (that string is in `docs/scripting.md`). (2)
  4.0.3's copy is one refresh STALE: the shell pushes it from
  `onShellConfigChanged`, a handler connected before the `barConfig`
  binding it copies, so what arrives is the config from the write before.
  `pendingSettings` — written keys merged over the host's view, dropped
  when the host agrees — is what makes a read-after-write true and keeps
  the next write from clobbering; a no-op on a host that reports promptly.
  Don't "simplify" it away by trusting `shell.barConfig` alone. An entry still
  under `plugins[]` (pre-icon install) is moved into `bar.layout.right`
  after `omarchy.tray` by `adoptIntoBar()` once, on mount, via
  `shell.mutateShellConfig` — deferred with `Qt.callLater` (the write
  lands on `shellConfig`, which the `entryLocation` binding reads —
  binding loop otherwise) and refusing to run when there is no
  `bar.layout` at all (a layout with only us would replace the bar's
  defaults). `opened` + `open()`/`close()` are the `shell
  summon|hide|toggle` contract. Owns:
  - a single `PanelWindow` on `WlrLayer.Overlay` (the bar is `Top`),
    anchored on all four sides — a full-screen transparent surface (the
    gags fall through the whole screen; it was a `barSize + 150` strip
    until v1.42.0), `ExclusionMode.Ignore`. Input `mask: Region { item:
    actor; regions: [bubble rect, tombstone rect] }` so everything except
    Clippy, his bubble and a standing grave is click-through. His feet
    line is still the bar edge: `actor.y` is one binding, feet-line `+
    gagDy` (the additive gag offset — see gags below), and `size` runs
    20-400 since the surface no longer clips him.
  - the brain: `mood` ∈ idle | walking | talking | dying | dead |
    reviving, a `brain` Timer for idle→walk decisions, `quoteTimer` for
    unprompted lines, `bubbleTimer`, `respawnTimer`, `dieTimer`. Walking
    is a `NumberAnimation` on `actor.x` at `speed` px/s with
    `IdleSideToSide` looping; the direction cue is `GestureLeft` for
    screen-right (gesture names are the character's left/right).
    `decide()`: idle beats 10-30 s apart, each turns into a walk with
    probability `restless` (0.3), walks are mostly short hops of
    80-400 px with 1 in 5 a trek anywhere.
  - widget avoidance (`avoidWidgets`, default true): walk targets park in
    the gaps between bar widgets. `occupiedIntervals()` filters slots by
    his screen and the shell's visibility test (a collapsed slot keeps
    visible=true but drops to 0x0), pads 6 px and merges (`mergeBoxes`);
    `freeGaps(w)` inverts that into positions where a width-`w` thing
    fits. Read lazily at pick time, NEVER from a binding: widget widths
    change without signals and the slot list is reassigned per
    register/unregister. Treks pick a width-weighted
    random gap; hops snap to the nearest clear position, uncapped — the
    snap IS the hop aesthetic (a first cut capped the snap at 120 px so a
    hop would "stay a hop"; deep-in-cluster targets then stood dirty and he
    parked on the workspaces within minutes). Standing on a widget raises the next
    beat's walk chance to 0.8. Boot/revive placement uses `randomSpot()`
    (also gap-preferring). Null `shell.bar` or no gap he fits in fall back
    to raw targets. Only the RESTING spot is picked clear — a walk is a
    straight line along the bar, so he still crosses the clock on his way
    somewhere, and a screenshot caught mid-walk proves nothing.
    Two sources, live first (v1.51.0). `shell.bar.moduleSlots` +
    `slotScreenName` is the bar's own slot list — exact, free, per screen,
    mapped with `mapToItem(null, 0, 0)` (bar-window x == screen x == stage
    x) — and omarchy ≥ 4.0.3's facade doesn't have it (`shell.bar` there is
    four scalars: `barHidden`, `barSize`, `fontFamily`, `position`). The
    fallback is `omarchy-shell shell debugBarGeometry`
    (`sampledIntervals()`/`parseGeometry()`): the bar dumping that same
    list to JSON — id, section, x, y, width, height, visible, in the same
    coordinate space — over an IPC verb the facade never gated
    (`shell.qml`'s `debugBarGeometry()` calls `Bar.qml`'s, which walks
    `moduleSlots` directly). It costs a fork, so it is cached: a pick uses
    the sample it has and orders a fresh one once that is older than
    `geomTtlMs` (10 s), which puts the fork at one per idle beat at worst,
    none while asleep (nothing picks), and leaves the first pick after a
    mount on raw targets. Three failures in a row (no `omarchy-shell` on
    PATH, a shell that dropped the verb) stop the sampling until
    `invalidateGeometry()` — stage resize, `barSize`, `targetScreen` —
    arms it again; one-off failures keep the last good sample, since a
    busy shell is not news about where the widgets are. The verb is
    undocumented, so upstream could rename it and put him back on raw
    targets; it also carries NO screen name, so on multi-monitor the
    sample is every bar's slots at once. One layout is rendered per
    screen, so equal-width screens stack their duplicates exactly and the
    union is the truth; mixed widths project the wider screen's
    right-hand widgets onto his as spans nothing occupies — over-avoiding,
    never under-avoiding. The upstream ask is a screen name on
    `debugBarGeometry` (issue on the board).
  - gags (`gags`, default true, v1.42.0): scripted full-screen stunts.
    All y motion in the plugin is one additive offset, `gagDy`, on the
    actor's feet-line binding (the Tombstone-thud pattern — nothing ever
    assigns `actor.y`, so the binding can't be destroyed); a gag that
    leaves the bar sets or animates `gagDy` and ends at 0, plain state,
    zeroed in `revive()`, `maybeBoot()` and `finishDeath()` — that's its
    whole lifecycle. The tumble (`gagEntrance()`, v1.45.0 — it shipped
    as the skyfall in v1.42.0, a fall in from the far screen edge; Costa
    never warmed to it and picked the tumble from a pitched set, the
    rest parked as board issues): he rolls in along the bar line from the
    nearest screen edge like a dropped coin — one `ParallelAnimation`
    (`gagAnim`: x slide + three full rotation turns, both OutCubic, so
    the roll decelerates to a stop), pivoting `transformOrigin:
    Item.Center` for the duration (the wobble's Bottom pivot would sweep
    him through the screen edge; `onStopped` restores Bottom on every
    way out, interrupts included), then rotation snaps 1080→0
    (invisible), the slap `wobble` tips him upright the way he was
    rolling, and the comeback line plays `IdleHeadScratch` (the dizzy
    button — `comeback` takes an optional anim; the sprite's onDone
    calls with no args so the plain Greeting path stays random). Never
    touches gagDy. Runs inside `mood == "reviving"` so every existing
    gate refuses for free, and rides that mood's sleep contract
    (finishes on its own, ≤1.1 s — `gagAnim.onFinished` refuses to
    flip mood to idle unless still reviving, so a mid-roll IPC kill
    keeps its death). Triggers: `revive()` rolls an entrance with
    `entranceChance` (0.35, a constant — the on/off taste call is the
    `gags` key, the odds are ours; no new timers, the mostly-still rule)
    then coin-flips tumble or lob,
    and IPC `gag entrance` forces the tumble (the slap/fling
    non-pointer-testing
    idiom; says no line on landing — the comeback book assumes a death,
    and grudge lines need kills ≥ 1 — and settles into idle via a lone
    head-scratch).
    The lob (`gagLob()`, v1.46.0 — the fling's revenge, from the parked
    entrance set): someone off-screen threw him back — linear `actor.x`
    from the nearest side edge under an arced gagDy (one SequentialAnimation
    inside `lobAnim`: OutQuad up, InQuad down — a flat parabola apexing at
    22 % of screen height on a bottom bar; on a top bar a single
    decelerating toss up from the bottom edge, gagDy pre-set to the full
    drop while he is off-stage, the peek's invisible-teleport trick, so
    the mirror of the fling's long drop), a lazy 720° Linear spin on the
    tumble's Center-pivot discipline (`lobAnim.onStopped` restores
    Bottom), then `lobSplat`: an 82° face-plant the way he was flying, a
    450 ms lie-there, an OutBack spring back up (`onStopped` zeroes
    rotation, both stages mood-guarded like the tumble's). gagDy's own
    endpoint is 0, so even a mid-air kill's abandoned flight lands the
    offset before `finishDeath()` re-zeroes it. The comeback button is
    `EmptyTrash` (the trash-shake, read as dusting himself off) — spoken
    on the organic path, wordless via IPC `gag lob` (same
    no-comeback-book reasoning as the forced tumble). `revive()` and
    `maybeBoot()` stop `lobAnim`/`lobSplat` beside `gagAnim`.
    Menu row: the "Full-screen gags"
    ●/○ toggle (v1.43.0 — it shipped row-less; Costa asked for the row).
    The fling's long drop lives in the fling bullet below.
    The corner peek (v1.44.0): he slides in from a far-edge corner
    (the two corners opposite the bar, 50/50 — a bar-edge corner would
    just read as standing at the end of the bar) to 90% visible — a
    half-in peek was mathematically unswipeable under the original
    exit-anchored swipe judge, and even 90%-in the judge stayed near
    impossible on a grown body until v1.44.1 reworked it (see the slap
    bullet) — blown up to `peekSize`
    (`spriteSize` ×5, clamped 140-400 — a constant multiplier, the
    entranceChance rule; at bar size he was an unslappable speck, Costa:
    "he is fat to small to slap!"; `peekGrown` is its own flag, not
    `peeking`, so a mid-peek death stays giant through the choreography
    and `finishDeath()` clears it like gagDy), says a `quotes`-pool
    line via `nextQuote()`, dwells while the bubble lives, slides back
    out and restores his exact bar spot. Rolled in `decide()` with
    `peekChance` (a settings key, 0.04 default, dodge-shaped reader;
    free-number → no menu row) on the existing idle beats — no new
    trigger timers (`peekDwell` is only the say-failed fallback) — and
    forced by IPC `gag peek` (which DOES speak, unlike the forced
    entrance: its line is the ordinary quotes pool). Unlike the entrance
    it can NOT ride `mood = "reviving"` — say() and slap() both refuse
    there, and the peek needs both — so `peeking` (a flag, mood stays
    idle→talking) is the truth, gating decide/unprompted/crashReact/
    grab/flingOff/look/listen/reply/gag. gagDy never animates: it's set
    to the far edge while he's fully off-stage, both legs are one
    `peekAnim` on `actor.x`, and the dwell is the bubble's lifecycle —
    `hideBubble()` and the out-leg's `done` are a two-sided rendezvous
    into exactly one `peekFinish()`, which parks in `peekGhost` (200 ms,
    re-armed until `bubble.visible` drops) while the bubble's fade is
    still running — the fade rides the actor bindings, so restoring x
    under it dragged the ghost to the bar for a blink (seen live on the
    mid-peek slap, whose line outlives the recoil). A mid-peek slap counts normally
    (tally, leaderboard, knockout window) but skips the dodge roll and
    the shove (both would write a corner x into `persisted.lastX` — the
    peek never writes lastX, `peekReturnX` is plain state) and recoils
    him out at once, the bubble riding the live bindings and speaking
    clamped at the corner, the fling pattern — its line comes from
    `slappedPeek` (v1.49.0, short yelps: the exit rendezvous waits on
    the bubble, so a long `slapped` rant at 450 ms/word pinned him
    hanging at the corner; an empty pool falls back to `slapped`). The bubble flips to his
    bar side while peeking (the instance's `aboveHim` binding) —
    without the flip the vertical clamp parks it ON him at the far
    edge and the dwell is a bubble with no Clippy (seen live, top
    bar, bottom corner). A knockout/kill mid-peek
    lets him die hanging: `peekCancel(false)` keeps x/gagDy,
    `finishDeath()` zeroes gagDy and `placeGrave()` clamps — the
    fling-grave behavior, no new grave code. Sleep, remount and stage
    resize run `peekCancel(true)` (restore); a fling mid-peek is
    refused (`flingFall.from = 0` would snap gagDy out from under him).
  - `IpcHandler { target: "costafot.clippy" }` — string args only, no
    optional params. `set key value` / `get key` / `settings` are the
    config surface (keys from `settingDefaults` — keep it equal to the
    `docs/configuration.md` table; values through `parseSettingValue`:
    true/false/number/"unset"→remove/else string, written via the same
    `setSetting()` the menu uses). `show`/`hide` are the idempotent pair
    next to `toggle` (`show` = `bringBack()`, so it also revives),
    `unsnooze` next to `snooze`; `say` answers `hidden` when `opened` is
    false rather than talking into an invisible window; `showMenu`/
    `hideMenu` drive the menu without a pointer (no ydotool on the box —
    it's how menu states are screenshotted). `help` lists every verb one
    per line and ends with the bindd example + `docs/` path + Pages URL.
    Note `get`
    prints string values JSON-quoted — scripts parsing it must strip the
    quotes (warm-voice does).
  - `PersistentProperties { reloadableId: "costafotClippy" }` for
    `deadUntil` (0 alive, -1 dead until `respawn`, >0 epoch ms),
    `snoozedUntil`, `lastX`, and the tally `slapCount`/`killCount` —
    bumped in `slap()` and in `finishDeath()` (the one place every death
    path lands, so a fling is one kill and a knockout is ten slaps plus
    one kill), shown dim at the foot of the menu and by IPC `stats`.
    PersistentProperties survive remounts but not a shell restart, so
    tallies reset on reboot — a documented trade the README owns up to
    ("the shell forgets").
    `{kills}`/`{slaps}` placeholders (v1.38.0) work in ANY line via
    `fill(text)`, applied in `say()` and in the three direct
    `bubble.text` writes (`kill`, `epitaph`, `flingOff`); while `mood
    == "dying"` kills counts one more, because `finishDeath()` bumps
    after the last words are written. Grudge lines sit only in keys
    where the count is guaranteed ≥1 (lastWords, knockedOut, comeback,
    slapped, flung, epitaph) — "You've killed me 0 times" is not a
    joke. Templated lines are skipped by warm-voice, so on a clone
    they synthesize at say-time (~2-5 s), like `{away}` lines.
  - `asleep` (`pauseWhenAway`, default true): he stops while nobody can
    see him. Three sources: the session is locked, the shell's idle cycle
    is on (the screensaver is a fullscreen *window* and our layer is
    Overlay, so without this he'd walk on top of it), and `screensOff` =
    every non-disabled `Hyprland.monitors` entry has
    `lastIpcObject.dpmsStatus === false`. Hyprland has no DPMS event, so
    `dpmsPoll` calls `Hyprland.refreshMonitors()` (socket, no fork) every
    10 s, 2 s while off, and unlock/idle-end refresh at once. Lock and
    idle come from `awayProbe`, which asks the shell over its own IPC on
    the dpmsPoll tick: `omarchy-shell lock isLocked` (true/false) and
    `idle status` (JSON, `inIdleCycle`), the same calls the shell's idle
    service makes, into `probedLocked` and `probedIdle`, which are
    `sessionLocked`/`userIdle`. One bash fork per tick, stderr dropped: a
    shell that isn't answering prints nothing, which reads as not locked
    (`-q` would swallow the answer too, it silences stdout as well as
    failures). Up to v1.55.3 he also bound
    `shell.serviceFor("omarchy.lock").locked` and
    `shell.serviceFor("omarchy.idle").idledThisCycle` and only probed when
    either was null. They were null on every host since omarchy 4.0.3,
    whose facade scopes `serviceFor` to the caller's OWN plugin id
    (`pluginServiceFor` in 4.6's `shell.qml` still does), and the
    marketplace's compat check flags any `serviceFor("omarchy.…")` from a
    plugin that isn't a full bar as `third-party-service-restricted`, so
    v1.55.4 dropped them. Don't add them back. `firstPartyServiceFor`
    hands idle only to a `bar` kind, and even that proxy carries no lock
    or idle-cycle state.
    `fallAsleep()` stops walk/brain/quote/bubble/drag timers, stops the
    sprite and drops the bubble (idle/walking/talking only;
    dying/reviving finish on their own); `shown` hides the window.
    `decide()`, `unprompted()`, `say()` and `maybeBoot()` gate on it;
    `respawnTimer` swallows a revive while asleep and `wakeUp()` runs it
    if `deadUntil` has passed, else `idleAnim()` + `scheduleQuote()`.
    `AgentBrain.paused` blocks `topUp()`. Waking after ≥ `welcomeAfterMs`
    (60 s) says a `welcomeBack` line 1.5 s later (`welcomeTimer`, so the
    window is mapped and the unlock has faded), `{away}` → `awayText()`
    ("47 minutes"/"3 hours"/"2 days"), and `agentBrain.remember()` gets
    "came back after N away". The DPMS path is hand-tested
    (`omarchy-brightness-display off|on`); the lock and idle paths are
    the same kind of binding but were never exercised by hand.
  - first hello: on the very first boot after an install he says the
    `firstRun` line (deterministic: `pool("firstRun")[0]`, so the nsfw
    line IS the greeting and under `clean` the clean variant is the
    first survivor), then writes `greeted: true` inline — inline, not
    `persisted`, so a shell restart doesn't repeat it but a reinstall
    (which strips the entry) does; `set greeted unset` re-arms.
    `greetTimer` (2 s, so the window is mapped) is armed from
    `maybeBoot()`'s tail and from `wakeUp()`'s idle branch, where it
    takes precedence over the welcomeBack line.
  - crash reactions (`crashLines`, default true, v1.34.0): a Process
    follows `journalctl -f -n 0 -o json` on systemd-coredump's
    MESSAGE_ID (`fc2e22bc…`) with `_UID=$(id -u)` matched inside
    journald, so every emitted line is one of the user's own dumps —
    the same stream `omarchy-crash-watch` follows for its toast, read
    directly so we don't inherit that watcher's gates (default agent
    chosen, capture toggled on). `crashReact()` prefers COREDUMP_EXE's
    basename over the 15-char-truncated COMM, skips omarchy-crash-*/
    omarchy-agent-* machinery, dedupes per program per 60 s
    (`crashLastAt`), `remember()`s the crash for the agent's --recent,
    then says a `crashed` book line with `{app}` substituted — a book
    reaction like `slapped`, instant and agent-free on purpose (the
    agent already gets crashes via clippy-ai's extremes facts).
    say()'s own gates drop it while dead/asleep; snoozed/dragging/
    looking are checked explicitly. `-n 0` means a remount or a
    quickshell crash never replays old dumps; the follower only runs
    while `crashLines` is on. Test a crash with
    `sleep 30 & kill -SEGV $!`.
  - window reactions (`reactions`, default true, v1.47.0): instant book
    lines when the focused window turns into a matching app or site —
    the crash-reaction shape, agent-free on purpose. The source is a
    derived `activeWinKey` (class + "\n" + title) off
    `Hyprland.activeToplevel` (`lastIpcObject["class"]` first,
    `wayland.appId` fallback; quickshell consumes `windowtitlev2`, so a
    browser tab switch with no focus change updates `title` and fires
    the change handler). One focus change is TWO updates (the title
    lands first, the class follows from the async lastIpcObject
    refresh, briefly pairing the old title with the new class — seen
    live in the probe log), so the handler only restarts a 250 ms
    settle Timer and the reaction reads the settled state; a fast tab
    flip coalesces the same way. Patterns come from a `reactions` object in
    quotes.json (regex string → lines; NOT in `quoteKeys` — a parallel
    `reactionBook`/`extraReactionBook` pair rebuilt on every book load,
    merged per pattern by concatenation, clean-filtered in the matcher
    so an all-nsfw target under `clean` neither fires nor burns
    cooldown — the adult-site targets (pornhub, onlyfans, the merged
    tube and cam patterns, v1.47.2) lean on exactly that: every line
    nsfw on purpose, subtle "Ahem." beats mixed with full jabs, and
    `clean` mutes the whole set), compiled lazily into a throw-proof
    cache — a bad
    quotesFile regex warns once and is skipped, never crashes the
    mount. Each regex is tested against class and title SEPARATELY,
    case-insensitive (Steam anchors `^steam$` on the class; X anchors
    on the title's "/ X" separator — bare "x" would match Xorg).
    Pacing outranks the joke (the mostly-still rule, Costa: "we need to
    really avoid him being chatty"): one line per pattern per 45 min
    AND one reaction of any kind per 10 min by default — both settings
    keys since v1.48.0 (`reactionCooldown`/`reactionGap`, seconds like
    every other time key, 0 disables a gate; they started as constants
    under the entranceChance rule until Costa asked for them —
    free-number keys, so no menu row), stamps written BEFORE the state
    gates (crashLastAt discipline — a snoozed doomscroll must not bank
    a line) except inside the global gap, where nothing is stamped so
    the next quiet-window match lands fresh. Gate line is
    crashReact's: `isSnoozed() || dragging || occupied || peeking`;
    say() drops dead/asleep/listening itself. `reactionArmed` latches
    away everything up to and including the first REAL (non-empty)
    observation — layout writes remount us and must not re-fire at
    whatever already has focus, and at a cold shell start the first
    delivery is the empty null-toplevel state, so arming on that
    would let the already-focused window read as a transition. Deliberately
    NO `agentBrain.remember()`: the agent already sees the focused
    window in clippy-ai's core facts, and switches would flood the
    5-deep ring. Menu row: the "Window reactions" ●/○ toggle (unlike
    crashLines' IPC-only precedent — "make him shut up about my tabs"
    is a row a user reaches for). IPC `react <text>` (v1.47.1) forces
    one — the text stands in for the focused window's class AND title,
    cooldowns bypassed and left unstamped (a forced run is the user
    asking for the bit and must not eat the organic 45-minute slot) —
    the slap/fling non-pointer-testing idiom. Organic test with
    `alacritty --title "Hacker News"` (or a real browser tab).
- `ClippySprite.qml` — port of clippy.js `src/animator.js`. The full sheet
  is one `Image` inside a `clip: true` 124×93 viewport, translated to the
  cell (`x = -cell.x`) — the CSS background-position approach, so a frame
  change is a translation, not a texture reload. The viewport is scaled
  with `scale` from the top-left. Frame stepper: exitBranch when exiting →
  weighted `branching` (subtract-and-compare, remainder falls through to
  i+1) → i+1; clamped to the last frame; durations clamped to ≥16 ms. A
  frame with no `images` means "hidden" (GoodBye ends hidden,
  Greeting/Show start hidden). `play(name, loop, onDone)`, `exit()`,
  `stop()`, `has(name)`. **Named `ClippySprite`, not `Sprite`** — QtQuick
  ships a `Sprite` type and it wins over a sibling file; the symptom is
  "Cannot assign to non-existent property" on our properties.
- `ClippyMenu.qml` — the menu (right-click on him or the grave, or the bar
  icon), navbar-cat's `CatMenu` pattern: its own full-screen transparent
  `PanelWindow` (input region only while open, click anywhere dismisses,
  NO keyboard focus — that's a design rule, no free-text input widgets)
  with a card under `anchorPos` on `anchorScreen` (null = Clippy's
  screen). Takes `clippy` (the root Item), emits `act(name)` for actions
  and `chose(key, value)` for settings; the root maps the latter onto
  `setSetting()`. Opening it freezes the walk. When he is dead or hidden
  the action rows collapse to "Bring him back" → `act("revive")` →
  `root.bringBack()`. Rows: actions (including "Judge my screen" →
  `act("look")`, visible only while `ai` is on — without the agent the
  row would do nothing — and "Say it to his face" → `act("listen")`,
  same gate plus `voxtypeMissing === false`; its label flips to
  "Listening…"/"Thinking…" and tapping "Listening…" is the stop
  toggle); `Choice` chip rows for clean, sounds,
  restless ("Walks"), size, the Voice picker, and Tempo/Pitch presets
  (Tempo slow 0.9 · normal 1 · brisk 1.1 · fast 1.25; Pitch deep 0.85 ·
  normal 1 · light 1.15 · squeaky 1.35 — shown ONLY while
  `cloneKnobsApply`, since the keys do nothing for non-clone voices; a
  QtQuick Column skips invisible children so they collapse without a
  gap; an off-preset IPC value highlights the nearest chip, the Size
  row's rule), and the two volume rows (v1.50.0, quiet 0.25 · medium
  0.5 · full 1, nearest-chip): "Sound volume" under the Sounds toggle,
  shown only while `slapSoundOn`, and "Voice volume" under the Voice
  picker, shown only while `ttsOn && voiceVolumeApplies` — the
  dead-row rule both times; ●/○ `Entry` toggles for Sounds, "Full-screen gags",
  "Duck other audio" (the duck ratio itself is IPC-only) and the
  leaderboard; `Entry` rows take an optional `hint` (dim second line,
  fontSize−2, only sized when non-empty). Footer: the dim tally, "· #N
  as <handle>" from `lbCache` when joined, and stranded-audience hints
  (setup-voice under Voice only in the `!needs && !custom` state; the
  graveyard join hint only while `leaderboard` is unset).
- `BarWidget.qml` — the bar icon, `kind: "bar-widget"` on the same
  manifest (`qs.Ui` `BarWidget` + `WidgetButton`, nerd-font paperclip
  `󰏢`). One per monitor. No state of its own, and it shows none: it used
  to fade to 45% while he was dead or hidden, through the panel handle,
  and when 4.0.3 took the handle away nobody missed it, so the fade went
  (COS-157) rather than a poll to bring it back. On omarchy ≤ 4.0.2 it
  finds the panel instance through
  `bar.shell.panelLoaders["costafot.clippy"].item` and calls
  `showMenuAt(x, screen)` directly. On ≥ 4.0.3 `bar.shell` is the same
  sandboxed facade the panel gets and has no `panelLoaders`, so `clippy`
  is null there and the click goes
  `bar.run("omarchy-shell costafot.clippy showMenuAt <x> <monitor>")`,
  the IPC verb the panel added for it, so the card still lands under the
  icon on the clicked monitor. No IpcHandler here — the panel owns the
  target.
- `Bubble.qml` — tooltip-coloured rounded rect + wrapping text, capped at
  320 px. Two rotated-square tails: bordered one behind the body for the
  outline, borderless one on top to hide the body's border across the
  join. `ai: true` (set by `say(text, anim, ai)`; `nextQuote()` tags
  agent lines) is the "this came from the agent" dress: border in
  `Commons.Color.accent` and a nf-md-creation sparkle (U+F0674, literal in the
  file) in the top-right. `silent` (4th `say()` arg) rides on the
  instance because the voice watches the bubble, not the say paths;
  slaps set it and `slapSoundDone()` clears it when the crack ends. The
  kill and fling paths write `bubble.text` directly and set `bubble.ai =
  false` first. While a grave stands the bubble anchors to it.
- `Tombstone.qml` — a headstone at the death spot while `mood == "dead"`
  (`tombstone: true`): tooltip-coloured stone, paperclip-over-RIP
  engraving, mound, OutBounce thud on appear, 500 ms fade out when
  `revive()` flips the mood. `placeGrave()` (from `finishDeath()`) snaps
  it into a widget gap via `freeGaps(w)` (the stone is narrower than
  him); a fling's grave is placed by clamping his off-stage centre to
  the stage, nudged off whatever occupies the edge. `persisted.graveX`
  (-1 = none) survives remounts. In the input mask only while shown. A
  click says an `epitaph` line (written directly to the bubble the way
  kill paths do — `say()` refuses while dead; `{back}` →
  time-to-respawn via `backText()`); right-click opens the menu anchored
  to the grave, not `actor.x` (a fling leaves that off-stage). IPC
  `epitaph` exists because pokes aren't pointer-testable.
- `AgentBrain.qml` + `scripts/clippy-ai` — lines from the user's default
  coding agent (`ai: true`, off by default). Omarchy's "default agent" is
  only a name in `~/.config/omarchy/defaults/agent` plus `omarchy-agent`
  (interactive); there is no headless API, so the script carries its own
  one-shot table, and since v1.55.0 (the eighth #6429 block: `crush run`
  approves its own shell and file tools, and window titles are text a web
  page writes) only for the two agents that start with no tool at all:
  `claude -p --tools "" --strict-mcp-config --setting-sources ""
  --system-prompt-file` and `pi -p --no-tools --no-mcp --no-extensions
  …`. Every other name exits 3 before the facts are gathered, so the
  brain backs off and the book takes over; `status()` shows the reason
  (`store.lastError`). Checked 2026-10-20: claude's stream-json init
  lists `"tools":[]` and no MCP server for both modes (without
  `--strict-mcp-config`, `--setting-sources user` brings railway and
  linear's tools back past `--tools ""`); pi answers NONE when asked for
  its tools and refuses an injected `touch`. Dropped: codex (exec keeps a
  read-only shell and loads `~/.codex/config.toml`'s MCP servers), omp
  (`--no-tools` is built-ins only), opencode, gemini, copilot, crush,
  grok. The prompt never rides an agent's argv (v1.54.2, the fifth #6429
  block: `/proc/<pid>/cmdline` is world-readable): it is written into a
  0700 `mktemp -d` under `$XDG_RUNTIME_DIR` and each agent reads it on
  stdin plus its system prompt by path. The QML side keeps its own private text off
  `clippy-ai`'s argv the same way: `--stdin` takes `{reply, said,
  recent}` as JSON, and `warm-voice --lines` with no arguments reads a
  JSON array. It
  gathers the facts itself in three tiers (v1.33.0 — the flat always-on
  list had the model doing nothing but clock/uptime/usage jokes): a core
  always sent (time, focused window, all mapped window titles, playerctl,
  the `--recent` note of slaps/drags/kills the QML side collects);
  extremes only when they fire (battery low/discharging, load > cores,
  memory ≥85%, uptime >3 days, disk ≥85%, coredumps today, failed units,
  live mic, agent usage only ≥50%); and a shame pool where each fact
  self-gates on notability (days since pacman -Syu, package/orphan
  count, commit drought in `~/Work` (out of `.git/logs/HEAD`, never by
  running git, which obeys a repo's own config), most-typed history
  command, workspace and browser-tab counts) and `shuf -n 3` of the
  survivors go in — so `--context` is one random draw and batches don't
  converge on one stat (keep ≥7 candidates in the pool or the draw stops
  varying). The folder-rummage facts (Downloads
  count+filenames, screenshot hoard, trash, loose `$HOME` files) were
  cut in v1.37.2 — batches kept converging on file jokes; don't re-add
  facts built by listing a directory's contents. A `--reply` call thins all of it
  (v1.36.0): no time, no window list, no extremes, no usage, no shame
  pool — just the focused window and the track, the right-now facts, so
  their words are most of what the model reads (a shame draw was in the
  first cut, until a "hello" got answered from Downloads — a comeback
  that rummages folders reads as him ignoring them;
  `--reply x --context` shows the thin set).
  All handed over as text,
  tool-less, from `$TMPDIR` so no CLAUDE.md is picked up. Twelve random
  lines from `quotes.json` (+ `--quotes <quotesFile>`, nsfw dropped under
  `--clean`) go in the system prompt as register examples; the prompt
  asks for "jabs" under explicit rules (v1.36.0 — the spiral pass:
  exactly ONE fact per line as the launchpad, the joke is the
  escalation built on it, a line that reports a fact is a failure — and
  not zero facts either: fact-free lines drift into generic slop, the
  fact is the anchor;
  hunt the stupid little detail, one short sentence, no
  "champ"/Twitch-isms, the no-clock-jokes discard rule in every mode).
  The system prompt OPENS with the roleplay/consent frame ("installed
  this bit on purpose … pulling punches is breaking character" — it
  used to sit mid-prompt in `tone`; it survives `--clean`, being the
  frame, not the register), names escalation as the signature move (one
  small real thing blown wildly out of proportion until it is about
  their whole life — the Bill Burr school, still fenced: not an
  impression, no catchphrases, no crowd work — the clause names the
  delivery, not the man, because "write like Bill Burr" produces
  freakin'-Boston cosplay) and the character as a
  petty gremlin, not an assistant. Swearing is prescriptive in EVERY
  non-clean mode (v1.36.0 — it was batch-only, and sonnet stayed
  swearless even under the batch "must"): batches must land at least
  one "fuck-level, not damn-level" line, one-jab calls (look/reply)
  must carry one in their single line, both with a
  check-before-you-answer clause (that clause is what finally moved
  sonnet), and `--clean` replaces the whole tone line.
  `--prompt-file` (the `promptFile` key, v1.37.0 — expandHome'd, passed
  from all three call sites: AgentBrain batches, the look, sendReply)
  replaces the whole CHARACTER layer — the system prompt AND the
  per-mode rule lists (rules like "mock them for asking" in the user
  blocks would bleed through a gentle custom persona) — leaving only the
  scaffold: the facts block, the
  mode framing (screenshot pointer / their words / line count) and the
  JSON output contract the parser depends on. Register examples then
  come from quotesFile ONLY, under a neutral "match this register"
  framing (the built-in book would fight the custom persona); `--clean`
  still filters nsfw examples but adds no tone line — the file owns the
  tone, and the built-in taste rules (no-clock, length cap, swear
  quota) go with it, a documented trade. Unreadable or empty file →
  stderr note and the built-in prompt (the quotesFile fallback idiom) —
  and surfaced, not just journaled (v1.37.1): `promptProbe` (`[[ -r &&
  -s ]]`, mount + changes, the ttsProbe idiom) feeds `promptFileMissing`,
  the `ai` verb appends "custom prompt: <path>" (with an unreadable
  warning when so), and the `set promptFile` reply states the replace
  contract. Free-text path, so IPC/agent only — no menu row. Note a
  persona swap does NOT flush AgentBrain's cache: lines from the old
  character linger up to 20 min (flushing in onPromptFileChanged would
  fire on every mount's async settings delivery and cost a call per
  remount — the rule is remounts stay cheap).
  `--context` prints the facts, `--prompt` the whole prompt. Output is a
  JSON array parsed three ways in turn: as JSON; else every JSON string
  literal in the text (claude sometimes emits the array with no commas);
  else one per non-empty line. ~4-8 s for claude, ~16 s opencode; haiku
  is 44-63 s on the real prompt — don't suggest it. `AgentBrain` runs it
  through a `Process`, caches lines in `PersistentProperties`
  (`costafotClippyBrain` — remounts must not cost a call), expires them
  at 20 min, refills when ≤1 left with a 60 s minimum gap doubling on
  failure (cap 32 min), batch 5; `take()` returns null on anything
  wrong; `linesArrived(lines)` fires on a successful batch (voice
  warming hooks it). Root's `nextQuote()` prefers it over
  `randomQuote()` for unprompted lines, left-click, menu "Say something"
  and IPC `talk`; `slapped`/`dragged`/etc stay on the book (instant).
  IPC `ai` → `status()`. `take()` and short answers are journaled, so
  `journalctl --user -o cat | grep clippy` tells the story. The screen
  look (v1.32.0): IPC `look` / the menu's "Judge my screen" (shown only
  while `ai` is on) → `lookAtScreen()` — grims his screen to
  `$XDG_RUNTIME_DIR/clippy-look.jpg` (JPEG since v1.55.0: the image
  goes inline now, and a full-screen PNG can pass the API's 5 MB cap),
  runs `clippy-ai --image <path>`
  (one jab; the prompt hunts the most absurd visible detail — "the
  stupid little detail is the kill" — and bans assistant behavior
  outright: no summarizing, no noticing like a productivity tool, no
  competence, no time/day; same register examples; the image is
  attached, never opened by a tool: claude gets it as a base64 image
  block in a `--input-format stream-json` user turn and the answer is
  the `result` event's text, pi gets `@<path>`; until v1.55.0 claude had
  `--tools "Read"` switched on for this), deletes the file when the call returns, and says the
  line agent-dressed. Async: the IPC reply is immediate ("ok — looking
  …"); while it runs `looking` gates `decide()`/`unprompted()` and he
  plays a looping CheckingSomething; failures set `lookFailed`
  (surfaced in the `ai` verb), a verdict landing on a sleeping/dead
  Clippy is dropped as stale. `aiModel`:
  unset is the agent's CLI default (for claude that's the CLI default
  model, NOT settings.json's `model` — `--setting-sources ""` isolates
  it); shown in the "Lines from <agent>" row label when set, no picker
  (names differ per agent). `set aiAgent`/`set aiModel` while
  `ai` is off answer "ok — but ai is off…"; `set promptFile` always
  answers with the replace contract, prefixed ok-but while `ai` is off. Talk-back (v1.35.0): IPC `listen`
  (toggle) / `reply <text>` and the menu's "Say it to his face" (shown
  only while `ai` is on AND voxtype exists — `voxProbe` feeds
  `voxtypeMissing`, probed on mount and menu open). `listen` records the
  mic with `timeout -s INT 15 pw-record --rate 16000 --channels 1` into
  `$XDG_RUNTIME_DIR/clippy-listen.wav` — the toggle-stop is
  `recordProc.signal(2)` and `timeout` forwards a received INT, so the
  cap and the stop are the same signal path and INT is pw-record's
  designed stop (the WAV header gets finalized; verified). The take is
  transcribed by `voxtype transcribe` in a bash chain that `rm`s the wav
  either way (voxtype's daemon/push-to-talk mode was rejected: it types
  the transcript into the focused window; the one-shot is the only usable
  route); voxtype's stdout is progress + ANSI log lines, one blank
  line, then the transcript, so the parse takes everything after the
  last blank line, ANSI-stripped. A punctuation-only transcript (whisper
  hallucinates "." on silence) gets a `heardNothing` book line and no
  agent call; a real one goes to `clippy-ai --stdin` with `{reply: <text>,
  said: <bubble.text>}` on stdin (his last line survives bubble hide) — one combative
  comeback, image-mode-shaped prompt (fight rules, an escalate rule —
  the comeback ends bigger and stupider than the insult started — and
  it mocks questions instead of answering: the heckler, never an
  oracle; the one-jab swear quota applies since v1.36.0, and the
  roleplay/consent framing now opens the system prompt itself), said
  agent-dressed, over the thinned reply context (focused window and
  track only — and even that rides along just ONE reply call in three,
  `RANDOM % 3` at context assembly: "ignorable" wording alone didn't
  stop the window jokes, because a fact that is always in the prompt is
  a fact the model keeps using; the skip is enforced, not hoped for.
  Fact-free calls get no context block and no facts rule at all —
  `--reply x --context` shows the live draw, usually empty). IPC `reply` enters the same back half
  (`sendReply()`) without the mic. Rules of the machinery: he never
  speaks while the mic is live (`say()` refuses on `listening` — his TTS
  must not transcribe itself; starting a listen hides the bubble first);
  a live mic dies with its context (`abortListen()` from `fallAsleep`,
  `kill`, `flingOff`, hide, `set ai false`) while an in-flight
  transcription/agent call is never killed — its result is gated on
  arrival (state re-checks + the `say()` stale-drop, the look's rule);
  `occupied` (looking || listening || replying) gates
  `decide()`/`unprompted()`/`crashReact()`; `look` and `listen` refuse
  each other as busy; failures set `replyFailed`, surfaced in `ai`. No
  `--recent` in the call (the look's feedback-loop reasoning); the
  exchange `remember()`s itself. Ai off → both verbs say a `noBrain`
  book line themselves. No new settings key — the gesture is the opt-in.
  Test without a mic: `reply "<text>"` over IPC.
- `quotes.json` — `{ quotes, lastWords, comeback, slapped, slappedPeek,
  knockedOut, dragged, dropped, flung, crashed, welcomeBack, epitaph,
  firstRun, noBrain, heardNothing, dodged }` (the
  key list is `quoteKeys` in Clippy.qml; add there and here), entries
  `{ text, nsfw, anim? }`. `clean: true` filters `nsfw`. Content rules:
  lines must be speakable — no elongation gags or repeated letters
  ("NOOOO", "FUUUU"), clone voices read them as garbage (v1.29.1 rewrote
  every `flung` line for this; nothing enforces it) — and a count
  placeholder is phrased "kill number {kills}" / "{slaps} so far", never
  "{kills} times", which reads "1 times". A `reactions` object (regex →
  lines array, same entry shape) rides in the same file but outside
  `quoteKeys` — see the window-reactions bullet; grudge placeholders
  don't belong in it (kills can be 0). `quotesFile` is
  merged in (same shape, or a bare array): quotes are two books, `book` +
  `extraBook`, merged per key in `pool(key)` so FileView load order
  doesn't matter (reactions merge per pattern the same way). Bad JSON or
  a missing path falls back to the built-in
  book.
- `assets/clippy/{map.png,agent.json}` — from clippy.js via
  `scripts/fetch-assets` (dev-time only, results are committed). map.png
  is 3348×3162, 27×34 cells of 124×93; one 8-bit palette PNG → ~42 MB as
  an RGBA texture. Fine for a joke. `assets/sounds/*.wav` (two slaps, the
  fall, the dodge whoosh) were supplied by Costa; no licence noted —
  PUBLISHING.md's rights section covers only the artwork and the Rubick
  audio. `assets/voices/rubick.wav` — the
  shipped default clone reference (940 KB, s16le mono 24 kHz, exactly
  20 s), byte-identical to the approved take in
  `~/.local/share/chatterbox-tts/voices/rubick.wav`. Dota 2 audio,
  © Valve, credited in the README's notes and `docs/voice.md`. Never
  regenerate or re-encode it — a
  re-cut sounds subtly different; setup-voice `cp`s it verbatim.

## Slap, drag, fling (in Clippy.qml)

- Slapping: `slap(dir)` — middle-click (side hit decides direction) or a
  pointer fling across him, judged in the actor `MouseArea` (the input
  mask means motion is only reported over him): ≤200 ms, ≥60 % of his
  width capped at 100 px, mostly horizontal, ≥1.2 px/ms. Since v1.44.1
  the anchor rolls (re-anchored to the last motion event when the
  200 ms window ages out or the direction reverses — the enter-anchored
  judge made the natural aim-then-flick invisible: a pointer resting on
  him >200 ms could never slap without leaving and re-entering), and
  when the 100 px cap binds (width > ~167 px — every peek, huge `size`
  values) `judgeSwipe()` runs on every motion event, not just
  `onExited`, because a body wider than a 200 ms flick can traverse
  made the exit requirement mathematically unslappable; at bar sizes
  the exit-only judge is kept deliberately so a fast aim-and-click
  never reads as a slap, and `swipeSlapAt` (500 ms cooldown) keeps the
  rolling anchor from re-arming one swipe into two slaps.
  A `SoundEffect` per file via an `Instantiator`
  (`assets/sounds/slap-*.wav`, mono 44.1 kHz — SoundEffect wants WAV), a
  `shoveAnim` on `actor.x`, a `wobble` on `actor.rotation` (pivot
  `Item.Bottom`), then `say()` with a `slapped` line — silent while the
  crack plays (`bubble.silent`; any in-flight voice is cut), un-silenced
  by `slapSoundDone()` when the chosen SoundEffect's `playing` drops (or
  `slapVoiceCap` gives up at 2 s — keep that cap under `say()`'s 4 s
  bubble floor: nothing runs during the silent wait, so a longer cap would
  hide the bubble before the voice starts), so the voice speaks the line
  right after the SFX; identity-guarded via `slapWaitFx` (a re-slap supersedes,
  fling sounds never match) and state-guarded (a dismissed/replaced/dead
  bubble stays silent). No sound played (sounds off, fx not Ready) → the
  line is said non-silent and speaks at once. Slap timestamps in `slapTimes`;
  `slapsToKill` (10; 0 = never) inside `slapWindowMs` →
  `kill("knockedOut")`, and the knockout still speaks its lastWords — a
  death, not a slap reaction. `slap: false` restores the old
  middle-click snooze. IPC `slap left|right`. The miss (v1.39.0):
  `dodge` (0-1, default 0.1, flat — deliberately NOT scaled by the kill
  tally; "just give him a small chance") is rolled first thing in
  `slap()` after the state guards: a hit becomes `dodge(dir)` — a whoosh
  (`assets/sounds/dodge-whoosh.wav`, Costa's pick, through a third
  SoundBank; `dodgeSound` follows `slapSound` like `flingSound` does, so
  the menu's Sounds row mutes all three) instead of the crack, no
  `slapCount`, no leaderboard delta, no `slapTimes` entry (a miss can't
  add up to a knockout), a 150 ms `shoveAnim` sidestep of 1.2× his
  width the way the hand was going (flipped when the edge leaves no
  room; `shoveAnim.duration` is set per use, 380 for the hit) with no
  wobble, and a `dodged` book line that rides the same
  silent-until-the-SFX-ends path as the slapped line (`slapWaitFx` +
  `slapVoiceCap`). `slap()` returns "dodged" so IPC `slap` answers
  `dodged` instead of `ok`; `agentBrain.remember()` gets "swung at him
  and missed". `set dodge 1` is how to test it, `0`/`false` is off.
- Dragging: a 300 ms left press (`pressAndHoldInterval`) → `grab(x)`;
  `dragTo(x)` moves `actor.x` by the pointer's offset from `grabX`,
  leaning `actor.rotation` against the pull with hand-rolled smoothing
  (no `Behavior`: the slap `wobble` animates the same property);
  `drop()` on release runs `wobble` with the last velocity's sign. A
  `dragged` line on pickup and every 5-9 s (`dragTalk`), a `dropped`
  line on release. `dragging` gates `decide()`, `unprompted()`, `slap()`
  and the post-bubble reschedule. No `clicked` follows a hold, so a
  drag never fires the say-something click. `drag: false` turns it off.
- Flinging: `dragTo` keeps a smoothed pointer speed in px/ms from the
  pointer's *stage* position (so it counts while he's pinned at an
  edge). `drop()` with `|dragSpeed| ≥ flingSpeed` (1.8) and a motion
  event inside the last 100 ms → `flingOff(dir)`: mood `dying`, a
  `flung` line in the bubble (it clamps to the stage, so it stays at the
  edge he left by), `flingAnim` carries `actor.x` past the edge at ~1.4
  px/ms (600-1600 ms) and spins `rotation` 540° — and on a top bar with
  `gags` on, a parallel `flingFall` drops `gagDy` the whole screen
  (InQuad), so he plummets diagonally and the bubble rides its live
  `actor.y` binding down to the bottom corner (a bottom bar keeps the
  flat sideways exit: `flingFall.to` stays 0); when it finishes the
  bubble lingers at the edge at full opacity for `flingHoldMs` (1500,
  `flingHold`), then is hidden with `Bubble.fadeMs` stretched to
  `flingEchoMs` (1500) so it trails off, then `flingEcho` restores
  `fadeMs` and runs `finishDeath()`. `revive()` resets `rotation` and
  re-places him. The falling sound (`assets/sounds/fall-cartoon.wav`)
  plays through the same SoundBank component as the slaps; `flingSound`
  defaults to `slapSoundOn` so the menu's "Sounds" row mutes both. All
  three banks play at `soundVolume` (v1.50.0, 0-1, default 1, the
  NaN-tolerant reader) — one `volume:` binding on the SoundBank
  delegate, the SoundEffect's own linear gain, so it never touches
  pactl and the duck script (which skips quickshell's streams anyway)
  never sees it; off stays an empty bank, never volume 0, so the
  slap-then-speak handshake on `playing` is unchanged. IPC
  `fling left|right`; `fling: false` makes a fast release a plain drop.
  Neither drag nor fling is pointer-testable from a terminal (no
  ydotool) — IPC covers the throw, a human verifies grab/release feel.

## Voice

`tts` — `false` (default) silent, `true` speaks every bubble line through
espeak-ng, a string is a user shell command (the whole contract is "line
on stdin"). Built-in voice `en+m3`, overridden to `en+whisper` while
`mood == "dead"` (epitaphs are whispered), shaped by `ttsVoice` /
`ttsSpeed` (80-450) / `ttsPitch` (0-99) — built-in only; a custom command
is one opaque string and ignores all three (clones bend via
`cloneTempo`/`clonePitch` instead).

- The hook is three handlers on the Bubble instance
  (`onShownChanged`/`onTextChanged`/`onSilentChanged` →
  `Qt.callLater(syncSpeech)`, coalescing say()'s text+shown double-fire)
  rather than calls in the say paths, so the three direct `bubble.text`
  writes (`kill`, `epitaph`, `flingOff`) are covered and every bubble
  hide cuts the voice mid-word; `fallAsleep()` hides the bubble, so
  sleep gating is free, and `onOpenedChanged` stops it on `hide`
  (close() only flips `opened`; the bubble props stay put). A silent
  bubble means stop-speaking; the slap path un-silences it when the SFX
  ends, and the flip alone starts the line.
- Process discipline: one `ttsProc` running `["bash", "-c", cmd]` with
  the line on stdin (bash always starts, so a missing engine is exit 127
  in `onExited` — a raw fail-to-start never fires `exited`). **Kills are
  `signal(15)`, never `running = false`** — that quietly leaves the
  child alive (also `Component.onDestruction: signal(15)`). A
  replacement line parks in `ttsQueued` until the old process's
  `onExited` (the SIGTERM is async). Deliberate kills clear `ttsLine`
  first so `onExited` doesn't mistake them for failures; real failures
  warn once per engine (`ttsWarned`, reset by `onTtsSettingChanged`).
  Two change handlers on purpose: inside `onTtsSettingChanged` the
  dependent `ttsOn` binding is still stale, so the turn-off kill lives
  in `onTtsOnChanged`.
- Every engine command must let that kill reach the audio player:
  `exec` is prepended to the built-in espeak command; `speak-clone`
  execvps into aplay at play time; the generated kokoro/piper pipelines
  are wrapped in `trap 'kill $! 2>/dev/null' TERM; <pipeline> & wait $!`
  (bash defers traps while a foreground job runs; backgrounded, `wait`
  processes the trap at once and `$!` IS aplay; the producer dies on
  SIGPIPE; the backgrounded pipeline still gets the line on stdin because
  bash only nulls a background job's stdin when it is a terminal — from a
  pipe it flows through). Keep the builders in Clippy.qml (`georgeCmd`/`piperCmd`/
  `cloneCmd`) byte-identical to what setup-voice writes — drift just
  makes the picker say "custom", nothing breaks. A hand-rolled pipeline
  without the wrap may finish its line; `docs/voice.md` documents the wrap.
- Missing engine is surfaced, not just journaled: `ttsProbe` (`command
  -v espeak-ng`) runs at mount, on `tts` changes and on menu open,
  feeding `ttsEngineMissing`; `ttsNeedsEngine` (false when a custom
  command is set) turns the menu group label into "install espeak-ng",
  makes him say "Install espeak-ng. I'll wait." when the voice is
  switched on engine-less, and drives the agent-first replies: `voice`
  → off / ready / "not installed — silent (fix)" / "custom command: …"
  (+ "; failing, see journal" / "; speaking"), `set tts true` and
  `say`/`talk` answer through `ipcOkVoice()`. The probe is async, so a
  `set` in the same breath as an install may still warn once.
- On/off never eats a custom command: `setVoiceEnabled(on)` (the menu
  and `set tts true|false`) stashes a command string into `ttsSaved` on
  turn-off and restores it on turn-on, both keys in one
  `setSettings(map)` write. `tts true` only means espeak when nothing is
  parked; `set tts unset` resets tts but keeps the stash; an explicit
  command string clears it; `set ttsSaved unset` is the escape hatch.
- The picker: `scripts/voice-scan` prints one JSON object of every voice
  on disk (espeak/GPU/kokoro presence, clone wavs, piper models with
  sample rates, drop-in files) and feeds `voiceInv` via a Process (mount,
  tts changes, menu open, the `voices` verb, and an unknown `useVoice`,
  which parks the name in `voicePendingApply` and applies it when the
  scan lands — so write-file-then-useVoice works in one breath; a name
  that still doesn't resolve is dropped, no retry loop).
  `currentVoiceId` names the live tts value
  (off/robot/george/<clone>/<piper>/<drop-in>/custom; clones keep their
  name through knob changes via the `--ref` regex; a drop-in is named by
  exact string match against its file's command); `voiceOptions` is the
  picker list (clones only when the GPU is there; "custom" appears when
  a hand-set command is live or parked); `applyVoice(name)` is the one
  resolver behind both the menu chips and IPC `useVoice <name>`, and
  parks an unrecognized custom command in `ttsSaved` before overwriting.
  Names and piper rates are data off disk spliced unquoted into the
  `bash -c` string (the tenth #6429 block: the picker skips
  setup-voice's checksum gate, so a downloaded `x;cmd;.onnx` ran on a
  tap). `voice-scan` offers a piper model only when its name has no
  ASCII outside `[A-Za-z0-9_.-]` (past ASCII nothing is special to bash,
  and `pt_PT-tugão-medium` is in the catalog) and its rate matches
  `^[1-9][0-9]{0,5}$`, with jq writing the entry; a clone only when its
  name is `[A-Za-z0-9_-]+`, checked with a glob because bash's `=~`
  `A-Z` matches `ã` in a UTF-8 locale and `globasciiranges` doesn't.
  `piperCmd`/`cloneCmd` apply the same checks and build `""`, which
  `applyVoice` answers with `unsafeVoice`. `ttsCmdSafe` gates `startTts`
  (before the duck) and `launchTts`: a string that starts like the
  builders' (piper with or without the v1.21.2 trap wrap; a clone's
  `exec …/speak-clone --ref …/voices/`) runs only when it is exactly
  what they build from the name and rate in it, a clone's tail being
  only `--exag|cfg|pitch|tempo <number>` pairs. Anything else is
  `refuseTts` (no bash, duck released, one journal line, `voice` says
  "not run") and `currentVoiceId` reads it as custom. That covers a
  string saved before v1.55.2 and the same one restored from
  `ttsSaved`; every other `set tts` string is the user's and runs as
  written. Quoting the paths was the other way out, not taken:
  warm-voice and `currentVoiceId` parse these strings with `\S+`.
  IPC `voices` lists active + installed + how to install more + the
  drop-in dir + the raw `set tts` contract. Switching lives in the
  plugin (instant `set tts`); installing an engine is the user's own
  command out of `docs/voice.md` (setup-voice only wires up, v1.52.0) —
  a menu tap must never start a 2 GB download.
- Drop-in voices: `~/.local/share/clippy-voices/<name>` — filename is the
  picker name (`[A-Za-z0-9_.-]+`; off/robot/espeak/custom/george are
  reserved and skipped by voice-scan), the first non-comment non-blank
  line is the shell command (the raw `set tts` contract; the user owns
  the trap wrap). voice-scan JSON-escapes the command via jq and ships
  `{name, cmd}` pairs; `applyVoice` writes `cmd` verbatim, which is what
  makes the exact-match naming in `currentVoiceId` hold. Clone knobs and
  warm-voice deliberately don't extend to drop-ins (they're
  speak-clone-cache-shaped) — a drop-in containing "speak-clone" still
  gets the knobs via `cloneKnobsApply`, which is correct, not a leak.
- `scripts/setup-voice` — points `tts` at an engine that is already on
  disk. It installs NOTHING and downloads NOTHING (v1.52.0): the
  marketplace blocked v1.50.0 over this script's unpinned `pip install`s
  and unhashed model `curl`s, and out of COS-159's four ways out Costa
  picked dropping the installs over carrying a lockfile and a hash table
  in what is already the fragile part of the repo. So each mode probes
  (`kokoro_ready`, `piper_engine_ready` + `piper_voice_ready`,
  `clone_engine_ready` + `clone_model_ready`) and, when something is
  missing, PRINTS the exact commands to stderr (`how_kokoro`,
  `how_piper`, `how_clone_engine`, `how_clone_model`, `how_nothing`) and
  exits 1. **v1.53.0 then carried the hash table after all**, because
  #6429 was blocked a second time (HANCORE-linux, 2026-09-12) on
  "optional voice setup downloads executable models and dependencies
  without pinned digests" — a bar that only makes sense as covering the
  commands the script PRINTS, since nothing in it executes. So the
  printed commands pin: `KOKORO_VER`/`PIPER_VER`/`CLONE_VER` are exact
  versions (a PyPI version is immutable once published), the kokoro
  models carry `KOKORO_ONNX_SHA`/`KOKORO_VOICES_SHA`, the piper URL is
  `PIPER_REV` (a commit, not `resolve/main`) with all 176 voices'
  sha256 in `scripts/piper-voices.sha256`, and the chatterbox model is
  `CLONE_REV` with the five files' sha256 in `CLONE_MODEL_SHA`. And the
  script CHECKS them before wiring anything up: `kokoro_verified`,
  `piper_voice_verified` (0 ok / 1 wrong bytes / 2 not in the pinned
  catalog — a voice newer than the pin warns and proceeds, refusing it
  would be theatre), `clone_model_verified` (via `clone_model_dir`,
  ~2 s over 3 GB). A failure prints `mismatch` + the how_ block again
  and exits 1. Those heredocs, `docs/voice.md`'s code blocks and the
  pin constants are the same commands three times over — change one,
  change the others; that set is the whole feature and the only thing a
  reviewer reads. Sizes to quote: kokoro
  ~340 MB, piper ~60-120 MB per voice, the clone path ~9 GB on disk (a
  6 GB torch venv plus the ~3 GB chatterbox model in
  `~/.cache/huggingface`; `docs/voice.md` says "~8 GB" to users). Engine
  locations are fixed constants (`KOKORO_DIR`, `PIPER_DIR`,
  `PIPER_VOICES`, `CLONE_DIR`) because the commands it prints have to
  name a path — an engine kept anywhere else is a drop-in file, not this
  script's business. What it still does: writes the glue (the kokoro
  `say.py`, the clone `daemon.py` and `speak-clone`), converts the clone
  sample, and ends every mode with `set tts` + a spoken hello, always
  through stdin→aplay (aplay, not pw-play — sndfile can't read raw audio
  from a pipe). Bare = the best voice INSTALLED, not the best the
  hardware could run: an NVIDIA GPU with ≥6 GB total VRAM (`gpu_ok()`,
  biggest card) AND a chatterbox venv get the shipped Rubick clone (`cp`
  of `assets/voices/rubick.wav`, knobs 0.5/0.5), else kokoro gets robot
  George — keeping the "you're poor. Get more RAM" line for the no-GPU
  case (Costa's wording, deliberate — it's VRAM and the wrongness is the
  joke; don't accuracy-fix it) — else `how_nothing` prints all three
  routes, espeak-ng first because it needs no engine and no script at
  all, and stops. `--robot` bypasses the GPU pick. Robot
  George is kokoro `bm_george` through an ffmpeg ring-mod chain
  (`asetrate` +15 %, `tremolo f=45`, `acrusher bits=6`, 250-3400 band);
  a named piper voice (name-with-dash) comes through unprocessed;
  `say.py` phonemizes `b*` voices as en-gb. Kokoro and piper spawn
  `say.py` per line and reload the model each time (~1.8 s/line, no daemon
  unlike the clones) — that latency is why they were parked on Costa's
  box. `--clone <sample> [name]
  [--from T] [--to T]` = chatterbox voice clone from a 10-20 s sample:
  ffmpeg converts anything to mono 24 kHz, `--from`/`--to` are input-side
  `-ss`/`-to` (positions in the source), the 20 s cap applies after the
  cut, and `loudnorm I=-18` lifts quiet rips (the clone copies the
  sample's level as character; a -30 LUFS rip cloned muffled). Prints the
  cut's length, warns under 8 s or when the cap truncated an uncut
  sample, and says so on a re-clone of an existing name. The shipped
  Rubick wav is still `cp`'d verbatim, never through that pipeline.
  It does not warm the book itself — the plugin owns that (below),
  triggered by the `set tts` it ends with; the script only says so.
- `scripts/piper-voices.sha256` (v1.53.0) — 352 lines in `sha256sum -c`
  format, `<sha>  <voice>.onnx[.json]`, generated from
  rhasspy/piper-voices' own file list at `PIPER_REV`: the `.onnx`
  digests ARE the repo's git-lfs object ids (`/api/models/<repo>/tree/
  <rev>?recursive=true&expand=true`, paginated 100 at a time), while the
  `.onnx.json` ones had to be fetched and hashed — they are small enough
  to be plain git objects, so the tree only gives their sha1. All 176
  voices follow `<lang>/<locale>/<speaker>/<quality>/<name>.onnx`, which
  is what makes `how_piper`'s URL building work. Regenerating means
  re-reading both and bumping `PIPER_REV` in `setup-voice` and
  `docs/voice.md` in the same commit. Deliberately NOT a generator
  script in the tree: something that fetches from HF is exactly the
  shape the marketplace scanner flags, and this file changes about as
  often as the catalog does.
- Clones: chatterbox on CUDA in a uv venv (`--python 3.12` — system
  3.14 has no torch wheels; `setuptools<81` pinned or perth's
  watermarker dies on missing pkg_resources — the symptom is
  `from_pretrained` throwing "'NoneType' object is not callable"; plain
  pip on system 3.14 backtracks forever, hence uv, and uv from pacman —
  the `curl … | sh` bootstrap setup-voice used to run was the
  marketplace baseline's one `curl-pipe-shell` finding, v1.40.9. Since
  v1.52.0 the script installs none of it: those three commands are
  printed by `how_clone_engine` and run by the user, so uv is not even a
  runtime dependency any more). The ~3 GB model (HF
  `ResembleAI/chatterbox`, five files, `~/.cache/huggingface`) is
  fetched by hand too — `how_clone_model` prints the `hf_hub_download`
  one-liner, with `revision=` pinned since v1.53.0 — and `daemon.py`
  sets `HF_HUB_OFFLINE=1` (setdefault, so the user can still override)
  BEFORE chatterbox is imported, because huggingface_hub reads that at
  import time; a cold cache then raises
  `LocalEntryNotFoundError` (an `OSError`) and the daemon `sys.exit`s
  with a ONE-line reason, one line because speak-clone reports the log's
  last line. Verified on the box: a full `from_pretrained(device="cuda")`
  loads from cache with the variable set. Since v1.53.0 the daemon does
  NOT call `from_pretrained` — it resolves whatever `main` points at by
  then, which would undo the pin at load time. It resolves `MODEL_REV`
  (sed'd in from `CLONE_REV` alongside the shebang) with one
  `hf_hub_download(..., revision=...)` and hands the snapshot dir to
  `ChatterboxTTS.from_local`, which is literally what `from_pretrained`
  does minus the pin (chatterbox 0.1.7, `tts.py:168`). Per-line spawn would
  reload 2 GB onto the GPU, so `speak-clone` (stdlib client) talks to
  `daemon.py` (venv python) over `$XDG_RUNTIME_DIR/clippy-voice.sock`
  (`~/.cache/clippy-voice/clippy-voice.sock` with no runtime dir, never
  `/tmp`, since v1.54.1; both ends check the other's uid with
  `SO_PEERCRED` before a line or a path crosses);
  the daemon self-starts on demand and exits after 15 idle minutes
  (~4 GB VRAM). Lines are cached in `~/.cache/clippy-voice` by (ref
  path, ref contents hash, knobs, text) — repeats instant, fresh line
  ~2-5 s warm, ~25 s cold. The contents hash (v1.28.0) is what makes a
  re-clone under the same name safe: before it, a re-cut sample kept
  replaying every line rendered from the old one. The daemon, as the raw
  renders' only writer, bounds it (v1.41.0): after every render and once on
  start it deletes least-recently-played `.wav`s until the dir is under the
  cap — the `voiceCacheMb` key (500; 0 = no cap), which rides into the
  daemon's environment as `CLIPPY_VOICE_CACHE_MB` via the `environment`
  property (`voiceEnv`, which also carries `CLIPPY_VOICE_VOLUME` — below)
  on ttsProc and both warm Processes (whichever spawns the daemon
  first wins its 15-minute lifetime, so a change applies from the next
  daemon start; the QML property sanitizes to a clean integer so a garbage
  value can never crash the daemon's `int()`, and the set reply for a
  non-number is a refusal, the duck idiom). speak-clone and warm-voice
  touch mtime on
  every hit (guarded — a file pruned in the exists/utime gap must not
  kill a warm), so a warmed book (~85 MB, ×2 with a tempo derivative) stays
  while agent one-offs and lines keyed to a superseded sample age out —
  before this the dir only grew (Costa found 1 GB: 2,461 files for a
  342-line book, five re-key waves plus every AI line ever said). The
  daemon.log is truncated per daemon start and tqdm is silenced
  (`TQDM_DISABLE`). The whole dir is still disposable.
  It is also private (v1.54.3, the sixth #6429 block: the agent lines
  warm-voice prerenders sat in a 0755 dir as 0644 files under umask 022,
  readable by any local account before they were ever said). daemon.py,
  speak-clone and warm-voice each set umask 077 first, so every render,
  derivative and log is 0600, and so is whatever their ffmpeg, aplay and
  spawned daemon write. The daemon (on start, `seal()`) and warm-voice
  (every run) also close an older cache: the dir to 0700, any regular file
  with group or other bits to 0600, symlinks skipped. speak-clone chmods
  the dir on every call, since a cache hit never reaches the daemon.
  warm-voice is the one that matters for existing installs: it ships
  with the plugin, so it is current the moment the plugin is, while the
  installed client and daemon stay whatever age they were until
  `setup-voice --clone` reruns (an install with a daemon or client from
  before v1.54.3 has both lose their exec bit on mount, since v1.55.3, so
  neither can be started and voice-scan stops offering its clones). Its warms only run for a clone voice, and
  a cache outlives the voice that filled it (the seventh #6429 block: a
  user who switched voice or turned it off before upgrading kept the
  open cache), so since v1.54.4 `sealProc` in Clippy.qml runs
  `warm-voice --seal` on every mount whatever the voice: close the dir
  and its files if the dir exists, create nothing, exit.
  setup-voice also makes the clone's `voices/` dir 0700, since the sample
  can be the user's own voice.
  `--pitch`/`--tempo` derive from the cached raw take via ffmpeg
  (asetrate*P shifts pitch and tempo together, one atempo of T/P lands
  the final tempo on T; atempo's 0.5 floor handled by chaining) into
  `{key}[-pP][-tT].wav` (pitch-only name unchanged so old derivatives
  are reused); plays the raw file if ffmpeg fails.
- `cloneTempo`/`clonePitch` (factors around 1, clamped 0.5-2, default
  1): `launchTts()` appends `--tempo`/`--pitch` when either ≠ 1 and the
  command contains "speak-clone" (`cloneKnobsApply`) — never into the
  stored tts string, so the picker keeps naming the voice and
  setup-voice's strings stay canonical; argparse keeps the last
  occurrence, so a hand-set command carrying the flags is overridden.
  Menu preset chips only while `cloneKnobsApply`; free values by IPC.
  Derivation is ffmpeg on the cached raw take, so auditioning is
  instant and warming never needs a rerun for a knob change.
- `voiceVolume` (0-1, default 1, v1.50.0 — Costa: "the sounds are a bit
  too loud … same for the voice"): his own level. Every engine plays
  through a different pipe, so it reaches only the two the plugin can
  bend without rewriting a stored tts string: the built-in espeak gets
  `-a <0-200>` appended in `launchTts()`, and speak-clone reads
  `CLIPPY_VOICE_VOLUME` from `voiceEnv` and applies `volume=` in the
  same ffmpeg step as tempo/pitch, into its own `-v<V>` derivative
  (the raw cache key is untouched, so warm-voice and every existing
  render stay valid). An env var, NOT a flag, on purpose: a client
  installed before the knob ignores an unknown variable, where an
  unknown flag would argparse-exit into silence — so there is no
  old-client probe (setup-voice is already the fragile script; the
  contact is four lines in the heredoc and the set reply says "a clone
  installed before v1.50.0 needs one setup-voice rerun"). Robot George,
  piper and custom commands are frozen strings and ignore it — George's
  ffmpeg chain COULD read the variable, but changing the string breaks
  `currentVoiceId`'s exact match on every existing install; Costa's
  call was espeak + clones only, the rest answer "ok — but". The
  `voiceVolumeApplies` gate (`ttsSetting === true || cloneKnobsApply`)
  hides the menu row for those engines.
- `scripts/warm-voice` — renders the whole book into the clone cache,
  silently, over the daemon socket (no aplay). Reads the live `tts`
  string for speak-clone/--ref/--exag/--cfg (bails on anything else),
  merges `quotesFile`, respects `clean`, skips `{templated}` lines and
  existing cache files, self-starts the daemon. Rerun it after a `--ref`
  or exag/cfg change — those re-key the cache. The plugin runs the bare
  form itself: `warmBook()` (`warmBookProc`, separate from `warmProc` so
  a 10-20 minute book — ~2.5 s/line with the box busy — never blocks an
  agent batch) fires on mount and in
  `onTtsSettingChanged`, kills a warm in flight (it would be rendering
  the previous reference), and only spawns when the live tts contains
  "speak-clone", handing it over as `--tts <cmd>` so the warm can't
  race the settings write. A full cache makes that a ~0.3 s no-op, so
  it runs on every mount without a flag; `warmingBook` shows in `voice`.
  Costa's call: "why are we not prewarming. i dont get it" — under the
  contents-keyed, never-pruned cache a voice warmed once stays warm, so
  nothing justified a second command. Its key
  must match `speak-clone`'s byte for byte: it reads the installed
  client and falls back to the pre-v1.28.0 path-only key (with a stderr
  nudge to rerun setup-voice) if that client predates the contents
  hash, so an updated plugin never warms into keys an old client won't
  look up. `--lines <line>...` (or a bare `--lines` and a JSON array on
  stdin, which is how the plugin calls it) warms explicit strings: `AgentBrain.linesArrived` → root's
  `warmAgentLines()` (gated on `ttsOn` + `"speak-clone" in ttsSetting`)
  pre-renders each fresh agent batch fire-and-forget (`warmProc`,
  overlap parked in `warmQueued`), so agent lines don't trail the
  bubble by first-take synthesis. While a warm runs, live lines queue
  behind the batch — self-heals when it finishes.
- Long lines finish: `bubbleTimer` (450 ms/word, min 4 s), `dieTimer`
  (2500 ms) and `flingHold` each re-arm in 500 ms beats instead of
  hiding while `speakingThisBubble()` (ttsOn, not silent, `ttsLine ===
  bubble.text`, and engine running / replacement queued / duck snapshot
  in flight — `ttsLine` alone is stale after a normal exit), capped at
  60 holds so a hung engine can't pin a mood forever. `say()`/
  `epitaph()` zero `bubbleTimer.holds`, `kill()` zeroes
  `dieTimer.holds`, `flingOff()` zeroes `flingHold.holds` AND restores
  `flingHold.interval = flingHoldMs` (the imperative re-arm overwrites
  that declarative binding). Every deliberate hide — click dismissal,
  `shutUp`, sleep, slap replacement — still cuts mid-word; that's the
  contract.

## Ducking

On by default, configurable since v1.31.0 — every *other* audio stream
drops to `duck` of its volume (pipewire-pulse never implemented
PulseAudio's `module-role-ducking`, so per-stream `pactl` scaling is the
only primitive, hence `scripts/duck`; pactl's percent is cubic, so 0.8 is
a −5.8 dB cut and sounds bigger than "20 %" — noticed and accepted;
default 0.8; the original hardwired 0.3
was "kinda annoying", and "ALWAYS duck other audio" was Costa's own
rule until he asked for the setting) while he speaks and is restored
after. `duckFactor` derives from the key: false (or ≥1) means no duck
and `startTts` skips the fork entirely (`duckOn`); a duck already held
when the setting flips still gets its restore. The menu's "Duck other
audio" ●/○ row is on/off only — the ratio is IPC-only ("the ratio
should be done via terminal/agent only") — behind `setDuckEnabled(on)`,
the ttsSaved idiom a third time: off parks an explicit ratio in
`duckSaved`, on restores it; `set duck` takes booleans through the same
path, clamps numbers 0-1, clears the stash on an explicit ratio, and
refuses non-numbers.
`scripts/duck` snapshots `pactl list sink-inputs` volumes (raw values,
not the rounded percent — a 100 %+0.12 dB stream must restore exactly)
into `$XDG_RUNTIME_DIR/clippy-duck` (`~/.cache/clippy-duck` with no
runtime dir, never `/tmp`) and scales each; the snapshot is
taken BEFORE the engine spawns, so his own stream is never in it — no
name-matching, any engine works. The one name-match: sink-inputs with
`node.name = "quickshell"` are skipped — the slap/fall SoundEffects are
his audio, not "other audio" (the awk buffers each entry and flushes at
the next `Sink Input` line because node.name sits in Properties, after
Volume). Idempotent both ways under flock. QML side: `startTts` ducks
first and the launch continues from `duckProc.onExited` (`launchTts` is
the engine-spawn body); the duck is held across a replacement line;
speech end with an empty queue arms `duckRelease` (1 s) before
`duckStop()` — a line inside the window keeps the duck, so consecutive
lines share one duck cycle and never snapshot each other's dying aplay
(that compounding re-snapshot once drove remembered volumes toward
zero in the 0.3 days — 30 % → 9 % → 1 %). `duckStop()` is gated on `ducked`; a line cancelled while the
snapshot is in flight restores instead of speaking; overlapping flips
park in `duckNext`; a mount runs `duck stop` as crash healing. Known
trade-off: PipeWire stream-restore memorizes a stream's volume, so an
app whose stream ends mid-duck is remembered at 80 % and starts there
next time, silently — the heal is playing a live stream of that app and
`pactl set-sink-input-volume <id> 100%`, which rewrites the memory (no
snapshot-side fix exists — a stream that has already ended can't be
volume-set).
Orthogonal to Costa's `costafot.autoduck` plugin (mutes browser streams
only, never touches volumes); they compose.

## The graveyard (global leaderboard)

Default-on death leaderboard (anonymous; opt-out — it started opt-in;
Costa: "the leaderboard/counts is half the fun and being opt in we would
lack anything to show", and anonymous opt-out telemetry with a disclosure
is ordinary OSS practice). Server: repo `CostaFot/clippy-leaderboard`
(`~/Work/clippy-leaderboard`), Flask + psycopg2 + gunicorn on Railway
(project `clippy-leaderboard`, Postgres internal-only — no public proxy,
keep it that way; domain graveyard.costafotiadis.com, a CNAME onto the
generated clippy-leaderboard-production.up.railway.app — never delete the
generated domain, installs from before the swap (manifest ≤1.40.4) post to it). `POST /bump` takes
`{handle, kills, slaps}` DELTAS: handles are claim-free (no accounts;
collisions merge — anti-cheat is an explicit non-goal), lowercased,
`[a-z0-9_.-]{1,24}`, deltas clamped 0-50 (hygiene), reply carries new
totals + rank + total so the client never needs a second GET. The one
gate: /bump answers only a `costafot.clippy/*` User-Agent, else 403
"you are not a paperclip" — a doorman, not a lock; an API key was
rejected twice as theater (anything in a public repo is public).
`GET /` is the CSS-only headstone page (sqrt-scaled by kills, slaps
tiebreak, top 100); `GET /api/scores?limit=` and `/api/score/<handle>`
round out the API.

Client (Clippy.qml): `leaderboard` key — "" (default) posts as the
shared `anonymous-clippy-abuser` stone (`lbAnonHandle`; one alias for
every install — a per-install suffix would be a pseudonymous identifier
and change the privacy story, don't add one), a handle claims a stone,
"off" is the only silence (`leaderboardOff/Named/On` derive from
`lbSetting`); the README's graveyard bullet and `docs/graveyard.md`
say exactly what leaves the machine (alias-or-handle + two small deltas).
`setLeaderboardEnabled(on)` is the toggle behind the menu row and `set
leaderboard true|false|off` — the ttsSaved idiom: off parks a named
handle in `leaderboardSaved`, on restores it (else anonymous), one
`setSettings` write each way; `set leaderboard unset` goes anonymous
but keeps the stash, `set leaderboard <name>` clears it.
`bumpLeaderboard(0,1)/(1,0)` directly after the persisted counter bumps
in `slap()`/`finishDeath()`; the flush is the park-don't-clobber idiom
(deltas accumulate while a POST is in flight, so a beating coalesces),
a failure re-adds the sent deltas and backs off 30 s·2ⁿ capped ~16 min,
`lbRetry` re-arms through `asleep` instead of dropping (no curl into a
lock screen, but held deltas still flush after a long lock), and
`wakeUp()` re-runs `flushLeaderboard(true)` BEFORE its dead branch (a
remount while locked skips maybeBoot's flush and drops the old
instance's retry timer). A handle change, or any mount while posting, fires a
zero-delta bump — legal, creates the stone and fills `lbCache` with the
rank for free (default-on means every mount announces). The flush is
gated on `settingsLoaded` (entryLocation non-null): before shellConfig
delivers the entry every setting reads as its default, and default-on
must not post for a user whose "off" or handle simply hasn't loaded —
`onSettingsLoadedChanged` announces the anonymous default, the handle
change handler announces everything else, and a forced flush landing
while a POST is in flight parks in `lbFlushQueued` instead of being
dropped (it once left `lbCache` showing the wrong stone). `lbProbe` surfaces a missing curl (a Process that can't
start never fires onExited); `lbProc` collects stderr into the failure
warn. The curl sends `-A costafot.clippy/<manifest version>` and
`--max-filesize 65536` (the ninth #6429 block: `lbOut` is a
StdioCollector, unbounded, in the shared shell's memory, and `-m 10`
alone let a bad server stream ten seconds of its link into it). The
reply is ~100 bytes;
curl refuses a bigger one up front on a Content-Length and cuts it at
64 KiB mid-stream without one (curl 8.4+), exit 63, which is the
ordinary failure path: deltas held, backoff. `lbProc` is the plugin's
only curl. Pending
deltas die with the shell — the tally's own documented trade. IPC
`leaderboard` verb (off-with-instructions / "posting anonymously to the
shared … stone" / "posting as X: #4 of 31…" + pending / unreachable /
no-curl suffixes); `set leaderboard` replies state the handle rule,
take booleans as the toggle, and note off keeps what was posted (no
delete). Menu: the "Online leaderboard" ●/○ row (→ `graveyardOn` in
`onChose`) with a dim gated line under it declaring who it posts as —
the alias by default, the handle when named — plus the claim-a-stone
hint while anonymous; footer rank whenever posting; the handle itself
stays free text — IPC and agent only.

## Dev loop and gotchas

- Symlink the checkout in: `ln -s ~/Work/omarchy-inappropriate-clippy
  ~/.config/omarchy/plugins/costafot.clippy`, then `omarchy plugin
  enable costafot.clippy`. `omarchy-plugin-validate` refuses a symlinked
  plugin dir (validate the real checkout path instead); the shell itself
  is fine with it.
- The shell's `inotifywait -r` watcher does **not** follow the symlink,
  so edits don't hot-reload, and `omarchy-shell shell rescanPlugins`
  reuses the cached compile. Use `omarchy restart shell` after every QML
  change. The cached-compile gotcha also bites a real clone when files
  are only copied in: the shell logs a plugin reload but serves the old
  compile — restart the shell.
- `scripts/` (clippy-ai, voice-scan, duck, warm-voice…) are exec'd fresh
  per call — an edit needs no shell restart, only the hand-copy into the
  installed clone; the cached-compile gotcha is QML-only.
- `set` accepts out-of-range numbers silently: `set restless 5` answers
  plain `ok`, stores 5, `get` returns 5; the clamp happens only at the
  property binding (`clamp()` on size/speed/restless, `Math.max` on the
  intervals/respawn/slapsToKill). Known gap, stated in scripting.md.
- `node tests/voice-seal.mjs` is the regression for a clone install too old to
  trust: the real v1.54.0 and v1.54.2 daemon and client out of their tags, the
  current pair from this tree, a stand-in on the socket, and the real launch
  string through bash. It needs the tags.
- `node tests/voice-names.mjs` is the regression for a voice file's name
  carrying a command (#6429): a fake HOME, the real voice-scan, the real
  builders cut out of Clippy.qml, and bash running the old strings.
- `node tests/marketplace-compat.mjs` is the regression for the
  marketplace's "needs fixes" flag (v1.55.4): no bare `Color.*` and no
  `serviceFor("omarchy.…")` in any QML file, each check first run on
  lines that must and must not trip it. The marketplace's own rules are
  `checkQmlCompatibility` in its `site/assets/js/compat-check.js`;
  `omarchyCompat` in its `catalog.json` is those rules run on `main`'s
  HEAD, and any `error` there reads "needs fixes".
- Test harnesses that worked: widget avoidance = `set restless 1` and
  screenshot pairs against `omarchy-shell shell debugBarGeometry` (same
  coordinate space as stage x) — his exact x comes out of a `grim` with
  him up, a `hide`, a second `grim`, a `show` and an ImageMagick
  `-compose difference` trim of the pair (`hide`/`show` write no settings
  and don't move him, verified), which beats eyeballing a strip; note
  `grim -g` takes LOGICAL px while the file it writes is device px, so a
  scaled monitor needs the divide; engine-less TTS = `set tts "cat >>
  /tmp/lines"` collects exactly the displayed lines, `set tts "sleep 30"`
  proves every kill path (replacement line, `hide`, `set tts false`,
  sleep) — it's what caught the `running = false` bug; setup-voice's
  no-GPU and `--robot` branches = stub `nvidia-smi` and `omarchy-shell`
  binaries on PATH, and every not-installed branch (including
  `how_nothing`) = `HOME=/tmp/anything scripts/setup-voice …`, which is
  safe because those paths all exit before the `set tts`; the success
  paths are NOT safe to run on Costa's box, they overwrite his live
  `tts`; a subprocess that fails only from the shell = run the
  identical command under `systemd-run --user` (how a "plugin curl fails,
  terminal curl works" scare was proven to be the edge being down, and
  why `lbProc` collects stderr).
- Every layout-shaped write to `shell.json` (by anyone) rebuilds the
  panel Instantiator and remounts us — that's why dead/snooze/x live in
  `PersistentProperties`; keep mount cheap. An inline `set` on our own
  entry does NOT necessarily remount: the value can arrive as a live
  binding update through `shellConfig`, plain properties survive, no
  destructors run. Don't rely on a `set` to reset plain state.
- `shell.bar` is null while the bar loads and is reassigned on bar
  reload — every geometry read guards it and falls back to `Style.bar.*`.
- The host surface is not stable across omarchy releases, and when it
  shrinks it does so SILENTLY — a QML read of a property the injected
  object no longer has is `undefined`, not an error. omarchy 4.0.3
  (2026-09-11) swapped `item.shell = shell` for `item.shell =
  shell.pluginShellFor(manifest)`, a capability-scoped `PluginShellApi`
  (`/usr/share/omarchy/shell/.../PluginShellApi.qml` — read it, it is
  short, and it is the whole contract). What we lost, in order of pain:
  `shellConfig` (worked around via `hostConfig`/`pendingSettings`, see
  the settings paragraph), `bar.moduleSlots`/`slotScreenName` (widget
  avoidance — worked around via the `debugBarGeometry` IPC verb, see that
  bullet), `serviceFor` for anything but our own id (lock/idle
  sleeping — `awayProbe` asks the shell over IPC instead), `panelLoaders`
  (the bar icon's handle on the panel — the `showMenuAt` verb stands in),
  `mutateShellConfig` (denied without a `bar` kind, so `adoptIntoBar` is
  a no-op). Three habits fall out of it. Diff the shell before blaming the
  plugin: `bsdtar -xf /var/cache/pacman/pkg/omarchy-<old>.pkg.tar.zst`
  and compare `shell/shell.qml` — the pacman cache keeps the last few.
  Treat a host value as possibly stale as well as possibly absent:
  4.0.3's plugin-facing config copy is pushed from a signal handler that
  runs before the binding it copies, so it arrives one write behind. And
  when an injected property goes, check whether the same data still
  leaves the shell by another door before writing the feature off — the
  facade scopes what it INJECTS, not what the shell answers over IPC, and
  `omarchy-shell shell <verb>` is open to anyone (that is the whole
  widget-avoidance fix, and `listShellConfig` sits next to it).
- Every `Text` sets `textFormat: Text.PlainText` (v1.40.10) — the
  `AutoText` default renders anything that looks like HTML as markup,
  and the bubble shows agent output, crash app names and `quotesFile`
  lines while the menu footer shows the graveyard's reply. No string in
  the plugin uses markup, so it costs nothing; the marketplace's security
  review blocks on a `Text` without it. A new `Text` gets the line too.
- Theme colours are `Commons.Color.*`, never bare `Color.*` (v1.55.4):
  every file that colours anything has `import qs.Commons as Commons`
  next to the plain `import qs.Commons`, the way the shell's own QML
  does. Qt 6.12 (omarchy 4.5 / 4.6+) has a `Color` type of its own in
  QtQuick that can shadow the singleton, and the marketplace's compat
  check marks the listing "needs fixes" (`qt612-unqualified-color`) for
  a bare one. `Style.*` stays unqualified, as in the shell.
- Never name a property on any Item-derived object after an Item
  property (`bottom`, `top`, `state`, `scale`…) — "Cannot override FINAL
  property", and the reported line can be stale when the compile is
  cached.
- IPC from a terminal is `omarchy-shell costafot.clippy <method>
  [args]` — no `ipc call` subcommand; that form prints "Target not
  found". IpcHandler has no optional params — every arg is required.
- Logs: `journalctl --user -o cat | grep -iE 'clippy|WARN.*scene'`.
- The window has been full-screen (four-anchored, Overlay) since
  v1.42.0. Watch item: a transparent Overlay surface covering the whole
  output could in principle affect Hyprland's fullscreen direct-scanout
  (games); pre-existing in kind (the strip already overlaid the bar),
  not observed, but it's the first suspect if someone reports it.
- One quickshell SIGSEGV was seen during development, right after
  "Exiting due to IPC request" while plugins were still incubating
  asynchronously — it looked like an `omarchy restart shell` landing on
  a shell that was still starting; not reproduced since.

## Machine state (Costa's box — not derivable from the repo)

- The installed plugin dir is a REAL CLONE, not the dev symlink — edits
  in `~/Work` must be hand-copied into
  `~/.config/omarchy/plugins/costafot.clippy/` (then restart the shell)
  or the symlink restored. Check which before assuming an edit is live.
  The installed speak-clone client (`~/.local/share/chatterbox-tts/
  speak-clone`) is regenerated by hand from setup-voice's heredoc after
  a heredoc change — a bare `setup-voice` run would re-pick the rubick
  default over the live grossman voice. Both heredocs changed in v1.52.0
  (the daemon's `HF_HUB_OFFLINE` block, speak-clone's BUSY text), so the
  installed pair is stale until then; harmless while `tts` is off, and
  the old daemon still works — it just downloads rather than refusing to.
- Live settings drift with use — read them (`omarchy-shell
  costafot.clippy settings`) rather than trusting notes. Last known
  (2026-09-11): `tts` off, `leaderboard` the handle
  `looks-like-youre-dying`, `size` 24, `duck` false, `soundVolume` 0.25,
  `voiceVolume` 0.5, `tombstone` false, `respawn` 86400, `intervalMin`
  360 / `intervalMax` 1500, `peekChance` 0.02, `aiModel`
  claude-sonnet-5. The clone reference on disk is still `grossman` (Les
  Grossman, Tropic Thunder, 5:59-6:12 of a "best moments" rip, `--exag
  0.5 --cfg 0.5`), the picker offering off · robot plus whatever clone
  wavs sit in `~/.local/share/chatterbox-tts/voices` — Costa's own, so
  that list moves; run `scripts/voice-scan` rather than trusting a note.
  No `george` chip, because kokoro is parked (`kokoro-tts` empty,
  everything in `kokoro-tts-parked`). The voice is switched off. Those keys were briefly LOST on
  2026-09-11: under omarchy 4.0.3 the plugin read every setting as its
  default and each write replaced the entry with defaults-plus-one-key,
  so a few menu taps stripped it to `{id, size}`. Recovered from
  `~/.config/omarchy/shell.json.bak.*` — omarchy keeps timestamped
  backups there, and they are the first place to look when a config
  vanishes.
- Approved clone references — NEVER regenerate, a re-cut sounds subtly
  different: `~/.local/share/chatterbox-tts/voices/rubick.wav` (also in
  the repo at `assets/voices/rubick.wav`, byte-identical). Parked, not
  deleted (move back to re-offer in the picker): `voices-parked/` holds
  the approved c3po + c3po-fast takes (c3po's approved knobs were `--exag
  0.6 --cfg 0.7` — 0.5/0.5 read slow, the reference is 3PO at his
  weariest; c3po-fast is the snappier alternate reference); `piper-voices-parked` and
  `kokoro-tts-parked` sit next to their original dirs (Costa: "less
  options. less to debug"). `voices/grossman.wav` is a second, unapproved
  clone reference (v1.28.0's test subject; source clip in `~/Downloads`).
- The clone line cache is `~/.cache/clippy-voice`; the daemon socket is
  `$XDG_RUNTIME_DIR/clippy-voice.sock`. The installed client and daemon
  predate v1.54.1's socket change, which only matters with no
  `$XDG_RUNTIME_DIR` (never on this box), and v1.54.3's umask; the cache
  (1,286 files) was 0755/0644 until the first shell mount on v1.54.4
  sealed it with tts off (2026-10-09).
- pi is logged in to openai-codex with a ChatGPT account, but its
  default `gpt-5.5` is refused on that plan; `--model
  openai-codex/gpt-5.6-luna` answers in ~5 s. omp isn't logged in. The
  claude CLI's OAuth had expired on 2026-10-20 (the desktop app's own
  login is separate), so every claude call failed with exit 4 until
  Costa ran `claude auth login` on 2026-10-21. The shell's env has the mise shims on
  PATH, so agent binaries resolve.
- The leaderboard DB was cleaned of test rows before launch. Costa's box
  posts as `costafot` (#1, 36 kills / 343 slaps at 2026-08-29) — so every
  IPC `slap`/`kill`/`fling` test on this machine posts REAL deltas to the
  public board; `set leaderboard off` first, or accept the inflation. The
  DB is reachable only via `railway ssh --service Postgres -- psql`.
- The talk-back bind on Costa's box is double-tap Alt: `bindings.lua`
  line ~123 binds `ALT + ALT_L`/`ALT_R` on release to
  `~/.config/hypr/double-alt.sh`, which runs the `listen` verb.

## Status

Everything above is live and verified on Costa's machine (the manifest
names the current version). On GitHub at the README install URL; Pages is
on (source `/docs` on `main`, primer theme, build confirmed live); LISTED
on the marketplace since 2026-08-30 (snapshot v1.49.2 since 2026-09-02;
v1.50.0's Verify issue #4870 was filed 2026-09-04 at `a544fc2` and
BLOCKED 2026-09-10 — a maintainer's supply-chain objection to
`scripts/setup-voice` installing unpinned Python packages and
downloading model artifacts from mutable sources without hashes, not one
of the four reviewed capabilities) — then CLOSED unapproved by Costa
2026-09-11, so nothing is under review. That objection is ANSWERED on
`next` and RELEASED as v1.52.0 on 2026-09-12: `scripts/setup-voice`
installs nothing and downloads nothing any more — it wires up an engine
already on disk and prints the exact commands when one isn't there — and
the clone daemon runs under `HF_HUB_OFFLINE`, so no package version and
no model URL is resolved by anything this repo ships. The same release
stopped publishing an agent-instruction file: the rules are
`REFERENCE.md`, and the `AGENTS.md`/`CLAUDE.md` left in the checkout are
one-line untracked pointers to it (COS-160 — the same maintainer refused
another of Costa's plugins over a published `AGENTS.md`, so it is
pre-empted rather than answered later). COS-159 holds the setup-voice
decision (four options; Costa picked "drop the installs, document
them"), `PUBLISHING.md` the wording the next maintainer notes need for
both. NOT filed yet, and the next marketplace step: a fresh Verify issue
at the v1.52.0 commit — Costa's call when it goes out, which is why
COS-159 and COS-160 are still open. v1.50.1 was released to `main`
anyway on 2026-09-11 with no Verify issue: the badge reads unverified
whenever HEAD differs from the verified commit — binary, already true
since v1.50.0 — and `omarchy plugin add` plain-clones the default
branch, so a freeze would only have shipped the 4.0.3-broken v1.50.0 to
every new install. v1.51.0 followed on 2026-09-12 under that same
reading — widget avoidance back on 4.0.3, hand-checked on the box first
(COS-162), and v1.52.0 the same day — so `main` now sits on the v1.52.0
tag. The listing serves the v1.49.2 snapshot and reads "update
unverified" until the post-fix release is verified.
Branch rule (2026-12-04): work is committed on `main`; the `next`
branch is gone. `omarchy plugin add` clones `main` and Pages builds
`docs/` from it, so push what is ready to ship. No Verify request
follows a release: #14282 was closed over the bundled assets, and Costa
keeps them. From 2026-09-04 until then, `main` sat on the last release
tag and work went on `next`, because any push flipped the marketplace
badge to "Update unverified". `PUBLISHING.md`
has the flow, the submission log and the remaining gaps. Future work:
the board. How we got here: `git log`.

## Board

This repo is the Linear project **omarchy-inappropriate-clippy** on Costa's public board (https://www.costafotiadis.com/board/). The `board` skill has the commands. Issues for this repo carry that project and one area label (`omarchy`). Follow-ups (a deferred fix, a check that waits on something external, a TODO written here) become an issue before the session ends; a note in this file is not a substitute.
