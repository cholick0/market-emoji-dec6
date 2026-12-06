// One emoji for the market today (6 December 2026).
// BTC fell from ~$59k (3 Dec) to a $40.8k flush low (5 Dec) with record
// liquidations and an AI-stock rout into the weekend: free fall, and
// everyone still long is hoping the parachute opens before Monday.
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = "🪂\n";

// Gate self-check: exactly one emoji grapheme, within the 280-char cap.
const graphemes = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(entry.trim())];
if (graphemes.length !== 1) throw new Error(`expected exactly one emoji, got ${graphemes.length}`);
if ([...entry].length > 280) throw new Error("entry over 280 characters");

writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
