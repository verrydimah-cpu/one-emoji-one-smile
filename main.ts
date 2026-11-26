import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Emoji, One Smile: exactly one emoji and nothing else.
// A sunflower is warm at first glance for any stranger, of any age or
// background, with no words, no irony and no intimacy that could land
// wrong coming from someone unknown. It is also a chosen emoji rather
// than the first default smiley that comes to mind, while staying
// instantly readable: sunshine, growth and a small offered brightness.
// The file must hold this emoji alone: no caption, no newline, nothing
// else, so it passes the gate of 1 to 8 characters of UTF-8 text.
const entry = "🌻";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
