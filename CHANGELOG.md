# Changelog

## Unreleased
- Electron 44.7.1 → 44.9.1 (Dependabot PR #2). The next release will ship it; v1.0.0 apps are unchanged.
- CI and releases: the release build no longer restores a dependency cache saved by an earlier run (`npm ci` installs from `package-lock.json`), and every job has a 10-minute time limit (`timeout-minutes`) instead of GitHub's 6-hour default. The game is unchanged.
- `npm run check` finds `<script>` tags in any case and spacing (CodeQL `js/bad-tag-filter`) and requires exactly one plain inline script, so a second one can't go unchecked. The game is unchanged.

## 1.0.0 — 2026-10-28
- First version: an original top-down RC truck racer with 4 tracks, 3 AI rivals, 3 modes (Ridgeline Cup, Single Race, Time Trial) and 3 difficulty levels.
- Hazards and features: oil slicks, stray bouncing wheels, boost pads, ramps over mud pits, nitro pickups and wrong-way detection.
- Audio: procedural chiptune music (race and menu themes), sound effects, an engine and skid sound, and a text-to-speech announcer with on-screen captions.
- Scoreboard saved between sessions: top 5 races and laps per track with initials, cup results and career stats.
- Desktop apps: an Electron 44.7.1 wrapper with a universal macOS `.dmg` (ad-hoc signed) and a Windows x64 `.zip`. The apps include their fonts and run offline.
