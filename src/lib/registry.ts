import fs from "node:fs";
import path from "node:path";

const SRC_ROOT = path.join(process.cwd(), "src");

export function readSourceFile(relativePath: string): string {
  const normalized = relativePath.replace(/^src[\\/]/, "");
  const absolutePath = path.join(process.cwd(), "src", normalized);

  if (!absolutePath.startsWith(SRC_ROOT + path.sep)) {
    throw new Error(`Invalid source path: ${relativePath}`);
  }

  return fs
    .readFileSync(absolutePath, "utf8")
    .replace(/\r\n/g, "\n")
    .trimEnd();
}
