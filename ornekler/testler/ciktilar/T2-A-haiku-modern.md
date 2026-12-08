```html
<!DOCTYPE html>
<!--
  CV Uyum — Modern şablon
  Solda renkli yan sütun (iletişim, yetenekler, diller), sağda ana içerik.
  Rengi değiştirmek için :root içindeki --vurgu değerini değiştirin.
-->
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
      <p><span class="grup">Veri ve Araçlar</span><br>REST API, Git, Firebase</p>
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
      <p>Ege Üniversitesi Bilgisayar Mühendisliği lisans mezunu. Vue.js ile bir şirketin iç panel uygulamasının frontend çalışmalarında görev aldı ve REST API'lerden veri çekme işlerini gerçekleştirdi. Vue.js ve Firebase ile 200'den fazla öğrencinin kullandığı bir kampüs etkinlik uygulamasının arayüzünü geliştirdi. JavaScript, HTML/CSS ve Git bilgisiyle web arayüzleri alanına odaklanıyor.</p>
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
        <div class="ust"><span class="baslik">Kampüs Etkinlik Uygulaması (Bitirme Projesi)</span><span class="tarih">2024</span></div>
        <div class="alt">Vue.js, Firebase · 4 kişilik ekip</div>
        <ul>
          <li>4 kişilik ekipte frontend kısmını geliştirdim; Vue.js ve Firebase ile öğrencilerin kampüs etkinliklerini görebildiği web uygulamasını hazırladım.</li>
          <li>Bölümde 200'den fazla öğrencinin kullandığı uygulamanın arayüz tarafını geliştirdim.</li>
        </ul>
      </div>
      <div class="kayit">
        <div class="ust"><span class="baslik">Kişisel Blog Sitesi</span></div>
        <ul>
          <li>HTML, CSS ve JavaScript ile kişisel blog sitesini geliştirdim.</li>
        </ul>
      </div>
    </section>

    <section>
      <h2>İş Deneyimi</h2>
      <div class="kayit">
        <div class="ust"><span class="baslik">Yazılım Stajyeri</span><span class="tarih">Tem 2023 – Eyl 2023</span></div>
        <div class="alt">Deniz Teknoloji A.Ş. · İzmir</div>
        <ul>
          <li>Şirketin iç panel uygulamasının frontend tarafında görev aldım.</li>
          <li>Vue.js ile iç panel uygulamasının bazı sayfalarını geliştirdim.</li>
          <li>Uygulamadaki hataların düzeltilmesi çalışmalarına katıldım.</li>
          <li>REST API'lerden veri çekme işlerini gerçekleştirdim.</li>
        </ul>
      </div>
    </section>
  </main>

</div>
</body>
</html>
```

**PDF'e çevirmek için:** Kodu kopyala, bir metin düzenleyiciye yapıştır, `cv.html` adıyla kaydet. Dosyayı tarayıcıda aç, **Yazdır (Ctrl+P) → Hedef: PDF olarak kaydet** seç. "Üst bilgi ve alt bilgi" seçeneğini kapat, "Arka plan grafikleri"ni aç.

---

## Rapor

### Uyum skoru
%50 (hesap: 7,5 / 15)

| Gereksinim | Tür | Durum | Not |
|---|---|---|---|
| Bilgisayar Mühendisliği veya ilgili bölüm mezunu | Zorunlu | Tam | Ege Üniversitesi, Bilgisayar Mühendisliği (2024) |
| JavaScript konusunda iyi düzey bilgi | Zorunlu | Tam | Yetenek ve deneyim maddelerinde görünüyor |
| React ile proje deneyimi | Zorunlu | Kısmi (0,5) | Vue.js deneyimi var, React yok. CV'de React yazılmadı |
| TypeScript bilgisi | Zorunlu | Yok (0) | CV'de geçmiyor |
| Git kullanımına hakim | Zorunlu | Kısmi (0,5) | Git orta düzeyde belirtilmiş, "hakim" değil |
| HTML5 / CSS3 ve responsive tasarım deneyimi | Zorunlu | Kısmi (0,5) | HTML/CSS var, responsive tasarım deneyimi belirtilmemiş |
| Next.js deneyimi | Tercih | Yok (0) | CV'de geçmiyor |
| Birim test yazma deneyimi (Jest, Testing Library) | Tercih | Yok (0) | CV'de geçmiyor |
| İyi düzeyde İngilizce | Tercih | Kısmi (0,5) | İngilizce B1 (orta) seviyede |

Hesap: Zorunlu (6 gereksinim × 2) = 7; Tercih (3 gereksinim × 1) = 0,5. Toplam alınan 7,5, en yüksek olası 15.

### Yapılan başlıca değişiklikler
- Başlık unvanı "Bilgisayar Mühendisi | Frontend Geliştirme" yapıldı. İlandaki "Junior Frontend Developer" unvan olarak kullanılmadı, çünkü kişinin unvanı değil.
- "Çalışkan, dinamik, öğrenmeye hevesli" gibi klişe özet ifadeleri çıkarıldı; profil özeti ilanla ilgili gerçek bilgilerle yeniden yazıldı.
- Yeni mezun olduğu için Eğitim ve Projeler, İş Deneyimi'nin önüne alındı.
- Staj maddeleri "sorumluydum", "yardımcı oldum", "ilgilendim" gibi zayıf ifadelerden arındırıldı. Rol büyütülmedi.
- "Uygulamayı 200'den fazla öğrenci kullandı" gibi öznesi başka biri olan madde, kişinin kendi eylemini anlatan biçime çevrildi.
- Yetenek yıldızları kaldırıldı, yetenekler kategorilere ayrıldı, ilanla eşleşenler başa alındı. Soft skill klişeleri (takım çalışması, problem çözme) çıkarıldı.
- T.C. kimlik no, tam adres (yalnızca şehir bırakıldı), doğum tarihi, medeni hal, lise bilgisi ve "Referanslar" satırı çıkarıldı.
- Sertifika ve "Diğer" bölümleri verilmediği için CV'den çıkarıldı.

### Eksik / geliştirilebilecek alanlar
- İlanda istenip CV'de görünmeyenler (CV'ye EKLENMEDİ): React, TypeScript, responsive tasarım deneyimi.
- Kısa vadeli öneri: React ve TypeScript ile küçük bir proje yapıp GitHub'a koymak. Bu, React ve TypeScript maddelerini kanıtlı hale getirir.
- Tercih edilenler: Next.js ve Jest / Testing Library için kısa bir kurs veya mini proje.
- Git için düzenli kullanım kanıtı: GitHub'da çalışılmış repo'lar.

### Senden gelecek bilgilerle daha da güçlenebilir
1. Eğitim (2020 – 2024) ve bitirme projesi (2024) için başlangıç ve bitiş ayları nedir? Ay bilgisi olmadığı için yalnızca yıl yazıldı, format tutarlılığı için ay eklenebilir.
2. Staj sırasında geliştirdiğin Vue sayfası sayısı yaklaşık kaç tane? Bu sayı madde 1'e eklenebilir.
3. REST API ile çalıştığın yaklaşık kaç uç nokta (endpoint) vardı?
4. Kampüs uygulamasında frontend için yaklaşık kaç ekran geliştirdin?
5. Kişisel blog sitesinin tarihi ve yayında olduğu bir bağlantı var mı?
6. React, TypeScript veya responsive tasarımla yaptığın bir çalışma var mı? Varsa CV'ye eklenir ve uyum skoru yeniden hesaplanır.
