// Next on Windows writes "__next.a/b/__PAGE__.txt" where the browser requests "__next.a.b.__PAGE__.txt".
// No-op on Linux/macOS (e.g. Cloudflare's build), where the files are already flat.
import { copyFileSync, readdirSync, rmSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";

for (const e of readdirSync("out", { recursive: true, withFileTypes: true })) {
  if (!e.isDirectory() || !e.name.startsWith("__next.")) continue;
  const dir = join(e.parentPath, e.name);
  for (const f of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (!f.isFile()) continue;
    const file = join(f.parentPath, f.name);
    copyFileSync(file, join(dirname(dir), relative(dirname(dir), file).split(sep).join(".")));
  }
  rmSync(dir, { recursive: true });
}
