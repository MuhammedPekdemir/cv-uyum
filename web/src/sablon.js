// Şablon doldurma: CV verisinden tasarımlı HTML belgesi üretir
import SABLONLAR from "sablonlar";
import { doluKayit, maddeAyir } from "./veri.js";

export const INGILIZCE = { "Profesyonel Özet": "Professional Summary", "Profil": "Profile", "İş Deneyimi": "Work Experience", "Deneyim": "Experience", "Eğitim": "Education", "Projeler": "Projects", "Yetenekler": "Skills", "Sertifikalar": "Certifications", "Diller": "Languages", "Diğer": "Additional Information", "İletişim": "Contact", "Telefon": "Phone", "E-posta": "Email", "Konum": "Location" };
export const BOS = "\uE000"; // boş alan işareti; temizlikte kaldırılır
export const kac = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
export const aralik = k => [k.bas, k.bit].map(x => x.trim()).filter(Boolean).join(" – ");

export function cvVerisi(c) {
  const al = ad => c[ad].filter(doluKayit);
  return {
    ...c.kisi, ozet: c.ozet, foto: c.foto,
    baglanti: al("baglantilar"),
    deneyim: al("deneyim").map(k => ({ ...k, tarih: aralik(k), madde: maddeAyir(k.maddeler) })),
    egitim: al("egitim").map(k => ({ ...k, tarih: aralik(k) })),
    proje: al("projeler").map(k => ({ ...k, madde: maddeAyir(k.maddeler) })),
    yetenek_grubu: al("yetenekler"), dil: al("diller"), sertifika: al("sertifikalar"), diger: al("diger"),
  };
}
export const BOLUM_VERISI = { projeler: "proje", yetenekler: "yetenek_grubu", diller: "dil", sertifikalar: "sertifika" };

export const AYIRICI = /\{\{(\w+)\}\}((?:<[^>]+>|\s)*)[,·:]((?:<[^>]+>|\s)*)\{\{(\w+)\}\}/g;
export const ADRES = /(?:https?:\/\/)?(?:www\.)?(?:[a-z0-9-]+\.)+(?:com|org|net|io|dev|me|app|ai|co|info|tr)(?:\/[^\s<>()|,;·]*)?/g;
// Adres tireden satıra bölünürse PDF'ten bozuk okunur; yalnızca / sonrasında ya da @ önünde bölünsün
export function bagla(ad, s) {
  const a = (adres, href) => `<a href="${href}" style="color:inherit;text-decoration:none${Math.max(...adres.split(/[/@]/).map(x => x.length)) <= 28 ? ";white-space:nowrap" : ""}">${adres.replace(/\/(?=[^/])|(?=@)/g, "$&<wbr>")}</a>`;
  if (ad === "eposta") return /^[\w.+-]+@[\w.-]+$/.test(s) ? a(s, "mailto:" + s) : s;
  if (!["baglanti", "proje_detay", "madde", "deger"].includes(ad)) return s;
  return s.replace(ADRES, ham => {
    const son = ham.match(/[.:]*$/)[0], adres = son ? ham.slice(0, -son.length) : ham;
    return ad === "baglanti" || adres.includes("/") ? a(adres, adres.startsWith("http") ? adres : "https://" + adres) + son : ham;
  });
}

export function doldur(sablon, v) {
  const bosMu = ad => typeof v[ad] === "string" && !v[ad].trim();
  return sablon
    // "Şirket · Şehir", "Grup: liste" gibi çiftlerden biri boşsa ayırıcıyı koyma
    .replace(AYIRICI, (tam, a, x, y, b) => bosMu(a) || bosMu(b) ? `{{${a}}}${x}${y}{{${b}}}` : tam)
    .replace(/<!-- BOLUM:(\w+) -->([\s\S]*?)<!-- \/BOLUM:\1 -->/g, (_, ad, ic) => {
      const d = v[BOLUM_VERISI[ad] || ad];
      return (Array.isArray(d) ? d.length : d && d.trim()) ? ic : "";
    })
    .replace(/<!-- TEKRAR:(\w+) -->([\s\S]*?)<!-- \/TEKRAR:\1 -->/g, (_, ad, ic) => (v[ad] || []).map(k => doldur(ic, k).replaceAll("{{", "{\uE001{")).join(""))
    .replace(/\{\{(\w+)\}\}/g, (tam, ad) => typeof v[ad] === "string" ? (bagla(ad, kac(v[ad].trim())) || BOS) : tam)
    .replaceAll("{\uE001{", "{{"); // kullanıcının yazdığı {{...}} yeniden doldurulmasın
}

export function cvHtml(c) {
  let s = SABLONLAR[c.sablon];
  if (c.egitimOnce) {
    const blok = ad => (s.match(new RegExp(`<!-- BOLUM:${ad} -->[\\s\\S]*?<!-- /BOLUM:${ad} -->`)) || [""])[0];
    const one = [blok("egitim"), blok("projeler")];
    for (const b of one) s = s.replace(b, () => "");
    s = s.replace("<!-- BOLUM:deneyim -->", m => one.join("\n") + m);
  }
  if (c.dil === "en") s = s.replace(/(<h2>|<span class="etiket">)([^<]*)(?=<\/)/g, (tam, a, b) => a + (INGILIZCE[b.trim()] || b))
    .replace('<html lang="tr">', '<html lang="en">').replace(/<h1(?=[ >])/, '<h1 lang="tr"'); // Türkçe ad büyük harfe doğru çevrilsin
  const d = new DOMParser().parseFromString(doldur(s, cvVerisi(c)), "text/html");
  // Yorumları, boş alan işaretlerini ve boş kalan öğeleri temizle
  const gez = d.createTreeWalker(d.documentElement, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_COMMENT), dugumler = [];
  while (gez.nextNode()) dugumler.push(gez.currentNode);
  for (const n of dugumler) {
    if (n.nodeType === 8) { n.remove(); continue; }
    if (!n.data.includes(BOS)) continue;
    n.data = n.data.replaceAll(BOS, "");
    let o = n.parentElement;
    if (o.closest("head")) continue;
    const etiket = o.querySelector(":scope > .etiket");
    if (etiket && o.textContent.trim() === etiket.textContent.trim()) etiket.remove();
    while (o && o !== d.body && !o.textContent.trim() && !o.querySelector("img")) { const ust = o.parentElement; o.remove(); o = ust; }
  }
  d.querySelectorAll("ul").forEach(u => { if (!u.children.length) u.remove(); });
  d.querySelectorAll("p > br:first-child").forEach(b => { if (!b.previousSibling || !b.previousSibling.textContent.trim()) b.remove(); });
  d.querySelectorAll("section").forEach(b => { if (b.children.length === 1 && b.firstElementChild.tagName === "H2") b.remove(); });
  d.querySelectorAll(".govde").forEach(b => { if (!b.textContent.trim()) b.remove(); });
  d.querySelectorAll("[data-bos-ise-sil]").forEach(o => o.removeAttribute("data-bos-ise-sil"));
  d.title = c.kisi.ad_soyad.trim() ? `${c.kisi.ad_soyad.trim()} - CV` : "CV";
  return d;
}

// Tasarım seçicideki küçük çizimler
export function kucukResim(ad) {
  const c = (x, y, w, r, h = 1.6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".6" fill="${r}"/>`, g = "#c3cac6";
  const govde = (x, y, w, r) => [0, 1, 2].map(i => c(x, y + i * 12, w * .42, r, 1.8) + c(x, y + 3.6 + i * 12, w, g, 1.2) + c(x, y + 6.2 + i * 12, w * .8, g, 1.2)).join("");
  const ic = {
    klasik: c(12, 5, 16, "#222", 2.6) + c(9, 9.4, 22, g, 1.2) + govde(5, 15, 30, "#222"),
    modern: `<path fill="#1f3a5f" d="M0 0h13v53H0z"/>` + c(2.5, 6, 8, "#fff", 2.2) + [14, 18, 22, 30, 34].map(y => c(2.5, y, 7.5, "#8fa5c0", 1.2)).join("") + govde(17, 7, 19, "#1f3a5f"),
    minimal: c(5, 6, 15, "#222", 2.8) + [16, 27, 38].map(y => c(5, y, 6, "#999", 1.4) + c(15, y, 20, g, 1.2) + c(15, y + 3, 16, g, 1.2)).join(""),
    yaratici: `<path fill="#12545a" d="M0 0h40v13H0z"/>` + c(5, 4, 15, "#fff", 2.6) + c(5, 8.4, 9, "#f2994a", 1.3) + govde(5, 17, 18, "#12545a") + `<path fill="#f6f3ee" d="M27 13h13v40H27z"/>` + [18, 22, 30, 34].map(y => c(29, y, 8, g, 1.2)).join(""),
    profesyonel: `<circle cx="9" cy="8.5" r="4.6" fill="#9aa9bd"/>` + c(16, 5.5, 14, "#2c4a7c", 2.4) + c(16, 9.6, 18, g, 1.2) + c(5, 14.6, 30, "#2c4a7c", .8) + govde(5, 18, 30, "#2c4a7c"),
    zarif: `<path fill="#e3eeec" d="M0 0h13v53H0z"/><circle cx="6.5" cy="8.5" r="4.2" fill="#8fb0aa"/>` + [17, 21, 25, 33, 37].map(y => c(2.5, y, 8, "#a9c0bb", 1.2)).join("") + govde(17, 7, 19, "#2a6b62"),
  }[ad];
  return `<svg viewBox="0 0 40 53" aria-hidden="true"><path fill="#fff" d="M0 0h40v53H0z"/>${ic}</svg>`;
}

// CV'yi bir çerçevenin (iframe) içine çizer
export function kagidaYaz(belge, c) {
  const yeni = cvHtml(c).documentElement; belge.documentElement.lang = yeni.lang; belge.documentElement.innerHTML = yeni.innerHTML;
  belge.head.append(Object.assign(document.createElement("style"), { textContent: "@media screen { html, body { background: transparent !important; } }" }));
}
