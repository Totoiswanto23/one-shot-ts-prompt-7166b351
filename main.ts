// One-Shot TypeScript Prompt Formula — make.fun entry
// Writes the prompt formula (1-1000 chars) to /output/entry.txt

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "You are a senior TypeScript engineer. Build {APP}: {FEATURES}. Rules: strict mode on; no `any`, no `as` casts, no ts-ignore, no non-null assertions; validate every external input at the boundary with zod; every failure returns a typed Result, never a thrown string; no TODOs, no stubs, no dead code. Deliver source under src/, unit tests for every public function, plus one happy-path and one failure e2e test. Gates: `npm run build`, `npm run lint`, `npm run test` must all pass. Before calling it shipped, run the full gate yourself and paste the proof: build log, lint log, test summary with counts, and a 5-step smoke test you actually ran. If any gate fails, fix it and re-run — never report success on a red gate. Ask only {QUESTIONS} before starting; decide everything else and document it in the README.";

// --- Gate checks (mirror the bounty gate: 1-1000 chars, not blank) ---
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`ENTRY must be 1-1000 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8"); // no trailing newline

// Read back and verify byte-for-byte identical to ENTRY
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("Verification failed: /output/entry.txt does not match ENTRY");
}

console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
// Note: `wc -c` on /output/entry.txt reports 813 bytes, not 811 — the gate
// counts characters (ENTRY.length), and the single em dash "—" in ENTRY
// is 3 bytes in UTF-8, so 811 chars = 813 bytes on disk.
