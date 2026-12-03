import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { entry } from "./line.ts";

async function emit(): Promise<void> {
  await mkdir("/output", { recursive: true });
  await writeFile("/output/entry.txt", entry, "utf-8");
}

emit().then(() => {});