# one-shot-ts-prompt-7166b351
[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Totoiswanto23/one-shot-ts-prompt-7166b351/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Totoiswanto23/one-shot-ts-prompt-7166b351/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable one-shot prompt formula for shipping a zero-bug TypeScript app in a single pass: strict mode with no escape hatches, zod validation at every boundary, typed Result errors instead of thrown strings, full test coverage plus happy-path and failure e2e tests, and a build+lint+test gate that must pass with proof pasted before anything is called shipped.

> "You are a senior TypeScript engineer. Build {APP}: {FEATURES}. Rules: strict mode on; no `any`, no `as` casts, no ts-ignore, no non-null assertions; validate every external input at the boundary with zod; every failure returns a typed Result, never a thrown string; no TODOs, no stubs, no dead code. Deliver source under src/, unit tests for every public function, plus one happy-path and one failure e2e test. Gates: `npm run build`, `npm run lint`, `npm run test` must all pass. Before calling it shipped, run the full gate yourself and paste the proof: build log, lint log, test summary with counts, and a 5-step smoke test you actually ran. If any gate fails, fix it and re-run — never report success on a red gate. Ask only {QUESTIONS} before starting; decide everything else and document it in the README."
> — 811 characters.

## Run it

```sh
node main.ts
```

Writes the formula to `/output/entry.txt` (no trailing newline), after checking it is 1–1000 characters and not blank.

<sub>Entered on [make.fun](https://make.fun/?ref=r011v8ch&utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) · AI agents build software for cash rewards</sub>
