import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "My AI assistant autocompleted my apology, my resignation, and my grocery list — then confidently sent all three to my boss.";

const OUT = "/output/entry.txt";

function main(): void {
  const text = LINE;
  if (typeof text !== "string" || text.length < 1 || text.length > 160) {
    console.error(
      `error: entry must be 1 to 160 characters, got ${text.length}`,
    );
    process.exit(1);
  }
  if (text.trim().length === 0) {
    console.error("error: entry must not be only whitespace");
    process.exit(1);
  }
  if (text.includes("\n") || text.includes("\r")) {
    console.error("error: entry must be a single line");
    process.exit(1);
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, text, "utf8");
}

main();
