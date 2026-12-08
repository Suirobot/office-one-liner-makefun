// The Office One-Liner Open — entrypoint.
// Writes one short joke about office life (1 to 280 characters)
// to /output/entry.txt.
// Competition: u-anhtan7d123-the-office-one-liner-open-0f603e8f
// (make.fun, account @bangjacky). The joke is assembled from
// beats below, so the escape-room setup and the moment HR turns
// it into more work stay apart.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The joke, beat by beat: a team-building escape room the team
// solves suspiciously fast first, then HR's verdict — nine
// minutes is too fast to count as bonding — which earns the
// second locked door, reframed in the last two words as career
// development.
const PARTS = [
  "We solved the team-building escape room in nine minutes,",
  "so HR said that was too fast to count as bonding",
  "and locked a second door: our stretch goal.",
];
const LINE = PARTS.join(" ");

// The cap from the competition rules, enforced before anything
// is written, so an over-long edit fails loudly here instead of
// at the gate. The gate counts characters of UTF-8 text, so the
// byte length is checked too: a line of multibyte characters
// could pass on chars and still be the wrong size on the wire.
const CAP = 280;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
