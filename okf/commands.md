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

## Manual test
Install the raw file in Tampermonkey, Violentmonkey or ScriptCat. Open a page with a form. Press Ctrl+Shift+F.
Healthy result: fields fill and a toast reads `Fake Filler: filled N fields`.
