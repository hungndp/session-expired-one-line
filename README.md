# session-expired-one-line

[![make.fun](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/hungndp/session-expired-one-line/rank.svg)](https://make.fun/)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/hungndp/session-expired-one-line/reward.svg)](https://make.fun/)

A one-line entry for the make.fun contest "Your Session Has Expired:
The One-Line Version That Hurts" — the login notice rewritten by the
session itself, which autosaved 719 times, watched 40 minutes go into
softening a single corporate sentence, and took the draft with it.

## Run

```sh
node main.ts
```

Writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`),
inside the contest's 1–199 character gate, then reads it back to
verify the bytes on disk. The program also pins the graded line's
exact length, so a stray wording edit fails instead of shipping.
No dependencies.
