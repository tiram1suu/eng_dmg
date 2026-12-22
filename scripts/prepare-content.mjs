import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

const root = process.cwd();
const contentDir = path.join(root, "content");
const assetsDir = path.join(contentDir, "assets");
const sourceUrl = "https://raw.githubusercontent.com/tiram1suu/eng_d/main/index.html";

await fs.mkdir(assetsDir, { recursive: true });
const response = await fetch(sourceUrl);
if (!response.ok) throw new Error("Could not download course site: " + response.status);
let html = await response.text();

const imageUrls = [...new Set([...html.matchAll(/<img\\b[^>]*\\bsrc=["'](https?:\\/\\/[^"']+)["'][^>]*>/gi)].map(m => m[1]))];
let downloaded = 0;
for (const url of imageUrls) {
  try {
    const res = await fetch(url, { headers: { "User-Agent": "DesignUniversityDesktop/1.0" } });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const bytes = Buffer.from(await res.arrayBuffer());
    if (bytes.length > 15 * 1024 * 1024) throw new Error("image too large");
    const extFromType = (res.headers.get("content-type") || "").split("/")[1]?.split(";")[0];
    const ext = ({ jpeg:"jpg", "svg+xml":"svg" })[extFromType] || extFromType || path.extname(new URL(url).pathname).slice(1) || "img";
    const name = crypto.createHash("sha256").update(url).digest("hex").slice(0, 16) + "." + ext;
    await fs.writeFile(path.join(assetsDir, name), bytes);
    html = html.split(url).join("assets/" + name);
    downloaded++;
  } catch (error) {
    console.warn("Image could not be bundled:", url, error.message);
  }
}
await fs.writeFile(path.join(contentDir, "index.html"), html, "utf8");
console.log("Course page prepared. Bundled " + downloaded + "/" + imageUrls.length + " images.");
