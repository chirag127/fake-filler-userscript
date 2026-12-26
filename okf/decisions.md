---
type: Reference
description: Design decisions evident in the fake-filler code.
tags: [userscript, decisions]
generated:
  by: claude-code
  at: 2026-12-07
---

# Decisions

- Native value setter plus `input`/`change` events, so React, Vue and Angular see the new value.
- Radios are handled per name-group in `fillAll()` to keep groups mutually exclusive.
- Radios return `false` from `fillOne()` so each radio name-group contributes exactly one to the filled count (no double counting).
- The hotkey is ignored while typing, so Ctrl+Shift+F in a field is not hijacked.
- No network access and no storage. Only `GM_registerMenuCommand` is granted.
- Data comes from small built-in lists and reserved test domains such as example.com.
- Per-field errors are caught and skipped so one bad field does not stop the fill.
