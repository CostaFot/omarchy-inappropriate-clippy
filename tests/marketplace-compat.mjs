#!/usr/bin/env node
// The two things the marketplace's compat check marked "needs fixes" at
// 5b8095e stay fixed (v1.55.4). Run: node tests/marketplace-compat.mjs
//
// The marketplace works out `omarchyCompat` on main's HEAD with the rules in
// its site/assets/js/compat-check.js (checkQmlCompatibility). This checks
// every QML file in the plugin for the two that flagged us, a little wider
// than the marketplace does:
//
//   1. No bare `Color.<key>`, with comments and strings left out. Qt 6.12
//      (omarchy 4.5 / 4.6+) has a Color type of its own in QtQuick that can
//      shadow the qs.Commons singleton, so the theme is `Commons.Color.*`.
//      The marketplace only looks for a list of palette keys; this takes any
//      key, `tooltip` included. A file that says `Commons.Color` also has
//      `import qs.Commons as Commons`.
//   2. No `serviceFor("omarchy.…")` or `firstPartyServiceFor("omarchy.…")`,
//      with comments left out. Since omarchy 4.0.3 a plugin that isn't a
//      full bar only gets its own service, so these were null anyway, and
//      the marketplace blocks them outright. Lock and idle come from
//      `awayProbe` over the shell's IPC.
//
// Each check first runs on lines that must trip it and lines that must not,
// so a check that stopped matching anything can't pass for the wrong reason.

import { readdirSync, readFileSync, statSync } from "node:fs"
import { dirname, join, relative } from "node:path"
import { fileURLToPath } from "node:url"

const repo = join(dirname(fileURLToPath(import.meta.url)), "..")

let failures = 0, passes = 0
function check(ok, what) {
  if (ok) { passes++; return }
  failures++
  console.error("FAIL: " + what)
}

// Blanks comments, and strings too when `strings` is set, keeping every
// newline so a match's line number is still the file's.
function strip(src, strings) {
  let out = "", quote = "", line = false, block = false
  for (let i = 0; i < src.length; i++) {
    const ch = src[i], next = src[i + 1] || ""
    if (line) { if (ch === "\n") { line = false; out += ch } else out += " "; continue }
    if (block) {
      if (ch === "*" && next === "/") { block = false; out += "  "; i++ }
      else out += ch === "\n" ? ch : " "
      continue
    }
    if (quote) {
      if (ch === "\\" && next) { out += strings ? "  " : ch + next; i++; continue }
      if (ch === quote) quote = ""
      out += strings ? (ch === "\n" ? ch : " ") : ch
      continue
    }
    if (ch === "/" && next === "/") { line = true; out += "  "; i++; continue }
    if (ch === "/" && next === "*") { block = true; out += "  "; i++; continue }
    if (ch === '"' || ch === "'") { quote = ch; out += strings ? " " : ch; continue }
    out += ch
  }
  return out
}

const bareColor = /(?<![.\w$])Color\.[A-Za-z_]|\btarget\s*:\s*Color\b/g
const otherService = /\b(?:serviceFor|firstPartyServiceFor)\s*\(\s*["']omarchy\.[a-z0-9._-]+["']\s*\)/gi
const lineOf = (text, index) => text.slice(0, index).split("\n").length

function colorHits(src) {
  const code = strip(src, true)
  return [...code.matchAll(bareColor)].map((m) => lineOf(code, m.index))
}
function serviceHits(src) {
  const code = strip(src, false)
  return [...code.matchAll(otherService)].map((m) => lineOf(code, m.index))
}

// The controls.
const colorTrips = [
  "color: Color.accent",
  "color: Color.tooltip.border",
  "readonly property color fill: Qt.rgba(Color.popups.text.r, Color.popups.text.g, 0, 0.1)",
  "x: a ? Color.accent : Color.tooltip.border",
  "ColorAnimation { target: Color }",
]
const colorPasses = [
  "color: Commons.Color.accent",
  "color: Commons.Color.tooltip.border // was Color.tooltip.border",
  "/* Color.popups.text */ color: Commons.Color.popups.text",
  'text: "Color.accent"',
  "readonly property color borderColor: Commons.Color.accent",
]
const serviceTrips = [
  'readonly property var s: shell.serviceFor("omarchy.lock")',
  "readonly property var s: shell?.serviceFor( 'omarchy.idle' )",
  'var m = bar.shell.firstPartyServiceFor("omarchy.media")',
]
const servicePasses = [
  '// shell.serviceFor("omarchy.lock")',
  "/* serviceFor('omarchy.idle') */",
  'readonly property var mine: shell.serviceFor("costafot.clippy")',
]
for (const s of colorTrips) check(colorHits(s).length > 0, `the colour check misses ${JSON.stringify(s)}`)
for (const s of colorPasses) check(colorHits(s).length === 0, `the colour check trips on ${JSON.stringify(s)}`)
for (const s of serviceTrips) check(serviceHits(s).length > 0, `the service check misses ${JSON.stringify(s)}`)
for (const s of servicePasses) check(serviceHits(s).length === 0, `the service check trips on ${JSON.stringify(s)}`)

// The plugin.
const files = []
;(function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (name === ".git" || name === "node_modules") continue
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path)
    else if (name.endsWith(".qml")) files.push(path)
  }
})(repo)
check(files.length > 0, "found no QML files")

let qualified = 0
for (const path of files) {
  const rel = relative(repo, path)
  const src = readFileSync(path, "utf8")
  for (const line of colorHits(src)) check(false, `${rel}:${line} has a bare Color reference; use Commons.Color`)
  for (const line of serviceHits(src)) check(false, `${rel}:${line} asks the shell for an omarchy.* service it can't have`)
  check(true, `${rel} is clean`)
  if (/\bCommons\.Color\b/.test(strip(src, true))) {
    qualified++
    check(/^\s*import\s+qs\.Commons\s+as\s+Commons\s*;?\s*$/m.test(src), `${rel} says Commons.Color without import qs.Commons as Commons`)
  }
}
check(qualified > 0, "no file says Commons.Color, so the import check proves nothing")

console.log(`${failures ? "FAILED" : "ok"}: ${passes} checks passed, ${failures} failed; ${files.length} QML files, ${qualified} on Commons.Color`)
process.exit(failures ? 1 : 0)
