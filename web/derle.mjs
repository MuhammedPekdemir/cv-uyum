// React kaynağını, tasarımları ve yapay zekâ talimatını tek dosyada birleştirir: node web/derle.mjs
// cv-uyum.html elle düzenlenmez; değişiklik web/src/, CHATGPT-GEMINI.md ya da sablonlar/ içinde yapılır.
import { build } from "esbuild";
import { readFileSync, statSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const yol = ad => fileURLToPath(new URL(ad, import.meta.url)), oku = ad => readFileSync(yol(ad), "utf8").replaceAll("\r\n", "\n");
const TASARIMLAR = ["klasik", "modern", "minimal", "yaratici", "profesyonel", "zarif"];
const veri = { sablonlar: () => Object.fromEntries(TASARIMLAR.map(a => [a, oku(`../sablonlar/${a}.html`)])), talimat: () => oku("../CHATGPT-GEMINI.md") };
const { outputFiles } = await build({
  entryPoints: [yol("src/giris.jsx")], bundle: true, minify: true, write: false, format: "iife", target: "es2022", charset: "utf8", jsx: "automatic", define: { "process.env.NODE_ENV": '"production"' },
  plugins: [{ name: "veri", setup(b) {
    b.onResolve({ filter: /^(sablonlar|talimat)$/ }, a => ({ path: a.path, namespace: "veri" }));
    b.onLoad({ filter: /.*/, namespace: "veri" }, a => ({ contents: JSON.stringify(veri[a.path]()), loader: "json" }));
  } }],
});
const kod = outputFiles[0].text.replaceAll("<!--", "\\x3c!--").replace(/<\/(?=script)/gi, "<\\/");
const kabuk = oku("src/sayfa.html"); for (const im of ["/*__STIL__*/", "/*__KOD__*/"]) if (kabuk.split(im).length !== 2) throw new Error(`sayfa.html içinde ${im} bulunamadı`);
writeFileSync(yol("../cv-uyum.html"), kabuk.replace("/*__STIL__*/", () => "\n" + oku("src/stil.css")).replace("/*__KOD__*/", () => kod));
console.log(`cv-uyum.html: ${Math.round(statSync(yol("../cv-uyum.html")).size / 1024)} KB, ${TASARIMLAR.length} tasarım`);
