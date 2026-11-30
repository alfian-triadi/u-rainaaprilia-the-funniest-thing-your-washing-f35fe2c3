// The Funniest Thing Your Washing Machine Would Say
// make.fun competition: u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
// Writes one short first-person line in the washing machine's voice to /output/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I swallowed your phone, drowned your AirPods, spun your dignity at 1,400 RPM \u2014 and the dryer still gets the credit for the warm towels.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters (plus trailing newline) to ${outPath}`);
