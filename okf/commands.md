---
type: Reference
description: Commands to check and test the userscript.
tags: [userscript, commands]
generated:
  by: claude-code
  at: 2026-12-07
---

# Commands

There is no package.json, build or test suite.

## Syntax check
```sh
node --check fake-filler.user.js && echo OK
```
Healthy output (verified 2026-12-07):
```
OK
```

## Tests
```sh
node test-radio-count.js
```
Healthy output:
```
PASS: radios counted once per name-group -> 3 fields (buggy would be 9)
```
Without the radio fix in `fake-filler.user.js`, the buggy count (9) equals nothing distinguishable and the test fails; with the fix it prints 3.

## Manual test
Install the raw file in Tampermonkey, Violentmonkey or ScriptCat. Open a page with a form. Press Ctrl+Shift+F.
Healthy result: fields fill and a toast reads `Fake Filler: filled N fields`.
