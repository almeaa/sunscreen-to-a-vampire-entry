import * as fs from "node:fs/promises";
import { join } from "node:path";
import { entry } from "./line.ts";

(async () => {
  await fs.mkdir("/output", { recursive: true });
  await fs.writeFile("/output/entry.txt", entry, "utf-8");
})();