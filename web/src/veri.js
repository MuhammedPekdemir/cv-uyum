// CV verisi: alanlar, temizleme ve ortak yardımcılar (sablonlar/ALANLAR.md ile aynı adlar)
export const SABLON_ADLARI = { klasik: "Klasik", modern: "Modern", minimal: "Minimal", yaratici: "Yaratıcı", profesyonel: "Profesyonel", zarif: "Zarif" };

// [alan, etiket, örnek, seçenek]
export const KISI = [
  ["ad_soyad", "Ad soyad", "", { oto: "name" }],
  ["unvan", "Unvan veya alan", "Ör. Satış Temsilcisi"],
  ["telefon", "Telefon", "", { oto: "tel", tip: "tel" }],
  ["eposta", "E-posta", "", { oto: "email", tip: "email" }],
  ["konum", "Şehir", "Ör. İzmir", { liste: "iller" }],
];
export const TARIH = [["bas", "Başlangıç", "", { tarih: {} }], ["bit", "Bitiş", "", { tarih: { devam: true } }]];
export const MADDE = ["maddeler", "Neler yaptın? (her satıra bir madde)", "Ör. 3 kişilik ekiple mağazanın stok takibini yönettim.", { cok: true }];
export const LISTELER = [
  { ad: "deneyim", baslik: "İş deneyimi ve staj", birim: "Deneyim", acik: true, alanlar: [["pozisyon", "Pozisyon"], ["kurum", "Şirket veya kurum"], ...TARIH, ["yer", "Şehir", "Ör. İzmir", { liste: "iller" }], MADDE] },
  { ad: "egitim", baslik: "Eğitim", birim: "Eğitim", acik: true, alanlar: [["bolum", "Bölüm", "Ör. İşletme (Lisans)"], ["okul", "Okul"], TARIH[0], ["bit", "Bitiş", "", { tarih: { devam: true, ileri: 7 } }], ["egitim_detay", "Ek bilgi", "Ör. GNO: 3.12"]] },
  { ad: "projeler", baslik: "Projeler", birim: "Proje", alanlar: [["proje_adi", "Proje adı"], ["tarih", "Tarih", "", { tarih: {} }], ["proje_detay", "Kısa bilgi", "Ör. Excel · 3 kişilik ekip"], MADDE] },
  { ad: "yetenekler", baslik: "Yetenekler", birim: "Yetenek grubu", acik: true, alanlar: [["grup", "Grup", "Ör. Ofis programları"], ["yetenekler", "Yetenekler (virgülle ayır)", "Ör. Excel, Word"]] },
  { ad: "diller", baslik: "Diller", birim: "Dil", alanlar: [["dil", "Dil", "Ör. İngilizce"], ["seviye", "Seviye", "Ör. Orta (B1)", { liste: "seviyeler" }]] },
  { ad: "sertifikalar", baslik: "Sertifikalar", birim: "Sertifika", alanlar: [["sertifika", "Sertifika"], ["veren", "Veren kurum"], ["tarih", "Tarih", "", { tarih: {} }]] },
  { ad: "baglantilar", baslik: "Bağlantılar", birim: "Bağlantı", alanlar: [["baglanti", "Adres", "Ör. linkedin.com/in/adsoyad"]] },
  { ad: "diger", baslik: "Diğer", birim: "Bilgi", alanlar: [["etiket", "Başlık", "Ör. Ehliyet"], ["deger", "Bilgi", "Ör. B sınıfı"]] },
];

export const DURUMLAR = { basvurdum: "Başvurdum", gorusme: "Görüşme var", olumlu: "Kabul", olumsuz: "Ret" };

export const yeniId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
export const metin = (v, sinir = 5000) => typeof v === "string" ? v.slice(0, sinir) : "";
export const bosKayit = l => Object.fromEntries(l.alanlar.map(a => [a[0], ""]));

export function ilanYap(h) {
  if (!h || typeof h !== "object") return null;
  const dizi = a => (Array.isArray(a) ? a.slice(0, 60) : []).filter(x => x && typeof x === "object");
  const gereksinimler = dizi(h.gereksinimler).filter(x => ["Z", "T", "Y"].includes(x.tur)).map(x => {
    const kanit = metin(x.kanit, 400).trim(), guc = Math.min(1, Math.max(0, Number(x.guc) || 0));
    return { ad: metin(x.ad, 200) || "?", tur: x.tur, oncelikli: x.oncelikli === true, cins: ["dil", "sure"].includes(x.cins) ? x.cins : "", guc: kanit ? guc : 0, kanit }; // kanıtsız puan sayılmaz
  });
  const zorunlu = gereksinimler.filter(x => x.tur === "Z");
  if (zorunlu.length > 2 && zorunlu.every(x => x.oncelikli)) for (const x of zorunlu) x.oncelikli = false; // hepsi öncelikliyse hiçbiri değildir
  return gereksinimler.length ? { kidemli: h.kidemli === true, gereksinimler, kosullar: dizi(h.kosullar).map(x => ({ ad: metin(x.ad, 200) || "?", durum: ["evet", "hayir"].includes(x.durum) ? x.durum : "bilinmiyor" })) } : null;
}

// Dışarıdan gelen (yedek, tarayıcı kaydı) her CV buradan geçer; bilinmeyen alanlar atılır.
export function cvYap(h) {
  h = h && typeof h === "object" ? h : {};
  const kisi = h.kisi && typeof h.kisi === "object" ? h.kisi : {};
  const cv = {
    id: yeniId(),
    ad: metin(h.ad, 80) || "Ana CV",
    sablon: Object.hasOwn(SABLON_ADLARI, h.sablon) ? h.sablon : "klasik",
    dil: h.dil === "en" ? "en" : "tr",
    ilan: ilanYap(h.ilan),
    egitimOnce: h.egitimOnce === true,
    temel: metin(h.temel, 80), ek: metin(h.ek, 40000), ilanMetni: metin(h.ilanMetni, 20000), // karşılaştırılan CV, kullanıcının yazdığı bilgi, ilan metni
    durum: Object.hasOwn(DURUMLAR, h.durum) ? h.durum : "", durumTarih: metin(h.durumTarih, 20),
    foto: /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(h.foto) ? h.foto : "",
    kisi: Object.fromEntries(KISI.map(a => [a[0], metin(kisi[a[0]], 300)])),
    ozet: metin(h.ozet),
  };
  for (const l of LISTELER) {
    const dizi = Array.isArray(h[l.ad]) ? h[l.ad].slice(0, 100) : [];
    cv[l.ad] = dizi.filter(k => k && typeof k === "object").map(k => Object.fromEntries(l.alanlar.map(a => [a[0], metin(k[a[0]])])));
  }
  return cv;
}
export const doluKayit = k => Object.values(k).some(v => v.trim());
export const doluCv = cv => Boolean(cv.foto || cv.ozet.trim() || doluKayit(cv.kisi) || LISTELER.some(l => cv[l.ad].some(doluKayit)));

// Ayları CV'nin diline çevirir: Jul 2023 ↔ Tem 2023
export const AY = { tr: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"], en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] };
export function ayDuzelt(c) {
  const cevir = s => s.replace(/^(\p{L}{3,})\.?(?=\s+\d{4}\b)/u, (tam, ay) => {
    const i = [AY.tr, AY.en].map(d => d.findIndex(x => ay.toLocaleLowerCase("tr").replace(/ı/g, "i").startsWith(x.toLocaleLowerCase("tr").replace(/ı/g, "i")))).find(n => n >= 0);
    return i === undefined ? tam : AY[c.dil][i];
  }).replace(/^(Günümüz|Halen|Devam ediyor|Present|Current)$/i, c.dil === "en" ? "Present" : "Günümüz");
  for (const l of ["deneyim", "egitim", "projeler", "sertifikalar"]) for (const k of c[l]) for (const a of ["bas", "bit", "tarih"]) if (a in k) k[a] = cevir(k[a].trim());
  return c;
}

export function paketOku(h) {
  if (!h || h.uygulama !== "cv-uyum" || !Array.isArray(h.cvler) || !h.cvler.length) return null;
  return h.cvler.slice(0, 200).map(cvYap);
}

export const maddeAyir = s => s.split("\n").map(x => x.replace(/^\s*[-•*–]\s+/, "").trim()).filter(Boolean).map(madde => ({ madde }));
export const ORNEK = {
  ad: "Örnek CV", sablon: "modern",
  kisi: { ad_soyad: "Elif Yılmaz", unvan: "Mağaza Satış Danışmanı", telefon: "0555 000 00 00", eposta: "elif@example.com", konum: "İzmir" },
  ozet: "4 yıllık mağaza satış deneyimine sahip. Kasa, stok takibi ve müşteri ilişkilerinde çalıştı; yeni başlayan 5 personelin eğitimini üstlendi.",
  deneyim: [
    { pozisyon: "Satış Danışmanı", kurum: "Örnek Giyim", yer: "İzmir", bas: "Mar 2022", bit: "Günümüz", maddeler: "Günde ortalama 60 müşteriye ürün seçiminde danışmanlık veriyorum.\nHaftalık stok sayımını Excel ile takip ediyorum.\nYeni başlayan 5 personeli kasa ve iade işlemlerinde eğittim." },
    { pozisyon: "Kasiyer", kurum: "Örnek Market", yer: "İzmir", bas: "Haz 2020", bit: "Şub 2022", maddeler: "Nakit ve kartlı ödemeleri alıp gün sonu kasa sayımını yaptım.\nRaf düzenini ve fiyat etiketlerini güncelledim." },
  ],
  egitim: [{ bolum: "İşletme (Ön lisans)", okul: "Örnek Üniversitesi", bas: "2018", bit: "2020", egitim_detay: "" }],
  yetenekler: [{ grup: "Programlar", yetenekler: "Excel, Word, kasa programları" }, { grup: "Satış", yetenekler: "Stok takibi, ürün yerleşimi, iade süreci" }],
  diller: [{ dil: "İngilizce", seviye: "Orta (B1)" }],
  diger: [{ etiket: "Ehliyet", deger: "B sınıfı" }],
};
