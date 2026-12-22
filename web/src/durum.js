// Sayfanın ortak durumu ve bütün işlemler. Durum değişmez nesnedir; bileşenler useDurum ile okur.
import { ozetKur } from "./yazi.js";
import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { LISTELER, KISI, DURUMLAR, ORNEK, cvYap, doluCv, doluKayit, ayDuzelt, paketOku } from "./veri.js";
import { anaCv } from "./puan.js";
import { beceriGruplari, seviyeBirlestir } from "./beceri.js";
import { docxMetni, kopyala, dosyaAdi } from "./dosya.js";
import { bosGiris, cevapOku, ekKartMetni, ekMesajMetni, ekMetni, kullanilir, mesajKur, sorularMetni } from "./mesaj.js";

export const ANAHTAR = "cv-uyum";
const ilkCv = cvYap();
let durum = {
  cvler: [ilkCv], aktif: ilkCv.id, kirli: false, hatirla: false, kayitSaati: "", kayitHatasi: false,
  ekran: "ana", amac: "ilan", adim: 1, disaridan: false, pdfAdi: "", giris: bosGiris(), // disaridan: kayıtlı CV yerine dosya ya da metin kullanılıyor
  gonderilen: null, gonderi: {}, iletisim: {}, // mesajı oluşturulan CV; dönüşte ad ve iletişim buradan tamamlanır
  bildirim: null, tema: "acik", boy: 0, menu: false,
};
const dinleyenler = new Set();
export const oku = () => durum;
export function yaz(parca) { durum = { ...durum, ...(typeof parca === "function" ? parca(durum) : parca) }; for (const f of dinleyenler) f(); }
export const useDurum = () => useSyncExternalStore(f => { dinleyenler.add(f); return () => dinleyenler.delete(f); }, oku);
export const hemen = is => flushSync(is); // ardından odak ya da kaydırma gerekiyorsa ekran önce güncellensin
export const cv = (d = durum) => d.cvler.find(c => c.id === d.aktif) || d.cvler[0];

/* ---------- Tarayıcıda saklama ---------- */
let kayitZaman;
const paket = () => ({ uygulama: "cv-uyum", surum: 1, aktif: durum.cvler.indexOf(cv()), cvler: durum.cvler });
export function kayitOku() {
  try {
    const h = JSON.parse(localStorage.getItem(ANAHTAR)), gelen = paketOku(h);
    if (!gelen) return false;
    yaz({ cvler: gelen, aktif: (gelen[h.aktif] || gelen[0]).id }); return true;
  } catch { return false; }
}
export function kaydet() {
  clearTimeout(kayitZaman);
  if (!durum.hatirla) return yaz({ kayitHatasi: false });
  try {
    localStorage.setItem(ANAHTAR, JSON.stringify(paket()));
    yaz({ kayitHatasi: false, kirli: false, kayitSaati: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }) });
  } catch { yaz({ kayitHatasi: true }); }
}
function degisti(parca) { yaz({ ...parca, kirli: true }); clearTimeout(kayitZaman); kayitZaman = setTimeout(kaydet, 400); }
const kayitSil = () => { clearTimeout(kayitZaman); try { localStorage.removeItem(ANAHTAR); } catch {} };
export function hatirlaYaz(acik) {
  if (!acik) { kayitSil(); yaz({ kirli: durum.cvler.some(doluCv), kayitSaati: "" }); }
  yaz({ hatirla: acik }); kaydet();
}

/* ---------- CV'ler ---------- */
// Açık olan CV'yi değiştirir: cvYaz({ ozet: "…" }) ya da cvYaz(c => ({ … }))
export function cvYaz(parca, id = cv().id) { degisti({ cvler: durum.cvler.map(c => c.id === id ? { ...c, ...(typeof parca === "function" ? parca(c) : parca) } : c) }); }
export const cvSec = id => { yaz({ aktif: id }); kaydet(); };
function cvEkle(c, kalan = durum.cvler) { degisti({ cvler: [...kalan, c], aktif: c.id }); }
export function adYaz(ad) { const eski = cv().ad; degisti({ cvler: durum.cvler.map(c => c.id === cv().id ? { ...c, ad } : c.temel && c.temel === eski ? { ...c, temel: ad } : c) }); }
export function yeniCv() { cvEkle(cvYap({ ad: "Yeni CV" })); yaz({ menu: false }); }
export function kopyaCv() {
  const c = cv(); hemen(() => cvEkle(cvYap({ ...c, ad: `${c.ad.slice(0, 70)} (kopya)`, temel: c.temel || c.ad })));
  hemen(() => yaz({ menu: true })); const g = document.getElementById("cv-ad"); g.focus(); g.select();
  bildir("Kopya hazır. Asıl CV değişmedi; kopyaya bir ad ver.");
}
export function cvSil() {
  if (doluCv(cv()) && !confirm(`"${cv().ad}" silinsin mi? Bu işlem geri alınamaz.`)) return;
  const kalan = durum.cvler.filter(c => c !== cv()), cvler = kalan.length ? kalan : [cvYap()]; degisti({ cvler, aktif: cvler[0].id });
}
export function ornekAc() { cvEkle(cvYap(ORNEK), durum.cvler.length === 1 && !doluCv(cv()) ? [] : durum.cvler); git("form"); bildir("Örnek CV ayrı bir kayıt olarak eklendi."); }
export function hepsiniSil() {
  if (!confirm("Bütün CV'lerin bu sayfadan ve tarayıcıdan silinsin mi? İndirdiğin dosyalar silinmez. Bu işlem geri alınamaz.")) return;
  kayitSil(); const c = cvYap(); yaz({ cvler: [c], aktif: c.id, kirli: false, hatirla: false, kayitSaati: "", kayitHatasi: false, giris: bosGiris(), pdfAdi: "", gonderilen: null, gonderi: {}, iletisim: {} }); bildir("Bilgilerin silindi.");
}
export function yedekAl() {
  const adres = URL.createObjectURL(new Blob([JSON.stringify(paket(), null, 1)], { type: "application/json" }));
  Object.assign(document.createElement("a"), { href: adres, download: `cv-yedek-${dosyaAdi(cv().kisi.ad_soyad) || "cv-uyum"}-${new Date().toLocaleDateString("sv-SE")}.json` }).click();
  setTimeout(() => URL.revokeObjectURL(adres), 10000);
  yaz({ kirli: false }); bildir("Yedek indirildi. Başka cihazda \"Yedekten yükle\" ile açabilirsin.");
}
export async function yedekYukle(dosya) {
  let gelen = null, h; try { h = JSON.parse(await dosya.text()); gelen = paketOku(h); } catch {}
  if (!gelen) return bildir("Bu dosya bir CV Uyum yedeği değil. Mevcut bilgilerin değişmedi.");
  degisti({ cvler: [...durum.cvler.filter(doluCv), ...gelen], aktif: (gelen[h.aktif] || gelen[0]).id }); bildir(`${gelen.length} CV yüklendi. Mevcut CV'lerin duruyor.`);
}
export const durumSec = ad => cvYaz(c => ({ durum: c.durum === ad ? "" : ad, durumTarih: c.durum === ad ? "" : new Date().toLocaleDateString("tr-TR") }));
export const durumAdi = c => DURUMLAR[c.durum];

/* ---------- Bildirim ve gezinme ---------- */
let bildirimNo = 0;
export const bildir = (yazi, dugme, is) => yaz({ bildirim: yazi ? { no: ++bildirimNo, yazi, dugme, is } : null });
export function gecmiseYaz(ad = durum.ekran) { try { history.pushState({ ad, adim: durum.adim, amac: durum.amac }, "", "#" + ad); } catch {} } // geri tuşu bölümler ve adımlar arasında çalışsın
const basaDon = () => { for (const x of ["kaydirma", "akis", "ana"]) { const o = document.getElementById(x); if (o) o.scrollTop = 0; } scrollTo(0, 0); };
export function git(ad, gecmis = true) { if (gecmis && ad !== durum.ekran) gecmiseYaz(ad); hemen(() => yaz({ ekran: ad })); basaDon(); }
export function geriTusu(g) { if (g?.amac) yaz({ amac: g.amac, adim: g.ad === "hazirla" ? g.adim || 1 : durum.adim }); git(g?.ad || "ana", false); }
export function bolumeGit(ad) {
  git("form"); const b = document.querySelector(`[data-bolum="${ad}"]`); b.open = true; b.scrollIntoView({ block: "start" });
  (b.querySelector(".ic input:not([type=file]), .ic textarea") || b.querySelector(".ic button"))?.focus({ preventScroll: true });
}
export const temaYaz = koyu => { yaz({ tema: koyu ? "koyu" : "acik" }); try { localStorage.setItem(ANAHTAR + "-tema", koyu ? "koyu" : "acik"); } catch {} };

/* ---------- Akış ---------- */
export const girisYaz = parca => yaz(d => ({ giris: { ...d.giris, ...(typeof parca === "function" ? parca(d.giris) : parca) } }));
export function amacSec(a) {
  let c = cv(), { cvler } = durum;
  if (a === "ilan" && c.ilan) c = anaCv(c, cvler) || c; // başka ilana uydurulmuş CV yerine asıl CV
  if (a === "sifirdan" ? doluCv(c) : !doluCv(c)) { // sıfırdan boş kayıtta, diğerleri dolu CV'de başlar
    let u = cvler.find(x => doluCv(x) === (a !== "sifirdan"));
    if (!u && a === "sifirdan") { u = cvYap({ ad: "Yeni CV" }); cvler = [...cvler, u]; }
    c = u || c;
  }
  yaz({ cvler, aktif: c.id, amac: a, disaridan: false, adim: 1 }); git("hazirla");
}
// Devam etmeden önce eksik olan tek şey: [uyarı, odaklanacak yer]
function eksikNe() {
  const { amac, giris: g, pdfAdi } = durum;
  if (amac === "sifirdan") return sorularMetni(g) ? null : ["Önce kendinle ilgili birkaç bilgi yaz.", "#sorular input"];
  if (!kullanilir(durum, cv()) && !g.bilgi.trim() && !pdfAdi) return ["CV'ni ekle: dosyasını seç ya da metnini yapıştır.", "#yz-dosya-sec"];
  if (amac === "ilan" && !g.ilan.trim()) return ["Başvuracağın ilanın metnini yapıştır.", "#yz-ilan"];
  if (amac === "guncelle" && !ekMetni(g)) return g.ekler.length ? ["Seçtiğin kartı doldur.", "#ek-kartlar input"] : ["Ne eklenecekse seç.", "#ek-cipler button"];
  if (amac === "degistir" && !g.degisim.length) return ["En az bir değişiklik seç.", "#degisim .secenek"];
}
export function adimGit(n) {
  const e = n > 1 && eksikNe();
  if (e) { hemen(() => yaz({ adim: 1 })); bildir(e[0]); return document.querySelector(e[1])?.focus(); }
  if (n !== durum.adim) { hemen(() => yaz({ adim: n })); gecmiseYaz(); }
  basaDon();
}
export function ekKartEkle(tur) {
  const var_ = ["Yeni beceri", "Dil seviyesi"].includes(tur) && durum.giris.ekler.find(e => e.tur === tur); // liste tutan kartlar tek olur
  hemen(() => girisYaz(g => var_ ? {} : { ekler: [...g.ekler, { no: Date.now() + Math.random(), tur, alan: {}, beceri: [], diller: [] }] }));
  const k = [...document.querySelectorAll("#ek-kartlar .giris-karti")].filter(x => x.dataset.baslik === tur).pop();
  k?.querySelector("input")?.focus({ preventScroll: true }); k?.scrollIntoView({ block: "nearest" });
}
export function mesaj() { const { yazi, ...kalan } = mesajKur(durum, cv()); yaz(kalan); return yazi; }
export async function mesajKopyala() {
  const yazi = mesaj(), kopya = kopyala(yazi);
  yaz({ gonderilen: kullanilir(durum, cv()) ? cv().id : null });
  const oldu = await kopya;
  setTimeout(() => { // bağlantının kendisi açılmadan adım değişmesin
    if (oldu) { hemen(() => { girisYaz({ elle: "" }); yaz({ adim: 3 }); }); gecmiseYaz(); basaDon(); return bildir("Mesaj kopyalandı. Yapay zekâ sohbetine yapıştır."); }
    hemen(() => { girisYaz({ elle: yazi }); yaz({ adim: 2 }); }); document.getElementById("yz-metin")?.select();
  });
}
export async function ekMesaj(tur) {
  const oldu = await kopyala(ekMesajMetni(cv(), tur));
  bildir(oldu ? "Mesaj kopyalandı. Yapay zekâ sohbetine yapıştır." : "Mesaj kopyalanamadı. Tarayıcının pano iznini aç."); return oldu;
}
export async function panodan(alan) {
  let yazi = ""; try { yazi = await navigator.clipboard.readText(); } catch {}
  if (!yazi.trim()) { document.getElementById("yz-" + alan)?.focus(); return bildir(matchMedia("(pointer: coarse)").matches ? "Kutuya basılı tut, Yapıştır'a dokun." : "Kutuya Ctrl+V ile yapıştır."); }
  girisYaz({ [alan]: yazi }); if (alan === "cevap") aktar();
}
export async function dosyaAl(d) {
  if (/\.pdf$/i.test(d.name)) return yaz({ pdfAdi: d.name, disaridan: true }); // PDF burada okunmaz; sohbete kullanıcı ekler
  try {
    if (d.size > 1e7) throw 0;
    const bilgi = (/\.docx$/i.test(d.name) ? await docxMetni(d) : await d.text()).replace(/\n{3,}/g, "\n\n").trim().slice(0, 40000);
    if (!bilgi) throw 0;
    girisYaz({ bilgi }); yaz({ pdfAdi: "", disaridan: true }); bildir("Dosya okundu. Eksik bir şey varsa altına ekle.");
  } catch { bildir("Bu dosya okunamadı. Metnini kopyalayıp kutuya yapıştır."); }
}
// Eksik denen bir şey aslında varsa: aynı ilan ve asıl CV ile akışı yeniden açar
export function bendeVar(x) {
  const ilan = cv().ilanMetni, uzun = x.cins || x.ad.length > 40; amacSec("ilan"); // süre ve dil gibi şartlar cümleyle anlatılır
  hemen(() => girisYaz(g => ({ ilan, ekAcik: true, ...(uzun ? { ek: x.ad + ": " } : { ekBeceri: [...g.ekBeceri.filter(b => b.ad !== x.ad), { ad: x.ad, yer: "" }] }) })));
  const o = document.getElementById("yz-ek-alan"); o?.scrollIntoView({ block: "center" });
  if (uzun) { const g = document.getElementById("yz-ek"); g?.focus(); g?.setSelectionRange(g.value.length, g.value.length); }
  bildir(!ilan ? "Bilgiyi yaz ve ilanı yeniden yapıştır." : uzun ? "Nerede ve ne kadar yaptığını yaz, sonra devam et." : "Nerede kullandığını seç, sonra devam et.");
}

// Sıfırdan akışında yazılanları yapay zekâsız doğrudan forma koyar
export function elleBasla() {
  const c = cv(), g = durum.giris; let oldu = false;
  if (durum.amac === "sifirdan" && !doluCv(c) && (sorularMetni(g) || g.kisi.telefon.trim() || g.kisi.eposta.trim())) {
    const y = ayDuzelt(cvYap({ ...c, kisi: { ...g.kisi }, egitimOnce: ["Öğrenciyim", "Yeni mezunum"].includes(g.durumum), deneyim: g.isler,
      egitim: [{ bolum: g.bolum.trim() ? g.bolum.trim() + (g.duzey ? ` (${g.duzey})` : "") : g.duzey, okul: g.okul, bit: g.yil }], yetenekler: beceriGruplari(g.beceri),
      diller: g.diller.filter(x => x.dil.trim()).map(x => ({ dil: x.dil.trim(), seviye: seviyeBirlestir(x).trim() })),
      sertifikalar: g.belge.map(b => { const m = b.match(/^(.*?)[\s,(]*\b((?:19|20)\d{2})\)?$/); return m && m[1] ? { sertifika: m[1], tarih: m[2] } : { sertifika: b }; }),
      diger: [{ etiket: g.ehliyet.length ? "Ehliyet" : "", deger: g.ehliyet.length ? g.ehliyet.join(", ") + " sınıfı" : "" }, { etiket: g.diger.trim() && "Ek bilgi", deger: g.diger.trim() }] }));
    const yeni = { kisi: y.kisi, egitimOnce: y.egitimOnce, ozet: ozetKur(y) }; for (const l of LISTELER) yeni[l.ad] = y[l.ad].filter(doluKayit);
    cvYaz(yeni); oldu = true;
  }
  bolumeGit("kisi"); if (oldu) bildir(cv().ozet ? "Yazdıkların forma taşındı, kısa bir özet de eklendi." : "Yazdıkların forma taşındı.");
}

// Cevaptaki CV'leri listeye ekler; "Geri al" her şeyi önceki haline döndürür
export function aktar() {
  const once = durum, ham = durum.giris.cevap, istekYeri = ham.lastIndexOf("# İSTEĞİM"), yazi = istekYeri < 0 ? ham : ham.slice(istekYeri); // kendi mesajımızdaki örnek JSON cevap sanılmasın
  if (!yazi.trim()) { document.getElementById("yz-cevap")?.focus(); return bildir("Önce yapay zekânın cevabını yapıştır."); }
  const { gelen, yarim } = cevapOku(yazi);
  if (!gelen && istekYeri >= 0) return bildir("Bu senin gönderdiğin mesaj. Yapay zekânın verdiği cevabı kopyala.");
  if (!gelen) return bildir(yarim ? "Cevap yarım kalmış. Yapay zekâya \"JSON'un tamamını yeniden ver\" yaz." : "Cevapta CV bulunamadı. Yapay zekâya \"CV'yi JSON kod bloğu olarak ver\" yaz. Mevcut bilgilerin değişmedi.");
  let { cvler } = durum; const { gonderi, iletisim } = durum;
  const kaynak = cvler.find(c => c.id === durum.gonderilen) || (gelen.some(g => g.ad === "Ana CV") ? null : cvler.find(c => c.ad === "Ana CV" && doluCv(c)));
  const yerine = kaynak && gelen.length === 1 && gelen[0].dil === kaynak.dil && ["guncelle", "degistir"].includes(gonderi.amac);
  if (yerine) { // yeni hali aynı adı alır, eskisi "(önceki)" olarak durur
    let ad = `${kaynak.ad.slice(0, 66)} (önceki)`; for (let n = 2; cvler.some(c => c.ad === ad); n++) ad = `${kaynak.ad.slice(0, 66)} (önceki ${n})`;
    cvler = cvler.map(c => c === kaynak ? { ...c, ad } : c); gelen[0].ad = kaynak.ad; gelen[0].temel = ad;
  }
  for (const g of gelen) {
    ayDuzelt(g);
    if (!yerine) g.temel = kaynak ? kaynak.ad : "";
    if (yerine && !g.ilan) { g.ilan = kaynak.ilan; g.ilanMetni = kaynak.ilanMetni; g.durum = kaynak.durum; g.durumTarih = kaynak.durumTarih; } else { g.ilanMetni = g.ilan ? gonderi.ilan || "" : ""; g.durum = g.durumTarih = ""; }
    g.ek = gonderi.ek || "";
    if (kaynak && !yerine && g.dil !== kaynak.dil && !g.ilan) g.ad = `${kaynak.ad.slice(0, 66)} (İngilizce)`;
    if (!kaynak) for (const a of ["telefon", "eposta"]) if (!g.kisi[a].trim()) g.kisi[a] = iletisim[a] || "";
    if (kaynak) {
      for (const [a] of KISI) if (!g.kisi[a].trim()) g.kisi[a] = kaynak.kisi[a];
      if (!g.baglantilar.some(doluKayit)) g.baglantilar = kaynak.baglantilar;
      if (!g.foto) g.foto = kaynak.foto;
    }
    const adlar = new Set([...cvler.filter(doluCv), ...gelen.slice(0, gelen.indexOf(g))].map(c => c.ad)), ilk = g.ad;
    for (let n = 2; adlar.has(g.ad); n++) g.ad = `${ilk.slice(0, 70)} (${n})`;
  }
  if (!kaynak && gelen.length > 1 && !gelen[0].ilan) for (const g of gelen.slice(1)) g.temel = gelen[0].ad; // birlikte gelen Ana CV ile karşılaştırılır
  degisti({ cvler: [...cvler.filter(doluCv), ...gelen], aktif: gelen[gelen.length - 1].id, giris: bosGiris(), pdfAdi: "", disaridan: false, adim: 1 });
  git("sonuc");
  bildir(`${gelen.length > 1 ? gelen.length + " CV" : "CV"} aktarıldı. Her cümleyi okuyup PDF olarak kaydet.`, "Geri al", () => {
    const { cvler, aktif, giris, pdfAdi, disaridan, amac } = once; degisti({ cvler, aktif, giris, pdfAdi, disaridan, amac, adim: 3 }); git("hazirla");
  });
}

/* ---------- PDF ---------- */
export const kagit = { ciz() {}, belge: () => null, pencere: () => null }; // Onizleme bileşeni doldurur
export function hazirMi() {
  if (cv().kisi.ad_soyad.trim()) return true;
  bolumeGit("kisi"); bildir("Önce adını ve soyadını yaz."); return false;
}
export function pdfKaydet() {
  if (!hazirMi()) return;
  kagit.ciz();
  const eski = document.title; document.title = kagit.belge().title; // PDF dosya adı için
  kagit.pencere().focus(); kagit.pencere().print();
  setTimeout(() => { document.title = eski; if (durum.kirli) bildir("Bilgilerini tekrar girmemek için yedeğini de indir.", "Yedeğini indir", yedekAl); }, 1000);
}
export { ekKartMetni };
