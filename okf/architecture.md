---
type: Architecture
description: Structure and data flow of fake-filler.user.js.
tags: [userscript, architecture, forms]
generated:
  by: claude-code
  at: 2026-12-07
---

# Architecture

The script is one file, `fake-filler.user.js`, wrapped in an IIFE.
It matches `*://*/*`, runs at `document-idle`, and grants only `GM_registerMenuCommand`.

## Flow
1. A `keydown` listener catches Ctrl+Shift+F. It returns early if focus is in a form control or contenteditable.
2. The menu command "Fill forms with fake data" calls the same `fillAll()`.
3. `fillAll()` runs `fillOne()` on every `input, textarea, select`. Errors per field are swallowed.
4. Radios are grouped by `name`. One radio per group is checked, and each radio group contributes exactly one to the filled count (no double counting).
5. `toast()` shows the filled count for 2 seconds.

## Field logic
- `fillOne()` skips disabled, readonly and invisible (`offsetParent === null`) fields.
- It skips hidden, submit, button, reset, file and image inputs.
- Typed inputs (email, tel, url, number, range, date family, color, password) get type-specific values.
- Number and range respect `min` and `max` (defaults 0 and 100).
- Checkboxes are checked with 50% chance. They count as filled either way.
- Other text inputs use `textValue()`. It matches a hint built from name, id, autocomplete, placeholder and aria-label.
- `setValue()` uses the native prototype value setter, then fires `input` and `change` events.
