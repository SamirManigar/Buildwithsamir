import { cpSync, mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";

const sourceDirectory = "dist/client";
const publicDirectory = "public";

mkdirSync(publicDirectory, { recursive: true });

for (const entry of readdirSync(sourceDirectory)) {
  cpSync(join(sourceDirectory, entry), join(publicDirectory, entry), {
    recursive: true,
    force: true,
  });
}
