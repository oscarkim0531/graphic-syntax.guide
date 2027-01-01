import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL(".",import.meta.url)));
const files = {};
for (const [name, type] of Object.entries({
  "index.html": "text/html", "style.css": "text/css",
  "script.js": "text/javascript", "GRAPHIC-SYNTAX.md": "text/markdown"
})) {
  files["/secure/design-guide/" + name] = [type, readFileSync("../" + name, "utf8")];
}
mkdirSync("dist", {recursive:true});
writeFileSync("dist/worker.mjs", "const files = " + JSON.stringify(files) + ";\n" + readFileSync("handler.mjs","utf8"), {mode:0o600});
