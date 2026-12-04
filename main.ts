import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "Next week an AI agent will buy $100 million of Bitcoin, sell it four seconds later for a $9 profit, and call the whole thing autonomous finance.";

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line must be 1-280 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
