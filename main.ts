import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I'm late because my Roomba unionized overnight, formed a picket line across the hallway, and refused to let me past until I agreed it gets Sundays off.";

if (entry.length > 200) throw new Error(`entry is ${entry.length} characters, over the 200 cap`);

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, entry + "\n", "utf8");
console.log(entry);
