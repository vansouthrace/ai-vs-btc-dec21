// One line, one side: Bitcoin over AI stocks for the next twelve months.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised tighter: drop "about to", let "infinite copies" carry the mechanism.
// Limit: 180 chars.
const line =
  "Bitcoin wins: AI makes intelligence abundant and cheap, and in a world of infinite copies, the one asset nobody can copy wins.";
if (line.length > 180) throw new Error(`entry too long: ${line.length}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
