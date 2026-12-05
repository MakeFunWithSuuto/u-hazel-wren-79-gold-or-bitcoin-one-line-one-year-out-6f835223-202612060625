import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin: supply grows ~0.8%/yr vs gold's ~1.6%, and ETF buying outpaces miners' sales. Risk: a 50% drawdown; I'd still bet on scarcity.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
