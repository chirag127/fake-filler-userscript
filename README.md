> Maintained in [chirag127/fake-filler-userscript](https://github.com/chirag127/fake-filler-userscript). [Install](https://raw.githubusercontent.com/chirag127/fake-filler-userscript/main/fake-filler.user.js) · [Catalog](https://userscripts.oriz.in/)

# fake-filler

[⭐ Star this Repo ⭐](https://github.com/chirag127/userscripts)

**Fake Filler**

## Install

[![Install](https://img.shields.io/badge/install-userscript-blue)](https://raw.githubusercontent.com/chirag127/fake-filler-userscript/main/fake-filler.user.js)

Open in Tampermonkey / Violentmonkey / ScriptCat; auto-updates via `@updateURL`.

Fills all fillable form fields on the current page with plausible dummy data.

## Trigger
- Hotkey: **Ctrl+Shift+F**
- Or the Tampermonkey menu entry "Fill forms with fake data".

## What it fills
Text/search/textarea, email, url, tel, number, range, date/time family, color,
password, checkboxes/radios (checked at random), and <select> (random non-empty
option). Fields are matched by input `type`, then by `name`/`id`/`autocomplete`
heuristics (email, name, phone, zip, city, etc.) so values look sensible.

## Notes
- Skips hidden, disabled, readonly, and submit/button/file/image inputs.
- Dispatches `input` + `change` events so React/Vue/Angular pick up the value.
- Purely local; no network, no data leaves the page.

## Hotkey guard
The hotkey does nothing while focus is in an input, textarea, select or
contenteditable element. Click the page background first.

## Run and test
There is no build step. To check syntax:

```sh
node --check fake-filler.user.js
```

A verification test covers radio-group counting (each name-group counts once):

```sh
node test-radio-count.js
```

Manual test: install the script, open any page with a form, press Ctrl+Shift+F.
A toast in the bottom-right corner reports how many fields were filled.

## Configuration
No settings. Name lists, word lists and domains are constants at the top of
`fake-filler.user.js`. Edit them to change the generated data.

## Project layout
- `fake-filler.user.js` - the whole userscript (metadata block plus one IIFE).
- `okf/` - knowledge notes (architecture, commands, decisions).
- `LICENSE` - MIT.

## License
MIT.
