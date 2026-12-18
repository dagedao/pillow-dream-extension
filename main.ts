// The pillow takes the stand. Its defense: paperwork.
// The dream applied for an extension; the snooze button approved it. Twice.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Your Honor, I only held his head still while his dream applied for a five-minute extension; the snooze button approved it twice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(text);
