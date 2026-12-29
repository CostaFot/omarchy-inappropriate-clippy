# Changelog

## v1.55.5

- Robot George's install command no longer needs `--ignore-requires-python`. kokoro-onnx 0.7.0 allows Python 3.14, so `scripts/pins/kokoro.txt` pins that version, and the command `scripts/setup-voice` prints (and `docs/voice.md` shows) is a plain hash-checked `pip install`. Nothing else in the lock moved, and the model files are the same two. If he already talks through kokoro, there is nothing to redo.

## v1.55.4

- His bubble, his menu and his gravestone read the theme's colours as `Commons.Color` now. Qt 6.12, which Omarchy 4.5 and later ship, has a `Color` type of its own that can stand in front of the theme's, and the plugin marketplace marked him "needs fixes" for it. Nothing changes on screen.
- He no longer asks the shell for its lock and idle services. Since Omarchy 4.0.3 a plugin only gets its own, so both came back empty, and he has been asking the shell over IPC every ten seconds instead. That is the only way he asks now. The marketplace marked him "needs fixes" for these lookups too. On Omarchy 4.0.2 and older he notices the lock screen at that next ten-second check rather than at once.

## v1.55.3

- **A clone voice set up before v1.54.3 is stopped whole now, not just its daemon.** v1.55.2 stopped the old daemon but left the old `speak-clone` able to run, and one from before v1.54.1 sends the line and your sample's path to whatever holds its socket without checking who that is. With no `$XDG_RUNTIME_DIR`, that socket is at a fixed path in `/tmp` another account could claim first. He stops both now, and those clones leave the picker, until you rerun `scripts/setup-voice --clone`. Your journal says so on every start.
- A clone line that arrives while he's still starting up waits for that check.

## v1.55.2

- A voice file whose name holds shell syntax is no longer offered. Picking a piper model or a clone in the menu builds the command he speaks through out of that file's name, so a model you downloaded from somewhere, named to carry a command, would have run it the moment you picked it. The picker now skips a voice whose name has anything but letters, digits, `_`, `.` and `-` (a clone's has no dots), and a piper voice whose sample rate isn't a whole number. Rename the file and it's back.
- A voice set from such a file before this version is never run. He stays quiet, `voice` says why, and picking the renamed voice sets it right.
- `scripts/setup-voice` takes the same plain names, for a voice and for a clone.
- He doesn't run git in your repos any more. git obeys a repo's own `.git/config`, so a folder unpacked into `~/Work` with a config of its own could have run a command the next time he gathered agent lines. He reads the date of your last commit out of `.git` himself now. The uncommitted-changes jab is gone, since that one needs git.
- What your agent sends back is capped: 64 KiB off the wire, then only as many lines as he asked for, 280 characters each.
- Your agent now starts in a private directory instead of `/tmp`, where any account on the machine can leave files.
- A clone's voice samples are owner-only now, closed whenever he starts, since one can be your own voice.
- **A clone voice set up before v1.54.3 stops working until you rerun `scripts/setup-voice --clone`.** Its daemon was written once and never replaced, and that old one could fetch the model at whatever version was newest, so he won't start it. Your journal says so on every start until you rerun it.
- A short batch from your agent no longer writes its lines to the journal.
- The docs now say what the graveyard already did: he sends it an empty post when he starts or wakes up, to get your rank back.

## v1.55.1

- The graveyard's reply is capped at 64 KiB. He reads it into the shell's own memory, and it is normally about 100 bytes, so a graveyard server gone bad could have answered a slap with enough to fill it. A bigger reply now counts as a failed post: your kills and slaps are held and sent again later, the same as when the server is down.

## v1.55.0

- Agent lines come from claude or pi only now. He hands your agent your window titles, and a web page sets its own title, so an agent holding any tool could be talked into using it by a page you had open. Those two are the only ones that start with every tool off, MCP servers included. With codex, opencode, omp, gemini, copilot, crush or grok as your default he stays on the book, and `omarchy-shell costafot.clippy ai` says why. Set `aiAgent` to `claude` or `pi` to keep the agent lines.
- "Judge my screen" no longer switches on claude's Read tool. The screenshot goes in attached to the request instead, as a JPEG.

## v1.54.4

- A voice cache that an older version left open is now closed whenever he starts, whatever voice he has. Before, only a clone voice closed it, so if you had moved off one or turned voice off before upgrading, the lines it had rendered stayed readable by other accounts on the machine. The `chmod` from v1.54.3's notes isn't needed any more.

## v1.54.3

- What a cloned voice renders is yours alone now. Every line goes into `~/.cache/clippy-voice` as audio, including the coding agent's lines, which are rendered as soon as they arrive and before he ever says them, and that folder used to be readable by any other account on the machine. It is closed to everyone but you now, and so is every file in it. A cache an older version left open gets closed the next time the clone voice comes up. An existing clone install needs one `setup-voice --clone` rerun to refresh its client and daemon. If you used a clone voice and have since moved off it, nothing writes there any more: `chmod -R go= ~/.cache/clippy-voice` closes what is left, or delete the folder. The clone's sample (it can be your own voice) and audio ducking's volume snapshot are written owner-only too.

## v1.54.2

- What he sends your coding agent no longer shows up in the process list. The prompt carries your window titles, what you said to him and his own last lines, and it used to ride the agent's command line, which any other account on the machine can read. Every agent now gets it on stdin, or from a file only you can read; the plugin passes your words and his lines to its own scripts the same way.

## v1.54.1

- Robot George installs on the Python 3.14 that Omarchy ships: the kokoro command `scripts/setup-voice` prints (and `docs/voice.md` shows) passes `--ignore-requires-python`. kokoro-onnx 0.6.1 still labels itself `<3.14`, a bound written before 3.14 existed and lifted in upstream's pending PR #195; the wheel is pure Python and every package under it has 3.14 wheels, so the flag overrules the label and nothing else. Same pinned bytes.
- The wheel locks under `scripts/pins/` carry environment markers now, so a `--require-hashes` install of kokoro or piper resolves on any Python from 3.10 up, not only the minor the lock was compiled on. Chatterbox stays a 3.12 lock: its venv is built with `--python 3.12`, and on 3.14 chatterbox-tts wants a newer torch than the daemon runs.
- The voice-clone socket no longer falls back to `/tmp`. With no `$XDG_RUNTIME_DIR`, speak-clone, warm-voice and the daemon meet in `~/.cache/clippy-voice` instead of at a fixed path another account on the machine could claim first, and each end checks the other runs as you before a line or a file path crosses. An existing clone install needs one `setup-voice --clone` rerun to refresh its client and daemon. Audio ducking's volume snapshot left `/tmp` the same way.

## v1.54.0

- The install commands `scripts/setup-voice` prints now pin every Python wheel by sha256, not just the version: `pip install --require-hashes -r scripts/pins/<engine>.txt`, one lock per engine, so a wheel the index serves that isn't the one resolved when the pin was made is refused rather than installed.
- A piper voice that isn't in the pinned catalog is no longer wired up on trust. The script stops and says where to write its two digests (`~/.local/share/piper-voices/piper-voices.sha256`) if you want to vouch for it yourself.
- He sleeps on the lock screen and under the screensaver again on omarchy 4.0.3 and later. The shell stopped telling plugins about either, so he asks it over IPC every ten seconds instead.
- Clicking the bar icon opens the menu under the icon again, on the monitor you clicked, on omarchy 4.0.3 and later; a new `showMenuAt <x> <monitor>` IPC verb carries that. The icon no longer fades while he is dead or hidden, on any version.

## v1.53.0

- Every install command `scripts/setup-voice` prints is pinned now: exact package versions, model URLs that name a commit or a release rather than a branch, and a sha256 for every file you fetch. The script checks those digests against what is actually on your disk before it points his voice at anything, so a model that is not the one this plugin ships against stops it instead of being wired up. `docs/voice.md` carries the same pins.
- The voice-clone daemon loads one pinned revision of the chatterbox model out of your Hugging Face cache, instead of whatever that repo's `main` branch points at the day you fetched it.

## v1.52.0

- `scripts/setup-voice` installs nothing and downloads nothing any more. It points him at a neural voice already on your machine, and when there isn't one it prints the exact commands and stops. Installing kokoro, piper or chatterbox is now a few commands you run yourself — `docs/voice.md` has them, with your own versions and your own hashes if you want them.
- The voice-clone daemon only ever loads its model out of your Hugging Face cache, so nothing fetches a ~3 GB model in the middle of an insult. Fetch it once with the command the script prints.

## v1.51.0

- He parks between your widgets again (`avoidWidgets`). Current Omarchy stopped telling plugins where the bar widgets are, so he now asks the bar for them directly instead. With more than one monitor he can't tell which screen a widget is on, so he keeps clear of all of them.

## v1.50.1

- Settings work again on current Omarchy. The shell changed how a plugin is handed its own configuration; he read none of it, so every setting fell back to its default, the menu and `set` looked dead, and each write overwrote the rest of your entry. If yours was emptied, Omarchy's backups are at `~/.config/omarchy/shell.json.bak.*`.
- Three things the shell no longer tells plugins, so they are off until it does: he no longer parks in the gaps between bar widgets (`avoidWidgets`), he only sleeps for the screen going off and not for the lock screen or the screensaver (`pauseWhenAway`), and the bar paperclip no longer dims when he is dead or opens the menu on the monitor you clicked.

## v1.50.0

- `soundVolume` (0–1): the slap, fall and whoosh have a level now, with a quiet · medium · full row in the menu under Sounds.
- `voiceVolume` (0–1): how loud he talks, same three chips under the Voice picker. The espeak-ng robot and clone voices honour it (an existing clone install needs one `setup-voice` rerun to refresh its client); robot George, piper and custom commands ignore it.

## v1.49.2

- A voice daemon that dies while a line waits on it (e.g. the model download failing) now reports "daemon never came up" with the crash's last log line, instead of a raw ConnectionResetError traceback — and the next line respawns it.
- A first run on a slow connection no longer hits a TimeoutError traceback at 2 minutes: it says the daemon is still downloading and keeps the download running for the next try.

## v1.49.1

- `setup-voice` now detects a broken chatterbox venv (an interrupted first install) and rebuilds it, instead of every later run failing with "daemon never came up".
- That error now includes the daemon's actual crash line instead of just pointing at the log file.

## v1.49.0

- Full-screen stage: the window covers the whole screen (still click-through except him), `size` max raised to 400.
- Gags (`gags`, default on, menu toggle): entrance stunts on respawn — the tumble and the lob — and the long drop when flung off a top bar. IPC `gag entrance|lob|peek`.
- The corner peek: occasionally hangs out of a corner at ~5× size, says a line, leaves. Slappable. `peekChance` sets the odds.
- Window reactions (`reactions`, default on, menu toggle): one-liners when you focus X, Hacker News, ChatGPT, Facebook, Instagram, TikTok, Reddit, YouTube, or Steam — plus an nsfw adult-site set (muted by `clean`). Custom targets via `quotesFile`.
- Reaction pacing keys: `reactionCooldown` (2700 s per site), `reactionGap` (600 s global), `0` disables. IPC `react <text>` forces one.
- New `slappedPeek` quote pool: short yelps for mid-peek slaps.
- Voice clone cache capped at `voiceCacheMb` (500 MB default, LRU, `0` = uncapped).
- Fixed: big/peeking Clippy was nearly unslappable; a slapped peek flashed a bubble ghost at the bar; `warm-voice` crashed on the reactions map (book prewarm was silently dead).
