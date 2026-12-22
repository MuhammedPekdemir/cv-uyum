// Hazır iş cümleleri, tarihler ve bilgilerden özet: hiçbiri uydurmaz, yalnızca seçileni ve yazılanı kullanır
import { AY, doluKayit } from "./veri.js";
import { beceriler, kucuk } from "./puan.js";

// "kısa ad: cümle"; [# geçen hali|sayısız hali], son kelime: bitmiş iş/süren iş
const HAM = {
  "Ofis ve sekreterlik": `Evrak takibi: Gelen ve giden evrakı kaydedip arşivledim/arşivliyorum
Telefon: [Günde ortalama # telefon görüşmesini|Gelen telefonları] karşılayıp ilgili kişiye aktardım/aktarıyorum
Randevu: Yöneticilerin randevu ve toplantı takvimini hazırladım/hazırlıyorum
Rapor: [Ayda # raporu|Düzenli raporları] Excel'de hazırladım/hazırlıyorum
Veri girişi: [Günde ortalama # kaydı|Kayıtları] sisteme girdim/giriyorum
Ziyaretçi: Ziyaretçileri karşılayıp yönlendirdim/yönlendiriyorum`,
  "Satış ve mağaza": `Müşteriye hizmet: [Günde ortalama # müşteriye|Müşterilere] ürün seçiminde yardımcı oldum/oluyorum
Kasa: Nakit ve kartlı ödemeleri aldım/alıyorum
Gün sonu: Gün sonu kasa sayımını yaptım/yapıyorum
Stok sayımı: [Haftada # kez stok|Düzenli stok] sayımı yaptım/yapıyorum
Reyon: Reyon düzenini ve fiyat etiketlerini güncelledim/güncelliyorum
İade: İade ve değişim işlemlerini yürüttüm/yürütüyorum
Yeni çalışan: [Yeni başlayan # kişiye|Yeni başlayanlara] işi öğrettim/öğretiyorum`,
  "Depo ve lojistik": `Sipariş hazırlama: [Günde ortalama # siparişi|Siparişleri] toplayıp sevkiyata hazırladım/hazırlıyorum
Mal kabul: Gelen ürünleri sayıp irsaliyeyle karşılaştırdım/karşılaştırıyorum
Stok sayımı: [Haftada # kez stok|Düzenli stok] sayımı yaptım/yapıyorum
Yükleme: [Günde ortalama # aracın|Araçların] yükleme ve boşaltmasını yaptım/yapıyorum
Forklift: Forklift ile ürün taşıyıp raflara yerleştirdim/yerleştiriyorum
Teslimat: [Günde ortalama # adrese|Müşterilere] teslimat yaptım/yapıyorum
Yeni çalışan: [Yeni başlayan # kişiye|Yeni başlayanlara] depo düzenini öğrettim/öğretiyorum`,
  "Muhasebe ve finans": `Fatura: [Ayda ortalama # faturayı|Faturaları] kaydedip kontrol ettim/ediyorum
Cari hesap: [# müşterinin|Müşterilerin] cari hesabını takip ettim/ediyorum
Mutabakat: Banka ve cari hesap mutabakatlarını yaptım/yapıyorum
Bordro: [# çalışanın|Çalışanların] bordrosunu hazırladım/hazırlıyorum
Beyanname: KDV ve muhtasar beyannamelerinin hazırlığına destek verdim/veriyorum
Tahsilat: Ödeme ve tahsilatları takip ettim/ediyorum`,
  "Yeme içme ve otel": `Masa servisi: [Günde ortalama # masaya|Masalara] servis yaptım/yapıyorum
Sipariş: Siparişleri alıp mutfağa ilettim/iletiyorum
Kasa: Hesap alıp gün sonunda kasayı kapattım/kapatıyorum
İçecek: [Günde ortalama # içecek|Sıcak ve soğuk içecekler] hazırladım/hazırlıyorum
Mutfak: Mutfak ön hazırlığını ve porsiyonlamayı yaptım/yapıyorum
Açılış ve kapanış: Açılış ve kapanış hazırlıklarını yaptım/yapıyorum
Konuk: Konuk giriş ve çıkış işlemlerini yaptım/yapıyorum`,
  "Üretim ve teknik": `Makine: [# makinenin|Makinelerin] ayarını yapıp çalıştırdım/çalıştırıyorum
Üretim: [Vardiyada ortalama # parça|Üretim hattında parça] ürettim/üretiyorum
Kalite kontrol: Ürünlerin ölçü ve kalite kontrolünü yaptım/yapıyorum
Bakım: Makinelerin düzenli bakımını yaptım/yapıyorum
Arıza: Arızaları tespit edip giderdim/gideriyorum
Montaj: Teknik resme göre montaj yaptım/yapıyorum
Paketleme: Ürünleri paketleyip etiketledim/etiketliyorum`,
  "İnşaat ve mimarlık": `Çizim: [# projenin|Projelerin] çizimlerini hazırladım/hazırlıyorum
Şantiye: [# kişilik ekibin|Ekibin] şantiyedeki günlük işini takip ettim/ediyorum
Metraj: Metraj ve keşif hazırladım/hazırlıyorum
Hakediş: Aylık hakediş dosyalarını hazırladım/hazırlıyorum
Malzeme: Malzeme siparişi ve teslimatını takip ettim/ediyorum
Uygulama: Uygulamanın projeye uygunluğunu kontrol ettim/ediyorum`,
  "Yazılım ve bilişim": `Geliştirme: [# kişilik ekipte web|Web] uygulaması geliştirdim/geliştiriyorum
Hata: Hataları bulup düzelttim/düzeltiyorum
Veri tabanı: Veri tabanı sorguları yazıp raporlar hazırladım/hazırlıyorum
Test: Yeni özellikleri test edip belgeledim/belgeliyorum
Destek: [Günde ortalama # kullanıcıya|Kullanıcılara] teknik destek verdim/veriyorum
Kurulum: [# bilgisayarın|Bilgisayarların] kurulumunu ve bakımını yaptım/yapıyorum`,
  "Tasarım ve medya": `Sosyal medya: [Haftada ortalama # görsel|Sosyal medya için görsel] tasarladım/tasarlıyorum
Baskı: Broşür, afiş ve katalog tasarladım/tasarlıyorum
Video: [Ayda ortalama # video|Tanıtım videoları] kurguladım/kurguluyorum
Çekim: Ürün ve etkinlik fotoğrafı çektim/çekiyorum
Kurumsal kimlik: [# marka için logo|Markalar için logo] ve kurumsal kimlik hazırladım/hazırlıyorum
Müşteri: Müşteri isteklerini alıp revizeleri tamamladım/tamamlıyorum`,
  "Pazarlama ve e-ticaret": `Sosyal medya: [# sosyal medya hesabını|Sosyal medya hesaplarını] yönettim/yönetiyorum
Reklam: Google ve Meta reklamlarını kurup takip ettim/ediyorum
Ürün listeleme: [# ürünü|Ürünleri] pazaryerlerine ekleyip güncelledim/güncelliyorum
Sipariş: [Günde ortalama # siparişi|Siparişleri] hazırlayıp kargoya verdim/veriyorum
İçerik: [Haftada # içerik|Blog ve ürün içerikleri] yazdım/yazıyorum
Rapor: Aylık satış ve reklam raporlarını hazırladım/hazırlıyorum`,
  "Sağlık ve bakım": `Hasta bakımı: [Günde ortalama # hastanın|Hastaların] bakımını yaptım/yapıyorum
Hasta kaydı: Hasta kabul ve kayıt işlemlerini yaptım/yapıyorum
Vital bulgu: Tansiyon, ateş ve nabız takibi yaptım/yapıyorum
Randevu: [Günde ortalama # randevuyu|Randevuları] planladım/planlıyorum
Günlük bakım: Beslenme, hijyen ve ilaç saatlerini takip ettim/ediyorum
Sterilizasyon: Alet ve ortam sterilizasyonunu yaptım/yapıyorum`,
  "Eğitim": `Ders: [# kişilik sınıfa|Öğrencilere] ders verdim/veriyorum
Plan: Haftalık ders planlarını hazırladım/hazırlıyorum
Sınav: Sınav hazırlayıp sonuçları değerlendirdim/değerlendiriyorum
Veli: Velilerle düzenli görüşmeler yaptım/yapıyorum
Etkinlik: Yaş grubuna uygun etkinlikler hazırladım/hazırlıyorum
Özel ders: [# öğrenciye|Öğrencilere] özel ders verdim/veriyorum`,
  "Güvenlik ve temizlik": `Devriye: [Vardiyada # kez|Düzenli olarak] devriye attım/atıyorum
Kamera: [# kamerayı|Güvenlik kameralarını] izleyip olayları raporladım/raporluyorum
Giriş çıkış: Ziyaretçi ve araç giriş çıkışını kaydettim/kaydediyorum
Temizlik: [# katlı binanın|Ortak alanların] temizliğini yaptım/yapıyorum
Malzeme: Temizlik malzemelerinin takibini yaptım/yapıyorum
Bahçe: Bahçe bakımı ve sulama yaptım/yapıyorum`,
  "Çağrı merkezi ve destek": `Gelen çağrı: [Günde ortalama # çağrıyı|Gelen çağrıları] cevapladım/cevaplıyorum
Dış arama: [Günde ortalama # dış arama|Bilgilendirme ve satış için dış arama] yaptım/yapıyorum
Şikâyet: Şikâyetleri kaydedip çözümünü takip ettim/ediyorum
Canlı destek: Canlı destek ve e-posta mesajlarını yanıtladım/yanıtlıyorum
Kayıt: Görüşme notlarını CRM'e kaydettim/kaydediyorum
Yeni çalışan: [Yeni başlayan # kişiye|Yeni başlayanlara] eğitim verdim/veriyorum`,
  "İnsan kaynakları": `İşe alım: [Ayda ortalama # adayla|Adaylarla] ön görüşme yaptım/yapıyorum
İlan: İş ilanlarını hazırlayıp başvuruları inceledim/inceliyorum
Özlük: [# çalışanın|Çalışanların] özlük dosyasını takip ettim/ediyorum
Bordro: Puantaj ve bordro hazırlığını yaptım/yapıyorum
İşe başlatma: İşe giriş ve çıkış bildirimlerini yaptım/yapıyorum
Eğitim: Çalışan eğitimlerini planladım/planlıyorum`,
};
export const CUMLELER = Object.fromEntries(Object.entries(HAM).map(([alan, y]) => [alan, y.split("\n").map(s => { const i = s.indexOf(": "); return { ad: s.slice(0, i), kalip: s.slice(i + 2) }; })]));
export const sayiIster = kalip => kalip.includes("#");
export function cumleKur(kalip, sayi, suren) {
  const s = kalip.replace(/\[([^|]*)\|([^\]]*)\]/, (_, a, b) => sayi ? a.replace("#", sayi) : b), i = s.lastIndexOf(" ") + 1;
  return s.slice(0, i) + s.slice(i).split("/")[suren ? 1 : 0] + ".";
}
export const maddeEkle = (maddeler, cumle) => [maddeler.trimEnd(), cumle].filter(Boolean).join("\n");
// Cümle zaten eklendiyse yeniden önerilmesin
export function eklenmis(maddeler, kalip) {
  const kac = x => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), i = kalip.lastIndexOf(" ") + 1, son = kalip.slice(i).split("/").map(kac).join("|");
  const bas = kalip.slice(0, i).split(/(\[[^\]]*\])/).map(x => x[0] === "[" ? "(?:" + x.slice(1, -1).split("|").map(y => kac(y).replace("#", "[\\d.]+")).join("|") + ")" : kac(x)).join("");
  return new RegExp(`${bas}(?:${son})`).test(maddeler);
}

/* ---------- Tarihler ---------- */
export const surer = s => /^(günümüz|halen|devam ediyor|present|current)$/i.test((s || "").trim());
// "Mar 2021" → { ay: 2, yil: 2021 }, "2021" → { ay: -1, yil: 2021 }, "" → boş, okunamazsa null
export function tarihOku(s) {
  s = (s || "").trim(); if (!s) return { ay: -1, yil: 0 };
  const m = s.match(/^(?:(\p{L}{3})\p{L}*\.?\s+)?((?:19|20)\d{2})$/u); if (!m) return null;
  const ay = m[1] ? [AY.tr, AY.en].map(d => d.findIndex(x => kucuk(x) === kucuk(m[1]))).find(i => i >= 0) ?? -2 : -1;
  return ay === -2 ? null : { ay, yil: Number(m[2]) };
}
export const tarihYaz = (ay, yil, dil = "tr") => yil ? (ay >= 0 ? AY[dil][ay] + " " : "") + yil : "";
const bugun = () => { const t = new Date(); return t.getFullYear() * 12 + t.getMonth(); };
// Ay sayısı olarak; yalnızca yıl yazılmışsa ay bilinmediği için null
const aySayi = s => { if (surer(s)) return bugun(); const t = tarihOku(s); return t && t.yil && t.ay >= 0 ? t.yil * 12 + t.ay : null; };
export function tersTarih(k) {
  const a = tarihOku(k.bas), b = surer(k.bit) ? null : tarihOku(k.bit); if (!a?.yil || !b?.yil) return false;
  return b.yil < a.yil || (b.yil === a.yil && a.ay >= 0 && b.ay >= 0 && b.ay < a.ay);
}
const stajMi = k => /staj|intern/i.test(k.pozisyon);
// Staj dışındaki işlerin toplam ayı; çakışan dönemler bir kez sayılır, tarihi eksik iş varsa 0
export function toplamAy(isler) {
  const a = isler.filter(k => doluKayit(k) && !stajMi(k)).map(k => [aySayi(k.bas), aySayi(k.bit)]);
  if (!a.length || a.some(([x, y]) => x === null || y === null || y < x)) return 0;
  let toplam = 0, son = -Infinity;
  for (const [x, y] of a.sort((p, q) => p[0] - q[0])) { toplam += Math.max(0, y - Math.max(x, son)); son = Math.max(son, y); }
  return toplam;
}
const sureYaz = ay => [ay >= 12 ? `${Math.floor(ay / 12)} yıl` : "", ay % 12 ? `${ay % 12} ay` : ""].filter(Boolean).join(" ");

/* ---------- Bilgilerden özet (yapay zekâsız) ---------- */
export function ozetKur(c) {
  if (c.dil === "en") return "";
  const r = [], isler = c.deneyim.filter(k => k.pozisyon.trim()), son = isler.find(k => surer(k.bit)) || isler[0], unvan = c.kisi.unvan.trim() || son?.pozisyon.trim(), ay = toplamAy(c.deneyim), okul = c.egitim.find(doluKayit);
  if (ay >= 3) r.push(`Toplam ${sureYaz(ay)} iş deneyimine sahip ${unvan}.`.replace(" undefined", " çalışan"));
  if (son && son.kurum.trim()) r.push(`${son.kurum.trim()} bünyesinde ${son.pozisyon.trim()} olarak ${surer(son.bit) ? "çalışıyor" : stajMi(son) ? "staj yaptı" : "çalıştı"}.`);
  if (okul && okul.okul.trim()) {
    const b = tarihOku(okul.bit), bolum = /^lise$/i.test(okul.bolum.trim()) ? "" : okul.bolum.trim(), neresi = [okul.okul.trim(), bolum].filter(Boolean).join(", ");
    if (b?.yil) r.push(`${neresi} ${b.yil * 12 + Math.max(b.ay, 0) <= bugun() ? "mezunu" : "öğrencisi"}.`); else r.push(`${neresi} eğitimi aldı.`);
  }
  const b = [...new Set(beceriler({ yetenekler: c.yetenekler.map(k => ({ yetenekler: k.yetenekler.replace(/[^,;(]*\((?:temel|başlangıç)[^)]*\)/gi, "") })) }))].slice(0, 4); // "(temel)" olanlar öne çıkarılmaz
  if (b.length) r.push(`${b.length > 1 ? b.slice(0, -1).join(", ") + " ve " + b.at(-1) : b[0]} becerilerine sahip.`.replace(/^([^,]*) becerilerine/, (t, x) => b.length > 1 ? t : `${x} becerisine`));
  return r.length > 1 || ay >= 3 ? r.join(" ") : "";
}

export const ILLER = "Adana,Adıyaman,Afyonkarahisar,Ağrı,Aksaray,Amasya,Ankara,Antalya,Ardahan,Artvin,Aydın,Balıkesir,Bartın,Batman,Bayburt,Bilecik,Bingöl,Bitlis,Bolu,Burdur,Bursa,Çanakkale,Çankırı,Çorum,Denizli,Diyarbakır,Düzce,Edirne,Elazığ,Erzincan,Erzurum,Eskişehir,Gaziantep,Giresun,Gümüşhane,Hakkâri,Hatay,Iğdır,Isparta,İstanbul,İzmir,Kahramanmaraş,Karabük,Karaman,Kars,Kastamonu,Kayseri,Kilis,Kırıkkale,Kırklareli,Kırşehir,Kocaeli,Konya,Kütahya,Malatya,Manisa,Mardin,Mersin,Muğla,Muş,Nevşehir,Niğde,Ordu,Osmaniye,Rize,Sakarya,Samsun,Şanlıurfa,Siirt,Sinop,Sivas,Şırnak,Tekirdağ,Tokat,Trabzon,Tunceli,Uşak,Van,Yalova,Yozgat,Zonguldak".split(",");
