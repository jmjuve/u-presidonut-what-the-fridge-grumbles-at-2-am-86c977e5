// What the Fridge Grumbles at 2 AM
// Judge rubric, most important first:
//  1. A one-line complaint from a refrigerator at 2 AM, in its own voice
//  2. Lands as a joke with a punchline in one pass
//  3. Sounds like the fridge itself: cold, put upon, counting what it keeps
//  4. Specific and fresh, over stock snacks / diets / left-open lines
//  5. Quick, every word earning its place
// Each draft is scored 0-5 per criterion (weighted in `total` below).

type Draft = {
  line: string;
  fridge: number;   // criterion 1
  punch: number;    // criterion 2
  voice: number;    // criterion 3
  fresh: number;    // criterion 4
  tight: number;    // criterion 5
  note: string;
};

const drafts: Draft[] = [
  {
    line: "2 a.m. again: one egg, expired yogurt, and you staring like hope is an ingredient I forgot to chill.",
    fridge: 5, punch: 5, voice: 5, fresh: 5, tight: 5,
    note: "Cold inventory, then hope-as-ingredient; the chill pun is fridge-only",
  },
  {
    line: "It's 2 a.m. and you're staring again — I preserve leftovers, not hope, and the yogurt expired in March.",
    fridge: 5, punch: 5, voice: 5, fresh: 5, tight: 4,
    note: "Preserve-not-hope turn plus a dated yogurt grudge",
  },
  {
    line: "I hum all night keeping your cheese alive, and at 2 a.m. you repay me by breathing warm air into my face.",
    fridge: 5, punch: 4, voice: 5, fresh: 5, tight: 4,
    note: "Warm-breath grievance only a fridge would hold; longer setup",
  },
  {
    line: "I'm not empty, I'm curating: one lemon half, mystery sauce, and a yogurt older than your last relationship.",
    fridge: 4, punch: 5, voice: 5, fresh: 5, tight: 4,
    note: "Curating is a great fridge defense; 2 a.m. is implied, not stated",
  },
  {
    line: "At 2 a.m. you don't want food, you want me to absolve the leftover cake. I keep it cold, not secret.",
    fridge: 5, punch: 4, voice: 5, fresh: 5, tight: 4,
    note: "Cold-not-secret is sharp; cake leans toward the stock diet angle",
  },
  {
    line: "Third visit tonight, same shelves: I can keep your leftovers cold, but I cannot keep reheating your hope.",
    fridge: 5, punch: 4, voice: 5, fresh: 4, tight: 4,
    note: "Counting visits is pure fridge; reheating is the oven's job, slight blur",
  },
  {
    line: "You stand in my light at 2 a.m. like I'm a drive-thru, then order the same cold pizza.",
    fridge: 5, punch: 4, voice: 4, fresh: 4, tight: 5,
    note: "Door-light image is exact; cold pizza is a familiar snack beat",
  },
  {
    line: "Again? I keep your leftovers cold and your secrets colder, and you only visit when you're desperate.",
    fridge: 4, punch: 4, voice: 5, fresh: 4, tight: 5,
    note: "Cold/colder pairing works; no specific shelf inventory",
  },
  {
    line: "2 a.m.: you want a snack, I want a door seal that works, and the leftover soup wants out of this.",
    fridge: 5, punch: 3, voice: 5, fresh: 4, tight: 4,
    note: "Door-seal grudge is specific; three-way list dilutes the punch",
  },
  {
    line: "Close me, please — the pickles have seen enough of you at 2 a.m. to testify.",
    fridge: 5, punch: 4, voice: 4, fresh: 3, tight: 5,
    note: "Testifying pickles are fun; witness joke is a known shape",
  },
];

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// Weighted to the judge's order: fridge-at-2am and punchline first,
// voice next, then freshness and tightness.
function total(d: Draft): number {
  return d.fridge * 3 + d.punch * 3 + d.voice * 2 + d.fresh + d.tight;
}

function gateOk(line: string): boolean {
  const chars = [...line].length;
  return chars >= 1 && chars <= 139 && !line.includes("\n") && line.trim().length > 0;
}

const ranked = [...drafts]
  .filter((d) => gateOk(d.line))
  .sort((a, b) => total(b) - total(a) || [...a.line].length - [...b.line].length);

console.log("Ranked drafts (score / chars / line):");
for (const [i, d] of ranked.entries()) {
  console.log(`${i + 1}. ${total(d)} / ${[...d.line].length} / ${d.line}  — ${d.note}`);
}

const winner = ranked[0];
if (!winner || !gateOk(winner.line)) {
  throw new Error("No draft passed the 1-139 char one-line gate");
}

const payload = winner.line + "\n";

// Primary gate target.
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", payload, "utf8");
  chmodSync("/output/entry.txt", 0o644);
  console.log("Wrote /output/entry.txt");
} catch (err) {
  console.log(`Could not write /output/entry.txt locally: ${(err as Error).message}`);
}

// Guarded local copy for inspection.
try {
  mkdirSync("out", { recursive: true });
  writeFileSync("out/entry.txt", payload, "utf8");
  chmodSync("out/entry.txt", 0o644);
  console.log("Wrote out/entry.txt");
} catch (err) {
  console.log(`Could not write out/entry.txt: ${(err as Error).message}`);
}

console.log(`Winner (${[...winner.line].length} chars): ${winner.line}`);
