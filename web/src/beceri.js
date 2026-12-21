// Beceri ve dil bilgisi: alanlara göre öneriler, eşleştirme ve metne çevirme
import { kucuk } from "./puan.js";

// ara: pozisyon, bölüm ya da ilanda geçince o alanın önerileri öne gelir
export const ALANLAR = [
  { ad: "Ofis ve sekreterlik", ara: /sekreter|asistan|ofis|büro|idari|resepsiyon|operatör|veri giriş/i, liste: ["Excel", "Word", "PowerPoint", "Outlook", "Google E-Tablolar", "Evrak takibi", "Arşivleme", "Randevu planlama", "Toplantı organizasyonu", "Veri girişi", "Resmî yazışma", "On parmak klavye", "Santral kullanımı"] },
  { ad: "Satış ve mağaza", ara: /satış|mağaza|kasiyer|tezgah|market|reyon|müşteri temsilci|pazarlama temsilci/i, liste: ["Kasa kullanımı", "POS cihazı", "Stok takibi", "Stok sayımı", "Ürün yerleşimi", "Reyon düzeni", "Etiketleme", "İade ve değişim", "Satış raporlama", "CRM", "Excel", "Nebim", "Saha satışı", "Teklif hazırlama"] },
  { ad: "Depo ve lojistik", ara: /depo|lojistik|sevk|kurye|şoför|forklift|nakliye|kargo/i, liste: ["Stok takibi", "Stok sayımı", "Mal kabul", "Sevkiyat", "Sipariş hazırlama", "El terminali", "Barkod okuyucu", "Forklift kullanımı", "Transpalet kullanımı", "İrsaliye", "Excel", "SAP", "Rota planlama", "FIFO"] },
  { ad: "Muhasebe ve finans", ara: /muhasebe|finans|mali|banka|bordro|denetim|ekonomi|maliye/i, liste: ["Logo", "Mikro", "Netsis", "Luca", "Zirve", "ETA", "SAP", "Excel", "e-Fatura", "e-Defter", "Ön muhasebe", "Cari hesap takibi", "Bordro hazırlama", "Banka mutabakatı", "KDV beyannamesi", "SGK bildirgesi"] },
  { ad: "Yeme içme ve otel", ara: /garson|aşçı|barista|komi|mutfak|otel|turizm|kafe|restoran|gastronomi|pasta/i, liste: ["Masa servisi", "Sipariş alma", "Adisyon programı", "Kasa kullanımı", "Kahve hazırlama", "Kahve makinesi kullanımı", "Hijyen kuralları", "Mutfak hazırlığı", "Porsiyonlama", "Menü hazırlama", "Rezervasyon takibi", "Opera PMS", "Kat hizmetleri"] },
  { ad: "Üretim ve teknik", ara: /üretim|tekniker|teknisyen|makine|kaynak|torna|cnc|bakım|montaj|elektrik|fabrika|endüstri|mekatronik/i, liste: ["AutoCAD", "SolidWorks", "CNC tezgâh kullanımı", "Torna", "Freze", "Gazaltı kaynağı", "Teknik resim okuma", "Kumpas ve mikrometre", "Kalite kontrol", "Montaj", "Bakım ve onarım", "Elektrik tesisatı", "PLC", "5S", "İş güvenliği kuralları"] },
  { ad: "İnşaat ve mimarlık", ara: /inşaat|mimar|şantiye|harita|iç mimar|tesisat/i, liste: ["AutoCAD", "Revit", "SketchUp", "3ds Max", "Lumion", "SAP2000", "ideCAD", "Metraj", "Keşif hazırlama", "Hakediş", "Şantiye takibi", "Teknik çizim", "MS Project", "Netcad"] },
  { ad: "Yazılım ve bilişim", ara: /yazılım|bilgisayar|developer|programcı|bilişim|web|sistem uzman|veri analist|frontend|backend/i, liste: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Node.js", "Python", "Java", "C#", "SQL", "PHP", "Git", "Docker", "Linux", "REST API", "Power BI", "Ağ kurulumu", "Teknik destek"] },
  { ad: "Tasarım ve medya", ara: /tasarım|grafik|video|fotoğraf|medya|içerik|kurgu|animasyon|reklam/i, liste: ["Photoshop", "Illustrator", "InDesign", "Figma", "Canva", "Premiere Pro", "After Effects", "CorelDRAW", "Lightroom", "DaVinci Resolve", "Blender", "Sosyal medya yönetimi", "Fotoğraf çekimi", "Video kurgu"] },
  { ad: "Pazarlama ve e-ticaret", ara: /pazarlama|e-ticaret|sosyal medya|dijital|seo|marka/i, liste: ["Google Ads", "Meta reklamları", "Google Analytics", "SEO", "İçerik yazımı", "Sosyal medya yönetimi", "E-posta pazarlaması", "Trendyol satıcı paneli", "Hepsiburada satıcı paneli", "Shopify", "WordPress", "Canva", "Excel", "Pazar araştırması"] },
  { ad: "Sağlık ve bakım", ara: /hemşire|sağlık|hasta|ebe|eczane|klinik|bakıcı|paramedik|tıbbi|diş|yaşlı/i, liste: ["Hasta kaydı", "Hasta bakımı", "Yaşlı bakımı", "Çocuk bakımı", "Vital bulgu takibi", "Enjeksiyon", "Kan alma", "Sterilizasyon", "İlk yardım", "HBYS", "e-Nabız", "Tıbbi sekreterlik", "Randevu planlama"] },
  { ad: "Eğitim", ara: /öğretmen|eğitim|anaokul|kreş|özel ders|rehber|pedagoj|çocuk gelişim/i, liste: ["Ders planı hazırlama", "Sınıf yönetimi", "Ölçme ve değerlendirme", "Etkinlik hazırlama", "Akıllı tahta", "EBA", "e-Okul", "Zoom", "PowerPoint", "Canva", "Özel eğitim", "Veli görüşmesi"] },
  { ad: "Güvenlik ve temizlik", ara: /güvenlik|temizlik|bekçi|site görevli|bahçıvan/i, liste: ["Kamera izleme", "Devriye", "Giriş çıkış kaydı", "X-ray cihazı", "Olay raporlama", "İlk yardım", "Yangın söndürme", "Endüstriyel temizlik", "Zemin yıkama makinesi", "Kimyasal kullanımı", "Bahçe bakımı"] },
  { ad: "Çağrı merkezi ve destek", ara: /çağrı|call center|destek uzman|müşteri hizmet/i, liste: ["Gelen çağrı karşılama", "Dış arama", "Şikâyet yönetimi", "CRM", "Canlı destek", "Veri girişi", "On parmak klavye", "Excel", "Zendesk", "Sipariş takibi"] },
  { ad: "İnsan kaynakları", ara: /insan kaynak|\bik\b|işe alım|özlük/i, liste: ["İşe alım", "Mülakat planlama", "Özlük dosyası", "Bordro hazırlama", "SGK bildirgesi", "Puantaj", "Logo", "Excel", "LinkedIn Recruiter", "Eğitim organizasyonu"] },
];
export const TUM_BECERILER = [...new Set(ALANLAR.flatMap(a => a.liste))].sort((a, b) => a.localeCompare(b, "tr"));
const PROGRAMLAR = new Set("Excel,Word,PowerPoint,Outlook,Google E-Tablolar,CRM,Nebim,SAP,Logo,Mikro,Netsis,Luca,Zirve,ETA,Opera PMS,AutoCAD,SolidWorks,Revit,SketchUp,3ds Max,Lumion,SAP2000,ideCAD,MS Project,Netcad,HTML,CSS,JavaScript,TypeScript,React,Node.js,Python,Java,C#,SQL,PHP,Git,Docker,Linux,Power BI,Photoshop,Illustrator,InDesign,Figma,Canva,Premiere Pro,After Effects,CorelDRAW,Lightroom,DaVinci Resolve,Blender,Google Ads,Google Analytics,Shopify,WordPress,HBYS,EBA,e-Okul,Zoom,Zendesk".split(","));

export const alanBul = yazi => ALANLAR.find(a => a.ara.test(yazi || ""))?.ad || "";
const duzYazim = new Map(TUM_BECERILER.map(b => [kucuk(b), b]));
// "excel,  word" → ["Excel", "Word"]; parantez içindeki virgül bölmez
export const beceriAyir = yazi => yazi.split(/[,;\n](?![^(]*\))/).map(x => x.replace(/^\s*[-•*–]\s*/, "").replace(/\s+/g, " ").trim().slice(0, 80)).filter(Boolean).map(x => duzYazim.get(kucuk(x)) || x);
export const beceriEkle = (liste, yeni) => { const r = [...liste]; for (const y of yeni) if (!r.some(x => kucuk(x.ad) === kucuk(y.ad))) r.push(y); return r; };
export function beceriAra(yazi, secili) {
  const a = kucuk(yazi).trim(); if (!a) return [];
  const uygun = TUM_BECERILER.filter(b => !secili.some(s => kucuk(s.ad) === kucuk(b))).map(b => [b, kucuk(b)]).filter(x => x[1].split(/[\s(]/).some(k => k.startsWith(a)) || x[1].startsWith(a));
  return uygun.sort((x, y) => y[1].startsWith(a) - x[1].startsWith(a)).slice(0, 6).map(x => x[0]);
}
// İlanlarda başka türlü yazılanlar
const TAKMA = { "Forklift kullanımı": /forklift/i, "Transpalet kullanımı": /transpalet/i, "Excel": /(ms|microsoft) office|ofis program/i, "Word": /(ms|microsoft) office|ofis program/i, "Kasa kullanımı": /(^|\s)kasa(da|yı)?(?=\s)/i, "Stok takibi": /stok (takip|kontrol|yönetim)/i, "Sevkiyat": /sevk/i, "Hijyen kuralları": /hijyen/i, "CNC tezgâh kullanımı": /\bcnc\b/i, "Google Ads": /adwords/i };
// Kısa adlar (SAP, Git) kelime içinde aranmaz: "gitmek" Git sayılmasın
export function yazidaGecen(yazi) {
  return TUM_BECERILER.filter(b => {
    if (TAKMA[b]?.test(yazi)) return true;
    const kisa = b.length <= 4, k = (kisa ? b : kucuk(b)).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^\\p{L}\\p{N}_])${k}${kisa ? "(?![\\p{L}\\p{N}_])" : ""}`, "u").test(kisa ? yazi : kucuk(yazi));
  });
}

// Beceriyi nerede edindin: mesaja kanıt olarak, forma dürüst bir notla geçer
export const YERLER = { is: ["İşte", "işte kullandım", ""], okul: ["Okulda", "okulda kullandım", ""], kurs: ["Kursta", "kursta öğrendim", "kurs"], az: ["Biraz biliyorum", "biraz biliyorum", "temel"] };
export const beceriMetni = liste => liste.map(b => b.ad + (b.yer ? ` (${YERLER[b.yer][1]})` : "")).join(", ");
export function beceriGruplari(liste) {
  const ad = b => b.ad + (b.yer && YERLER[b.yer][2] ? ` (${YERLER[b.yer][2]})` : ""), p = liste.filter(b => PROGRAMLAR.has(b.ad)), d = liste.filter(b => !PROGRAMLAR.has(b.ad));
  return [["Programlar", p], ["Beceriler", d]].filter(x => x[1].length).map(([grup, l]) => ({ grup, yetenekler: l.map(ad).join(", ") }));
}

/* ---------- Diller ---------- */
export const DILLER = ["İngilizce", "Almanca", "Arapça", "Rusça", "Fransızca", "İspanyolca", "İtalyanca", "Farsça", "Kürtçe", "Türkçe", "Türk İşaret Dili"];
export const SEVIYELER = [["Başlangıç (A1)", "Birkaç kelime ve selamlaşma"], ["Temel (A2)", "Kısa ve basit cümleler"], ["Orta (B1)", "Günlük konuşmayı yürütürüm"], ["İyi (B2)", "İşte konuşur, e-posta yazarım"], ["Çok iyi (C1)", "Toplantı ve sunum yaparım"], ["Ana dil", "Doğduğumdan beri konuşurum"]];
// "İyi (B2), YDS 75" → { seviye: "İyi (B2)", belge: "YDS 75" }
export function seviyeAyir(s) {
  const m = s.match(/^([^,]*?\([ABC][12]\)|Ana dil)(?:\s*,\s?([\s\S]*))?$/);
  return m ? { seviye: m[1], belge: m[2] || "" } : { seviye: s, belge: "" };
}
export const seviyeBirlestir = d => d.belge ? `${d.seviye}, ${d.belge}` : d.seviye;
export const dilMetni = liste => liste.filter(d => d.dil.trim()).map(d => d.dil.trim() + (d.seviye.trim() ? " - " + seviyeBirlestir(d).trim() : "")).join("; ");
