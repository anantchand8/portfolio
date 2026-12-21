// Build step for Vercel: copies the site into dist/ and minifies HTML, CSS and JS.
// Your source files stay readable; only the deployed copy is minified.
import { promises as fs } from "node:fs";
import path from "node:path";
import { transform } from "esbuild";
import { minify as minifyHtml } from "html-minifier-terser";

const root = path.dirname(new URL(import.meta.url).pathname);
const out = path.join(root, "dist");
const skip = new Set(["dist", "node_modules", "tools", "build.mjs", ".git", ".vercel", "package.json", "package-lock.json", "vercel.json", "README.md"]);
let saved = 0;

async function walk(dir, rel = "") {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    if (!rel && skip.has(e.name)) continue;
    if (e.name.startsWith(".")) continue;
    const src = path.join(dir, e.name), r = path.join(rel, e.name), dst = path.join(out, r);
    if (e.isDirectory()) { await fs.mkdir(dst, { recursive: true }); await walk(src, r); continue; }
    const ext = path.extname(e.name).toLowerCase();
    if (ext === ".css" || ext === ".js" || ext === ".html") {
      const code = await fs.readFile(src, "utf8");
      let min = code;
      try {
        if (ext === ".css") min = (await transform(code, { loader: "css", minify: true })).code;
        else if (ext === ".js") min = (await transform(code, { loader: "js", minify: true, target: "es2017" })).code;
        else min = await minifyHtml(code, {
          collapseWhitespace: true, conservativeCollapse: true, removeComments: true,
          minifyCSS: true, minifyJS: true, keepClosingSlash: true, decodeEntities: false,
          removeRedundantAttributes: false, sortAttributes: false
        });
      } catch (err) { console.warn("Kept original (could not minify):", r, err.message); min = code; }
      saved += code.length - min.length;
      await fs.writeFile(dst, min);
    } else {
      await fs.copyFile(src, dst);
    }
  }
}

await fs.rm(out, { recursive: true, force: true });
await fs.mkdir(out, { recursive: true });
await walk(root);
console.log(`Built dist/ — minifying saved ${(saved / 1024).toFixed(1)} KB`);
