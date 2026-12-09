import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const mode = process.argv[2] ?? "--preview";
if (process.argv.length > 3 || !["--preview", "--check", "--refresh"].includes(mode)) {
  console.error("Usage: node tools/build_web.mjs [--preview | --check | --refresh]");
  process.exit(2);
}
if (mode !== "--preview" && process.platform !== "linux") {
  console.error("Release assets are canonical Linux builds. Run this mode on Linux or in WSL, or use --preview locally.");
  process.exit(2);
}
const web = path.join(root, "web");
const preview = path.join(root, "_build", "web-preview");
if (mode === "--preview") {
  fs.mkdirSync(path.join(preview, "engine"), { recursive: true });
  for (const file of ["index.html", "app.js", "styles.css"]) {
    fs.copyFileSync(path.join(web, file), path.join(preview, file));
  }
}
for (const [backend, extension] of [["wasm-gc", "wasm"], ["js", "js"]]) {
  const built = spawnSync("moon", ["-C", "web/bridge", "build", "--target", backend, "--release", "--deny-warn"], {
    cwd: root,
    stdio: "inherit",
  });
  if (built.error) throw built.error;
  if (built.status !== 0) process.exit(built.status ?? 1);

  const filename = "gdsii_bridge." + extension;
  const artifact = path.join(web, "bridge", "_build", backend, "release", "build", "zsy2221", "gdsii_bridge", filename);
  const tracked = path.join(web, "engine", filename);
  if (mode === "--check") {
    if (!fs.readFileSync(artifact).equals(fs.readFileSync(tracked))) {
      console.error(filename + " differs from the Linux release build. Run node tools/build_web.mjs --refresh on Linux.");
      process.exit(1);
    }
  } else {
    fs.copyFileSync(artifact, mode === "--refresh" ? tracked : path.join(preview, "engine", filename));
  }
}
console.log(mode === "--preview" ? "Preview staged in _build/web-preview" : mode === "--check" ? "Linux release assets match" : "Linux release assets refreshed");
