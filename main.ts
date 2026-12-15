import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I'm late because my Roomba unionized overnight, formed a picket line across the hallway, and refused to let me past until I agreed it gets Sundays off.";

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, entry + "\n", "utf8");
console.log(entry);
