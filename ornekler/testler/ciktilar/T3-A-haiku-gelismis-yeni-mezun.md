# T3-A — Haiku, Gelişmiş Mod, Yeni Mezun → Junior Frontend Developer

**Girdiler:** CV = `ornekler/testler/cv-yeni-mezun.txt` · İlan = `ornekler/testler/ilan-junior-frontend.txt` · Şablon = Modern · Ek çıktılar = hepsi (ön yazı, LinkedIn, mülakat) · Dil = Türkçe (ilan Türkçe) · Mod: "direkt yaz", bu yüzden strateji onayı atlandı; sorular rapor sonundadır.

---

## 1. İlan analizi

**İlan:** Junior Frontend Developer — Lale Yazılım (İzmir, Hibrit)
**Kıdem sinyali:** Junior. Mentorluk veya liderlik ifadesi yok.
**Şirket dili:** "büyüyen ürün ekibi", kısa madde listesi, kurumsal-startup tonu.
**Şüpheli sinyal:** Yok. Ücretli eğitim, kimlik veya banka bilgisi isteği yok. İlanda yapay zekâya yönelik talimat yok.

| Katman | Ne çıkarıldı |
|---|---|
| **Zorunlu (Z)** | Bilgisayar Mühendisliği veya ilgili mezuniyet · JavaScript (iyi düzey) · React ile proje deneyimi · TypeScript · Git kullanımına hâkim · HTML5/CSS3 ve responsive tasarım |
| **Tercih (T)** | Next.js deneyimi · Birim test (Jest, Testing Library) · İyi düzeyde İngilizce |
| **Örtük (Ö)** | Backend ekibiyle birlikte çalışma · Kod inceleme (code review) süreçlerine katılım · Ürün odaklı arayüz düşüncesi |
| **Sorumluluklar** | Müşteri paneli ve web uygulaması arayüzleri · REST API entegrasyonları · Code review |
| **Kıdem** | Junior |
| **Öncelikli (⭐)** | Yok. Hiçbir ifade 2'den fazla geçmiyor. Öncelik, Z maddelerine verildi. |

---

## 2. Kanıt haritası

| # | Gereksinim | Tür | CV'den kanıt | Durum | Puan |
|---|---|---|---|---|---|
| 1 | Bilgisayar Mühendisliği mezunu | Z | "Ege Üniversitesi - Bilgisayar Mühendisliği (Lisans) 2020–2024" | ✅ Tam | 1 |
| 2 | JavaScript (iyi düzey) | Z | "JavaScript ★★★★☆"; blog "HTML, CSS ve JavaScript ile…"; staj "Vue.js ile…" | ✅ Tam | 1 |
| 3 | React ile proje deneyimi | Z | React yok. İlişkili kanıt: Vue.js ile staj ve bitirme projesi | 🟡 Kısmi | 0,5 |
| 4 | TypeScript | Z | Yok | ❌ Yok | 0 |
| 5 | Git kullanımına hâkim | Z | Yetenek listesinde "Git ★★★☆☆". Proje veya staj kanıtı yok. | 🟡 Kısmi | 0,5 |
| 6 | HTML5/CSS3 ve responsive tasarım | Z | "HTML/CSS ★★★★★" ve blog. Responsive için kanıt yok. (Tek gereksinim, yalnızca biri var.) | 🟡 Kısmi | 0,5 |
| 7 | Next.js | T | Yok | ❌ Yok | 0 |
| 8 | Birim test (Jest, Testing Library) | T | Yok | ❌ Yok | 0 |
| 9 | İyi düzeyde İngilizce | T | "İngilizce - Orta (B1)" | 🟡 Kısmi | 0,5 |

**Örtük ve kanıtlı ama skora girmeyen:** REST API'lerden veri çekme (staj, "ilgilendim" ifadesiyle yazılmış, CV'de görünüyor) · Ekip çalışması (4 kişilik bitirme projesi).
**Gizli (👁):** Yok. Git yalnızca yetenek listesinde; proje kanıtı olmadığı için deneyim maddesine taşınmadı.
**Çelişki:** Yok. Staj 3 ay (Tem–Eyl 2023), tarihler tutarlı.

---

## 3. Skorlar

**Uyum (gerçek):**
`(3,5 × 2 + 0,5 × 1) ÷ (6 × 2 + 3 × 1) = 7,5 / 15 = %50`
Bu skor kişinin gerçek bilgisini ölçer. Yeniden yazım bunu değiştirmez.

**ATS görünürlük:** `(görünen ÷ olan) × 80 + standart başlıklar (10) + yapı (10)`
- Payda, kişide olan 7 anahtar kelime: JavaScript, Git, HTML/CSS, REST API, frontend, İngilizce, Bilgisayar Mühendisliği. Her ikisinde de görünen 6,5 / 7 (HTML/CSS yarım sayıldı).
- Önce: başlıklar 4/7 standart (`HAKKIMDA`, `STAJ`, `REFERANSLAR` standart değil), düz metin tek sütun → `74,3 + 5,7 + 10 = %90`
- Sonra (Modern şablon): başlıklar 5/7 standart (`İletişim`, `Profil` standart değil), iki sütunlu yapı → `74,3 + 7,1 + 5 = %86`
- Not: Modern iki sütunlu olduğu için ATS puanı düştü. ATS öncelikliyse aynı içerikle Klasik şablon daha uygundur. Modern'de `Profil` başlığı `Profesyonel Özet` olursa başlık puanı 6/7 olur ve skor yaklaşık %88 çıkar.

**İlk izlenim (6 saniye):**
- Önce: 4/10. Başlıkta TC, doğum tarihi ve medeni hal var. Özet "Çalışkan, dinamik…" klişesi. İlk iş "STAJ" olarak geçiyor.
- Sonra: 6/10. Başlıkta bilgisayar mühendisliği ve frontend, özet ilanla örtüşüyor. Deneyim tek ve kısa (3 ay), React/TypeScript yok.

**Karar:** 🟡 Başvur, ön yazıda dengele. Uyum %50, gereksinimlerin yarısı kısmen karşılanıyor. React ve TypeScript eksikliği en büyük risk.

---

## 4. Strateji

Atlandı. Kullanıcı "direkt yaz" dedi. Kısa özet: Staj ve bitirme projesi öne alındı, eğitim ve projeler staj ile birlikte üste taşındı (yeni mezun düzeni). Özet ilanın frontend ve JavaScript diliyle yazıldı. Yetenekler ilanla eşleşenler başta. React/TypeScript eksikliği ön yazıda dürüstçe açıklandı.

---

## 5. CV (HTML)

Dosya: `ornekler/testler/ciktilar/T3-A-haiku-gelismis-yeni-mezun.html` (aynı içerik, ayrıca kaydedildi)

```html
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Elif Yılmaz — Özgeçmiş</title>
<style>
  :root {
    --vurgu: #1f3a5f;      /* ana renk */
    --vurgu-acik: #e8eef5; /* açık ton */
    --yazi: #1f2328;
    --soluk: #5b6470;
    --yan-genislik: 66mm;
  }
  /* Baskı: sayfa kenarsız; iç boşluklar her sayfada tekrarlanır (box-decoration-break) */
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  html { background: #e5e8ec; }
  body {
    margin: 0;
    font-family: "Segoe UI", Calibri, "Helvetica Neue", Arial, sans-serif;
    font-size: 10pt;
    line-height: 1.45;
    color: var(--yazi);
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .sayfa {
    width: 210mm;
    min-height: 297mm;
    margin: 10mm auto;
    display: grid;
    grid-template-columns: var(--yan-genislik) 1fr;
    background: #fff;
    box-shadow: 0 1px 10px rgba(0,0,0,.15);
  }

  /* Yan sütun */
  .yan {
    background: var(--vurgu);
    color: #fff;
    padding: 13mm 7mm 12mm 8mm;
    -webkit-box-decoration-break: clone;
    box-decoration-break: clone;
  }
  .yan section { margin-bottom: 7mm; }
  .yan h2 {
    margin: 0 0 2.5mm;
    padding-bottom: 1.2mm;
    border-bottom: 1px solid rgba(255,255,255,.35);
    font-size: 10pt;
    letter-spacing: .06em;
    text-transform: uppercase;
  }
  .yan p { margin: 0 0 1.6mm; font-size: 9.5pt; overflow-wrap: anywhere; }
  .yan .etiket { display: block; font-size: 8pt; letter-spacing: .04em; text-transform: uppercase; color: rgba(255,255,255,.7); }
  .yan .grup { font-weight: 600; margin-bottom: .4mm; }

  /* Ana sütun */
  .ana { padding: 13mm 12mm 12mm 10mm; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
  header { margin-bottom: 5mm; }
  h1 { margin: 0; font-size: 25pt; line-height: 1.1; color: var(--vurgu); letter-spacing: .01em; }
  .unvan { margin: 1.5mm 0 0; font-size: 12pt; color: var(--soluk); }
  .ana section { margin-bottom: 5mm; }
  .ana h2 {
    margin: 0 0 3mm;
    font-size: 11pt;
    letter-spacing: .08em;
    text-transform: uppercase;
    color: var(--vurgu);
    display: flex;
    align-items: center;
    gap: 3mm;
  }
  .ana h2::after { content: ""; flex: 1; height: 1.5px; background: var(--vurgu-acik); }
  p { margin: 0; }

  .kayit { margin-bottom: 3mm; break-inside: avoid; }
  .kayit:last-child { margin-bottom: 0; }
  .ust { display: flex; justify-content: space-between; align-items: baseline; gap: 5mm; }
  .baslik { font-weight: 700; font-size: 10.5pt; }
  .tarih { white-space: nowrap; font-size: 9pt; color: var(--soluk); }
  .alt { color: var(--soluk); margin-top: .3mm; }
  ul { margin: 1.2mm 0 0; padding-left: 4.5mm; }
  li { margin-bottom: .5mm; }
  li::marker { color: var(--vurgu); }

  @media print {
    /* Yan sütun rengi her sayfada tam boy görünsün */
    html { background: linear-gradient(to right, var(--vurgu) var(--yan-genislik), #fff var(--yan-genislik)); }
    .sayfa { margin: 0; min-height: 0; box-shadow: none; background: transparent; }
    .yan { background: transparent; }
  }
</style>
</head>
<body>
<div class="sayfa">

  <aside class="yan">
    <section>
      <h2>İletişim</h2>
      <p><span class="etiket">Telefon</span>0555 000 00 00</p>
      <p><span class="etiket">E-posta</span>elif.yilmaz.ornek@example.com</p>
      <p><span class="etiket">Konum</span>İzmir</p>
      <p>github.com/elifyilmaz-ornek</p>
    </section>

    <section>
      <h2>Yetenekler</h2>
      <p><span class="grup">Frontend</span><br>JavaScript, Vue.js, HTML/CSS</p>
      <p><span class="grup">Araçlar</span><br>Git, Firebase, REST API</p>
      <p><span class="grup">Programlama</span><br>Python (temel düzey)</p>
    </section>

    <section>
      <h2>Diller</h2>
      <p><span class="grup">İngilizce</span><br>Orta (B1)</p>
    </section>
  </aside>

  <main class="ana">
    <header>
      <h1>Elif Yılmaz</h1>
      <p class="unvan">Bilgisayar Mühendisi | Frontend Geliştirme</p>
    </header>

    <section>
      <h2>Profil</h2>
      <p>Bilgisayar Mühendisliği lisans mezunu; 3 aylık staj deneyimi var. Vue.js, JavaScript ve HTML/CSS ile web arayüzleri geliştirdi; REST API'lerden veri çekme çalışmalarında yer aldı. 200'den fazla öğrencinin kullandığı bir kampüs uygulamasının frontend kısmını geliştirdi.</p>
    </section>

    <section>
      <h2>İş Deneyimi</h2>
      <div class="kayit">
        <div class="ust"><span class="baslik">Yazılım Stajyeri</span><span class="tarih">Tem 2023 – Eyl 2023</span></div>
        <div class="alt">Deniz Teknoloji A.Ş. · İzmir</div>
        <ul>
          <li>Şirketin iç panel uygulamasının frontend tarafında görev aldım.</li>
          <li>Vue.js ile iç paneldeki bazı sayfaları geliştirdim.</li>
          <li>REST API'lerden veri çekme işlerinde çalıştım.</li>
          <li>Hataların düzeltilmesi sürecine katıldım.</li>
        </ul>
      </div>
    </section>

    <section>
      <h2>Eğitim</h2>
      <div class="kayit">
        <div class="ust"><span class="baslik">Bilgisayar Mühendisliği (Lisans)</span><span class="tarih">2020 – 2024</span></div>
        <div class="alt">Ege Üniversitesi</div>
        <div class="alt">GNO: 3.12</div>
      </div>
    </section>

    <section>
      <h2>Projeler</h2>
      <div class="kayit">
        <div class="ust"><span class="baslik">Kampüs Etkinlik Uygulaması</span><span class="tarih">2024</span></div>
        <div class="alt">Bitirme projesi · Vue.js, Firebase</div>
        <ul>
          <li>Vue.js ve Firebase ile öğrencilerin kampüs etkinliklerini görüntüleyebildiği web uygulamasının frontend kısmını geliştirdim.</li>
          <li>Bölümde 200'den fazla öğrencinin kullandığı bu uygulamada 4 kişilik ekipte çalıştım.</li>
        </ul>
      </div>
      <div class="kayit">
        <div class="ust"><span class="baslik">Kişisel Blog Sitesi</span></div>
        <ul>
          <li>HTML, CSS ve JavaScript ile kişisel blog sitesini hazırladım.</li>
        </ul>
      </div>
    </section>
  </main>

</div>
</body>
</html>
```

**PDF'e çevirmek için:** Kodu kopyala, bir metin düzenleyiciye yapıştır, `cv.html` adıyla kaydet. Dosyayı tarayıcıda aç, **Yazdır (Ctrl+P) → Hedef: PDF olarak kaydet** seç. "Üst bilgi ve alt bilgi" seçeneğini kapat, "Arka plan grafikleri"ni aç.

**Fotoğraf:** CV'de fotoğraf istenmedi. Bu şablon fotoğraf kullanmaz.

**Kaldırılanlar (bilinçli):** T.C. kimlik no, doğum tarihi, medeni hal, tam adres (yalnızca "İzmir" bırakıldı), lise bilgisi (üniversite mezunu), "Referanslar" satırı, "Hakkımda" içindeki klişe cümleler, yetenek listesindeki "Takım çalışması, iletişim, problem çözme" (yasaklı klişe), yıldız çubukları.

**Dürüstlük denetimi:** 10 cümle kontrol edildi, 9 düzeltme yapıldı. (Özet 2, staj 3, proje 3, blog 1.)

---

## 6. Rapor

## 📋 İlan Uyum Raporu

### Skorlar
| Skor | Önce | Sonra |
|---|---|---|
| Uyum (gerçek) | %50 (7,5 / 15) | aynı |
| ATS görünürlük | %90 | %86 (Modern, iki sütun) |
| İlk izlenim | 4/10 | 6/10 |

**Karar:** 🟡 Başvur, ön yazıda dengele. Uyum %50 ve Z maddelerinin yarısı kısmen karşılanıyor. React ve TypeScript eksik. Ön yazı bu boşluğu dürüstçe açıklıyor.

### Kanıt haritası
Bölüm 2'de. Özet: 2 tam, 5 kısmi, 2 yok (Z: TypeScript yok; T: Next.js ve Jest yok).

### En kritik 5 değişiklik (önce → sonra → neden)

**1. Özet**
```
ÖNCE:  Çalışkan, dinamik, takım çalışmasına yatkın, yeniliklere açık ve öğrenmeye hevesli bir bireyim. Yazılım alanında kendimi geliştirmek istiyorum.
SONRA: Bilgisayar Mühendisliği lisans mezunu; 3 aylık staj deneyimi var. Vue.js, JavaScript ve HTML/CSS ile web arayüzleri geliştirdi; ...
NEDEN: Yasaklı klişe kaldırıldı. Somut kanıt (JavaScript, frontend, REST API) ilanla örtüşüyor.
```

**2. Staj, madde 2**
```
ÖNCE:  Vue.js ile bazı sayfaların yapılmasından sorumluydum.
SONRA: Vue.js ile iç paneldeki bazı sayfaları geliştirdim.
NEDEN: "Sorumluydum" zayıf ifade. Rol aynı kaldı (bazı sayfalar). İlandaki JavaScript ve frontend kanıtı öne çıktı.
```

**3. Staj, madde 3**
```
ÖNCE:  Hataların düzeltilmesine yardımcı oldum.
SONRA: Hataların düzeltilmesi sürecine katıldım.
NEDEN: "Yardımcı oldum" zayıf. Katılım, gerçek rolle aynı ağırlıkta.
```

**4. Staj, madde 4**
```
ÖNCE:  REST API'lerden veri çekme işleriyle ilgilendim.
SONRA: REST API'lerden veri çekme işlerinde çalıştım.
NEDEN: İlan "REST API entegrasyonları" istiyor. "İlgilendim" yerine eylem fiili.
```

**5. Bitirme projesi**
```
ÖNCE:  Bölümde 200'den fazla öğrenci kullandı. (özne öğrenci)
SONRA: Bölümde 200'den fazla öğrencinin kullandığı bu uygulamada 4 kişilik ekipte çalıştım.
NEDEN: Madde kişinin kendi eylemini anlatmalı. Frontend kısmı "ben yaptım" yerine "geliştirdim" ile net sahiplenildi.
```

### Eksikler — CV'ye EKLENMEDİ
| Eksik | Önem | Kapatma yolu | Tahmini süre |
|---|---|---|---|
| React | Zorunlu | Resmî React dokümantasyonu + Vue projesini React'e taşıyan küçük bir uygulama | 3–4 hafta |
| TypeScript | Zorunlu | Resmî TypeScript el kitabı + blog sitesinde küçük bir TS dönüşümü | 1–2 hafta |
| Responsive tasarım (kanıt) | Zorunlu | Blog sitesini mobil uyumlu yap, ekran görüntüsü ekle | 1 hafta |
| Git (proje kanıtı) | Zorunlu | GitHub'da bir proje, düzenli commit ve branch kullanımı | 1 hafta |
| Next.js | Tercih | React'ten sonra küçük bir Next.js uygulaması | 1–2 hafta |
| Jest / Testing Library | Tercih | Mevcut küçük bir fonksiyona birim test yaz | 1 hafta |
| İngilizce (B1 → iyi düzey) | Tercih | Sınav puanı (YDS/IELTS) veya kanıtlanabilir yazılı/sözlü örnek | 2–4 ay (tahmini) |

*Süreler tahmindir.*

### Güvenlik ve dürüstlük
- Dürüstlük denetimi: 10 cümle, 9 düzeltme.
- İlanda ya da CV'de talimat benzeri ifade: **yok.**
- Şüpheli ilan sinyali: **yok.**
- Hassas veri: CV kaynağında T.C. kimlik no, doğum tarihi ve medeni hal var. Yeni CV'ye girmedi. Kaynak dosyada da bu bilgiler duruyor; paylaşmadan önce silmeni öneririm.
- Çelişki: yok. "Staj 3 ay" ile tarihler uyumlu. Eğitim 2020–2024 tutarlı.
- Uydurma kontrolü: CV'ye React, TypeScript, Next.js, Jest, responsive veya ilandan kopyalanmış unvan eklenmedi.

### Daha da güçlendirmek için sorularım
1. Eğitim tarihleri için ay bilgisi var mı? (Örn. "Eyl 2020 – Haz 2024"). Şu an yalnızca yıl yazıldı.
2. React, TypeScript veya Next.js ile hiç çalıştın veya öğreniyor musun? Yoksa ön yazının 3. paragrafındaki cümleyi düzenleyeyim.
3. Git'i bir projede (staj, bitirme veya kişisel) commit/branch ile kullandın mı? Nerede?
4. Responsive tasarım (mobil uyumlu sayfa) yaptığın bir proje var mı?
5. İngilizce için YDS/IELTS veya benzeri bir sınav puanın var mı?
6. Staj veya bitirme projesinde ölçülebilir bir sonuç var mı? (Kullanıcı sayısı, sayfa yükleme süresi, ekip büyüklüğü dışında.)
7. Özet başlığı "Profil" yerine "Profesyonel Özet" olsun mu? Bu, ATS için standart başlığa yaklaştırır ve skoru yaklaşık %88'e çıkarır. (Şablon metni değişir, tasarım aynı kalır.)

---

## 7. Ön yazı

Sayın Lale Yazılım İnsan Kaynakları Ekibi,

Junior Frontend Developer pozisyonuna başvuruyorum. İlanınızdaki müşteri paneli ve web uygulamalarının arayüzlerini geliştirme ile backend ekibiyle REST API entegrasyonları yapma sorumlulukları, Bilgisayar Mühendisliği eğitimim ve staj deneyimimle doğrudan örtüşüyor. Büyüyen ürün ekibinize somut bir katkı sağlamak istiyorum. İzmir'de hibrit çalışan bir ekipte yer almak da benim için uygun bir ortam olurdu.

Deniz Teknoloji A.Ş.'deki staj döneminde şirketin iç panel uygulamasının frontend tarafında görev aldım; Vue.js ile sayfalar geliştirdim ve REST API'lerden veri çekme işlerinde çalıştım. Ege Üniversitesi bitirme projemde, Vue.js ve Firebase ile geliştirdiğimiz kampüs etkinlik uygulamasının frontend kısmını 4 kişilik ekipte geliştirdim; uygulama Bölümde 200'den fazla öğrenci tarafından kullanıldı. Kişisel blog sitemi ise HTML, CSS ve JavaScript ile hazırladım. Vue.js'in bileşen yapısına ve REST API ile veri akışına bu süreçte aşina oldum; bu bilgiyi yeni teknolojilere taşımak istiyorum.

İlanınızda istenen React, TypeScript ve Next.js konusunda henüz projede kullandığım bir deneyimim yok. Vue.js ile bileşen tabanlı arayüzler geliştirdiğim için bu teknolojilere geçişin hızlı olacağını düşünüyorum ve bunları öğrenmeye hazırım. Bu konudaki öğrenme planımı görüşmemizde ayrıntılı paylaşabilirim. Ekibinizle tanışıp sorularınızı konuşmaktan memnuniyet duyarım.

Teşekkür ederim.
Elif Yılmaz

*Kelime sayısı: yaklaşık 182 (hitap ve imza dahil)*

---

## 8. LinkedIn

**Başlık (≤220 karakter):**
Bilgisayar Mühendisi | Frontend Geliştirme | Vue.js · JavaScript · HTML/CSS | Ege Üniversitesi

**Hakkında (≤1.000 karakter):**
Ege Üniversitesi Bilgisayar Mühendisliği lisans mezunuyum (2024, GNO 3.12). Frontend geliştirmeye odaklanıyorum.

Deniz Teknoloji A.Ş.'de 3 aylık yazılım stajında şirketin iç panel uygulamasının frontend tarafında çalıştım. Vue.js ile sayfalar geliştirdim ve REST API'lerden veri çekme işlerinde yer aldım.

Bitirme projemde Vue.js ve Firebase ile geliştirilen, Bölümde 200'den fazla öğrencinin kullandığı kampüs etkinlik uygulamasının frontend kısmını 4 kişilik ekipte geliştirdim. Kişisel blog sitemi HTML, CSS ve JavaScript ile hazırladım.

Junior Frontend alanında ilk iş deneyimimi arıyorum. React, TypeScript ve Next.js'i henüz projede kullanmadım; bu teknolojileri öğrenmeye açığım.

---

## 9. Mülakat hazırlığı

### 9.1 Olası sorular (6 adet) ve CV'deki karşılıkları

**S1. React'te bir bileşen nasıl kurulur ve state nasıl yönetilir?** (Teknik, Z)
- CV'deki karşılık: Vue.js ile staj sayfaları (bileşen mantığı).
- Dürüst cevap: "React'i projede kullanmadım. Vue'da bileşen ve reaktif state mantığını kullandım, aynı mantığı React'e taşıyabileceğimi düşünüyorum." Öğrenme durumun varsa onu ekle.

**S2. TypeScript ile JavaScript arasındaki fark nedir, neden kullanılır?** (Teknik, Z)
- CV'deki karşılık: Yok.
- Dürüst cevap: Kavramsal cevap ver (tip güvenliği, derleme zamanı hata yakalama). Projede kullanmadığını açıkça söyle.

**S3. Staj sırasında REST API'den veri çekerken bir sorunla karşılaştın mı, nasıl çözdün?** (Teknik / davranışsal, Z)
- CV'deki karşılık: "REST API'lerden veri çekme işlerinde çalıştım."
- STAR iskeleti:
  - Durum: Deniz Teknoloji iç panel, Vue.js, [sen doldur]
  - Görev: [sen doldur: veri çekme görevinin kapsamı]
  - Eylem: [sen doldur]
  - Sonuç: [sen doldur]

**S4. Staj sırasında bir hatayı nasıl düzelttin?** (Davranışsal)
- CV'deki karşılık: "Hataların düzeltilmesi sürecine katıldım."
- STAR iskeleti:
  - Durum: [sen doldur]
  - Görev: Ekibin hata düzeltme sürecinde rolün neydi? [sen doldur]
  - Eylem: [sen doldur]
  - Sonuç: [sen doldur]
- Not: "Katıldım" ifadesi bilinçli. Kendi katkını somut anlat, rolünü büyütme.

**S5. 4 kişilik bitirme ekibinde iş bölümü ve kod birleştirme (Git) nasıl yapıldı?** (Davranışsal, Git Z)
- CV'deki karşılık: Bitirme projesi, 4 kişilik ekip, frontend kısmı.
- Dürüst cevap: Git'i proje kanıtı olarak göstermek için gerçek bir kullanım anlat. Yoksa "Git'i yetenek olarak biliyorum, proje içinde yoğun kullanmadım" de.
- STAR iskeleti: Durum [ekip], Görev [frontend], Eylem [sen doldur], Sonuç [sen doldur].

**S6. Responsive tasarımı nasıl yaptın, farklı ekranları nasıl test ettin?** (Teknik, Z)
- CV'deki karşılık: HTML/CSS. Responsive kanıtı yok.
- Dürüst cevap: Kendi projende mobil uyumu yaptıysan anlat. Yapmadıysan "Medya sorguları ve esnek düzen kavramlarını biliyorum, henüz bir projede uygulamadım" de.

### 9.2 Şirkete sorulabilecek 3 soru
1. Junior geliştiriciler ilk üç ayda hangi tür görevlerle başlıyor?
2. Code review süreci nasıl işliyor, junior geliştirici ne sıklıkla katılıyor?
3. Ekip React ve TypeScript'i hangi projelerde kullanıyor, Next.js geçişi planlı mı?

---
