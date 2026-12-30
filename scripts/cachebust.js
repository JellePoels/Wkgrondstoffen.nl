// Hangt een vingerafdruk aan CSS en scripts, zodat een terugkerende bezoeker
// nooit nieuwe HTML met oude opmaak of oude prijslogica te zien krijgt.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const merk = (pad) =>
  createHash("sha256").update(readFileSync(`_site${pad}`)).digest("hex").slice(0, 10);

for (const f of readdirSync("_site", { recursive: true })) {
  if (!f.endsWith(".html")) continue;
  const html = readFileSync(`_site/${f}`, "utf8");
  writeFileSync(
    `_site/${f}`,
    html.replace(/(href|src)="(\/assets\/(?:css|js)\/[^"?]+)"/g, (_, a, pad) => `${a}="${pad}?v=${merk(pad)}"`),
  );
}
