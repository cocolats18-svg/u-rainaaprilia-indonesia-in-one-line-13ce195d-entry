import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Stand barefoot on Bali's black-sand beach at dawn, a volcano steaming on the horizon and satay smoking on the grill beside you — book the flight, Indonesia is waiting.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
