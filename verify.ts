import { entry } from "./line.ts";
import { readFile } from "node:fs/promises";

const content = await readFile("/output/entry.txt", "utf-8");
const charCount = content.length;
const byteCount = Buffer.byteLength(content, "utf-8");

if (charCount < 1 || charCount > 199) {
  throw new Error(`Character count ${charCount} out of range 1..199`);
}
if (content.trim() === "") {
  throw new Error("Content is only whitespace");
}
if (content !== entry) {
  throw new Error("Content does not match imported entry");
}

console.log(`chars=${charCount} bytes=${byteCount}`);