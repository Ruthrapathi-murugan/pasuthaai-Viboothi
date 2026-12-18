// Windows Smart App Control can block Next.js's native compiler (next-swc .node file).
// Next.js then falls back to the WebAssembly compiler, which it looks for in
// node_modules/next/wasm/@next/swc-wasm-nodejs. This copies the installed package there.
import fs from "node:fs";
import path from "node:path";

const from = path.join("node_modules", "@next", "swc-wasm-nodejs");
const to = path.join("node_modules", "next", "wasm", "@next", "swc-wasm-nodejs");

if (!fs.existsSync(from)) {
  console.log("[setup-swc-wasm] @next/swc-wasm-nodejs not installed, skipping");
  process.exit(0);
}
fs.mkdirSync(to, { recursive: true });
for (const f of fs.readdirSync(from)) fs.copyFileSync(path.join(from, f), path.join(to, f));
console.log("[setup-swc-wasm] WebAssembly compiler ready");
