// Uydurma kontrolü ve uyum puanı
import { LISTELER, doluKayit } from "./veri.js";
import { tersTarih } from "./yazi.js";

export const kucuk = s => s.toLocaleLowerCase("tr").replace(/ı/g, "i").replace(/\s+/g, " ");
export const gecer = (kelime, yazi) => {
  const k = kucuk(kelime).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return Boolean(k) && new RegExp(`(^|[^\\p{L}\\p{N}_])${k}${k.length < 3 ? "(?![\\p{L}\\p{N}_])" : ""}`, "u").test(kucuk(yazi));
};
export const sayilar = s => new Set((s.replace(/(\d)[.,](?=\d{3}(?!\d))/g, "$1").match(/\d+(?:[.,]\d+)?/g) || []).map(x => x.replace(",", ".")));
export const anlatim = c => [c.ozet, ...c.deneyim.map(k => k.maddeler), ...c.projeler.map(k => k.maddeler + "\n" + k.proje_detay)].join("\n");
export const butunMetin = c => [...Object.values(c.kisi), c.ozet, ...LISTELER.flatMap(l => c[l.ad].flatMap(k => Object.values(k)))].join("\n");
export const beceriler = c => c.yetenekler.flatMap(k => k.yetenekler.split(/[,;](?![^(]*\))/)).map(y => y.replace(/\s*\(.*?\)/g, "").trim()).filter(Boolean);
export const anaCv = (c, cvler) => {
  if (c.temel) return cvler.find(x => x !== c && x.ad === c.temel) || null;
  const a = /^Ana CV/.test(c.ad) ? null : cvler.find(x => x.ad === "Ana CV");
  return a && a !== c && a.kisi.ad_soyad.trim() === c.kisi.ad_soyad.trim() ? a : null;
};
export const KLISE = ["çalışkan", "dinamik", "takım oyuncusu", "iletişimi güçlü", "sonuç odaklı", "yeniliklere açık", "stres altında"];

// [ağır mı, yazı]; ağır olanlar CV'yi göndermeden düzeltilmeli
// boy: CV'nin ekrandaki yüksekliği (piksel), bilinmiyorsa 0
export function kontrol(c, cvler, boy = 0) {
  const r = [], ana = anaCv(c, cvler), butun = butunMetin(c), yazi = anlatim(c), ekle = (agir, y, hedef) => r.push([agir, y, hedef]);
  if (/(^|\D)[1-9]\d{10}(?!\d)/.test(butun)) ekle(true, "T.C. kimlik numarasına benzeyen bir sayı var. Çıkar.", "kisi");
  if (!c.kisi.telefon.trim() && !c.kisi.eposta.trim()) ekle(true, "Telefon ya da e-posta yaz; işveren sana ulaşamaz.", "kisi");
  for (const [liste, ad] of [["deneyim", "kurum"], ["egitim", "okul"]]) for (const k of c[liste]) if (tersTarih(k)) ekle(true, `${k[ad] || "Bir kayıt"}: bitiş tarihi başlangıçtan önce.`, liste);
  // Tarihlerden hesaplanan deneyim yılı uydurma sayılmaz
  const ilkYil = Math.min(...c.deneyim.map(k => Number(k.bas.match(/\d{4}/)?.[0]) || Infinity)), hesap = new Set([...c.ozet.matchAll(/(\d{1,2})\+?\s*(?:yıl|years?)(?:\s*(?:ve|and)?\s*(\d{1,2})\s*(?:ay|months?))?/gi)].filter(m => Number(m[1]) <= new Date().getFullYear() - ilkYil && Number(m[2] || 0) < 12).flatMap(m => [m[1], m[2]].filter(Boolean))); // "5 yıl 9 ay"
  const sayiYeri = l => l.some(x => sayilar(c.ozet).has(x)) ? "ozet" : l.some(x => sayilar(c.diller.map(k => k.seviye).join()).has(x)) && !l.some(x => sayilar(yazi).has(x)) ? "diller" : "deneyim";
  if (!ana && c.ek) {
    const sayi = [...sayilar(yazi)].filter(x => !sayilar(c.ek).has(x) && !hesap.has(x));
    if (sayi.length) ekle(false, `Yazdığın bilgilerde geçmeyen sayı: ${sayi.join(", ")}. Doğru değilse sil.`, sayiYeri(sayi));
  }
  if (ana) {
    const kim = ana.ad === "Ana CV" ? "Ana CV'nde" : "Önceki CV'nde", bizde = butunMetin(ana) + "\n" + c.ek, ceviri = ana.dil !== c.dil;
    const yeni = beceriler(c).filter(y => !gecer(y, bizde));
    if (yeni.length) ekle(!ceviri, `${kim} olmayan beceri: ${yeni.join(", ")}. ${ana.ad === "Ana CV" ? "Gerçekten varsa Ana CV'ne de ekle, yoksa sil." : "Doğru değilse sil."}`, "yetenekler");
    const sayi = [...sayilar(yazi + "\n" + c.diller.map(k => k.seviye.replace(/[ABC][12]/g, "")).join("\n"))].filter(x => !sayilar(bizde).has(x) && !hesap.has(x)); // dil puanı (YDS 75) da sayılır
    if (sayi.length) ekle(true, `${kim} olmayan sayı: ${sayi.join(", ")}. Doğru değilse sil.`, sayiYeri(sayi));
    const kod = s => (s.match(/[ABC][12]/g) || [kucuk(s).trim()]).join();
    const ayni = (liste, k, a) => liste === "diller" ? (ceviri ? !/[ABC][12]/.test(k.seviye) || ana.diller.some(x => kod(x.seviye) === kod(k.seviye)) : kucuk(k.dil) === kucuk(a.dil) && kod(k.seviye) === kod(a.seviye))
      : liste === "deneyim" ? kucuk(k.kurum).trim() === kucuk(a.kurum).trim() && (ceviri || ["pozisyon", "bas", "bit"].every(x => kucuk(k[x]).trim() === kucuk(a[x]).trim()))
      : ceviri || kucuk(k[liste === "egitim" ? "okul" : "sertifika"]).trim() === kucuk(a[liste === "egitim" ? "okul" : "sertifika"]).trim();
    for (const [liste, ad] of [["deneyim", "iş"], ["egitim", "eğitim"], ["diller", "dil ya da seviye"], ["sertifikalar", "sertifika"]])
      for (const k of c[liste].filter(doluKayit)) if (!ana[liste].some(a => ayni(liste, k, a))) ekle(!c.ek, `${c.ek ? "Yeni ya da değişen" : kim + " aynısı olmayan"} ${ad}: ${Object.values(k).filter(Boolean).slice(0, 2).join(", ")}.`, liste);
    if (!ceviri && kucuk(ana.kisi.unvan).trim() !== kucuk(c.kisi.unvan).trim()) ekle(false, `Unvanın değişmiş: "${ana.kisi.unvan}" yerine "${c.kisi.unvan}".`, "kisi");
    // Araç, kaynakta kullanılmadığı bir işe ya da projeye bağlanmış mı?
    if (!ceviri) for (const [liste, ad] of [["deneyim", "kurum"], ["projeler", "proje_adi"]]) for (const k of c[liste]) {
      const a = ana[liste].find(x => k[ad].trim() && kucuk(x[ad]).trim() === kucuk(k[ad]).trim() && (!k.bas || x.bas === k.bas));
      const arac = a ? beceriler(ana).filter(y => y.length > 1 && gecer(y, Object.values(k).join("\n")) && !gecer(y, Object.values(a).join("\n"))) : [];
      if (arac.length) ekle(true, `${k[ad]}: "${arac.join(", ")}" ${kim} bu işte geçmiyor. Orada kullanmadıysan sil.`, liste);
    }
    if (!ceviri) for (const y of beceriler(ana)) if (y.length > 1 && !gecer(y, anlatim(ana)) && gecer(y, yazi)) ekle(false, `"${y}" ${kim} yalnızca beceri olarak var, burada kullanılmış deneyim gibi yazılmış.`, gecer(y, c.ozet) ? "ozet" : "deneyim");
  }
  const klise = KLISE.filter(k => gecer(k, yazi));
  if (klise.length) ekle(false, `İşe alımcıya bir şey söylemeyen ifade: ${klise.join(", ")}. Yerine somut bir örnek yaz.`, KLISE.some(k => gecer(k, c.ozet)) ? "ozet" : "deneyim");
  if (boy > 1123 * 2.1) ekle(false, "CV 2 sayfadan uzun görünüyor. İlgisiz maddeleri kısalt.", "deneyim");
  return r;
}

// skill/cv-uyum/araclar/cv.py içindeki puanla() ile aynı hesap
export function puanla(g) {
  const agirlik = x => x.tur === "Y" ? .5 : (x.tur === "Z" ? 3 : 1) + (x.oncelikli ? (x.tur === "Z" ? 1 : .5) : 0);
  const hepsi = g.gereksinimler, toplam = hepsi.reduce((t, x) => t + agirlik(x), 0), alinan = hepsi.reduce((t, x) => t + agirlik(x) * x.guc, 0);
  const uyum = Math.floor(alinan / toplam * 100 + .5 + 1e-9), eleme = g.kosullar.filter(k => k.durum === "hayir").map(k => `${k.ad} şartını karşılamıyorsun`);
  for (const x of hepsi) if (x.tur === "Z") {
    if (x.cins === "dil" && x.guc <= .2) eleme.push(`${x.ad}: dil seviyen istenenin çok altında`);
    if (x.cins === "sure" && x.guc < .5 && g.kidemli) eleme.push(`${x.ad}: deneyim süren istenenin yarısından az`);
  }
  const yildiz = hepsi.filter(x => x.tur === "Z" && x.oncelikli);
  if (yildiz.filter(x => !x.guc).length * 2 > yildiz.length) eleme.push("İlanın öne çıkardığı şartların çoğu sende yok");
  const karar = eleme.length || uyum < 35 ? ["kotu", "Bu ilan önerilmez"] : uyum < 55 ? ["orta", "Uzak ihtimal; önce eksik kapat"] : uyum < 75 ? ["iyi", "Başvur; ön yazıda eksikleri dengele"] : ["iyi", "Güçlü aday, başvur"];
  // kazanc: bir proje ya da kursla (0,6) kapanırsa puana eklenecek miktar
  const satir = hepsi.map(x => ({ ...x, kazanc: x.cins === "sure" ? 0 : Math.round(agirlik(x) * Math.max(0, .6 - x.guc) / toplam * 100) }));
  const eksik = satir.filter(x => x.tur !== "Y" && x.guc < .6).sort((a, b) => agirlik(b) * (1 - b.guc) - agirlik(a) * (1 - a.guc)), var_ = satir.filter(x => x.guc >= .6);
  return { uyum, eleme, karar: karar[1], renk: karar[0], eksik, karsilanan: var_, belirsiz: g.kosullar.filter(k => k.durum === "bilinmiyor").map(k => k.ad) };
}
