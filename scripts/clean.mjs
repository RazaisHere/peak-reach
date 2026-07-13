import { rmSync } from "node:fs";
import { join } from "node:path";

const targets = [".next", "out"];

for (const target of targets) {
  rmSync(join(process.cwd(), target), { recursive: true, force: true });
  console.log(`Removed ${target}`);
}
