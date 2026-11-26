// Sorry, I Heard That Wrong — one line about mishearing something
// with consequences. make.fun entry for
// u-kiencx-sorry-i-heard-that-wrong-1858c729.
// Writes the line, one line, to /output/entry.txt.
//
// The line is funny because the mishearing is plausible and the
// stakes are high: "deploy on Friday" heard as "destroy on
// Friday". The speaker's only response — "I have questions" —
// is the understatement of someone who has already done the
// thing they misheard.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I heard that wrong. I thought it was 'deploy on Friday' — I now understand you said 'destroy on Friday' and I have questions.";

const LIMIT = 140;

if (line.length < 1 || line.length > LIMIT) {
  throw new Error(`line must be 1-${LIMIT} characters; got ${line.length}`);
}
if (line.trim().length === 0 || line.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote /output/entry.txt (${line.length} characters)`);
console.log(line);
