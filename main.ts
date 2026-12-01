import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "My AI assistant autocompleted my apology, my resignation, and my grocery list — then confidently sent all three to my boss.";

const OUT = "/output/entry.txt";
const MAX_CHARS = 160;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

/** A one-line tech roast must be a single non-blank line, 1–160 chars,
 *  with no surrounding whitespace (the entry is graded byte-exact). */
function validate(line: unknown): string {
  if (typeof line !== "string") {
    fail("entry must be a string");
  }
  if (line.length < 1 || line.length > MAX_CHARS) {
    fail(`entry must be 1 to ${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    fail("entry must not be only whitespace");
  }
  if (line !== line.trim()) {
    fail("entry must not have leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("entry must be a single line");
  }
  return line;
}

function describe(line: string): string {
  return `${line.length} characters, ${Buffer.byteLength(line, "utf8")} bytes`;
}

function main(): void {
  const text = validate(LINE);
  if (process.argv.includes("--verify")) {
    console.log(`valid: ${describe(text)}`);
    console.log(text);
    return;
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, text, "utf8");
  console.log(`wrote ${OUT} (${describe(text)})`);
}

main();
