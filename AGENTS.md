# fake-filler

Fake Filler is a single-file userscript. It fills every visible form field on
a page with plausible dummy data. Trigger it with Ctrl+Shift+F or the
userscript menu entry "Fill forms with fake data".

It is a child repo of the `chirag127/userscripts` collection. Its canonical
artifact is `fake-filler.user.js` on `main`, which the collection catalog
links to.

## Layout

- `fake-filler.user.js`: the whole script (metadata block plus one IIFE).
- `okf/`: knowledge notes. Start at [okf/index.md](okf/index.md).
- `README.md`: user-facing install and usage notes.
- `LICENSE`: MIT.

## Commands

There is no `package.json`, build step, test suite or linter config.

Syntax check (the only automated check):

```sh
node --check fake-filler.user.js && echo OK
```

Verification test (radio-group counting):

```sh
node test-radio-count.js
```

Healthy output:

```text
OK
PASS: radios counted once per name-group -> 3 fields (buggy would be 9)
```

Manual test: install the raw file in Tampermonkey, Violentmonkey or
ScriptCat. Open a page with a form and press Ctrl+Shift+F. Healthy result:
fields fill and a toast reads `Fake Filler: filled N fields`.

## Constraints

- Keep it one file with no dependencies, no network access and no storage.
  Grant only `GM_registerMenuCommand` unless a feature needs more.
- Bump `@version` in the metadata block on every behavior change. Keep
  `@updateURL` and `@downloadURL` pointing at the raw file on `main`.
- Entry points stay explicit: the hotkey and the menu command. Do not add
  floating launchers or unsolicited panels. The toast appears only after
  the user triggers a fill.
- The hotkey must stay ignored while focus is in a form control or
  contenteditable element.
- Set values through the native prototype setter and fire `input` and
  `change` events, so framework-bound forms see them.
- Use reserved test domains (example.com and similar) for generated emails
  and URLs.
- Commit here first and push to `main`. The collection repo updates its
  gitlink afterwards.

## Knowledge

Architecture, commands and design decisions live in
[okf/index.md](okf/index.md) (OKF v0.3). Update those notes in place when
behavior changes.
