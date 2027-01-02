import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL(".",import.meta.url)));
const files = {};
for (const [name, type] of Object.entries({
  "index.html": "text/html", "style.css": "text/css",
  "script.js": "text/javascript", "GRAPHIC-SYNTAX.md": "text/markdown"
})) {
  files["/design-guide/" + name] = [type, readFileSync("../" + name, "utf8")];
}
mkdirSync("dist", {recursive:true});
writeFileSync("dist/worker.mjs", "const files = " + JSON.stringify(files) + ";\n" + readFileSync("handler.mjs","utf8"), {mode:0o600});

const output = "dist/public/design-guide/anatomy";
mkdirSync(output, {recursive:true});
for (const name of ["01-Home.png","02-Works.png","03-About.png","04-Project-detail.png"]) {
  writeFileSync(output + "/" + name, readFileSync("../anatomy/" + name));
}
