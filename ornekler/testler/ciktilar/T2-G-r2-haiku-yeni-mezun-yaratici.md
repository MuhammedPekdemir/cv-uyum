```html
<!DOCTYPE html>
<!--
  CV Uyum — Yaratıcı şablon
  Renkli başlık bandı, iki renk, iki sütunlu gövde. Tasarım, medya ve reklam için.
  Renkleri değiştirmek için :root içindeki --ana ve --ikincil değerlerini değiştirin.
  Not: ATS uyumu diğer şablonlardan biraz daha düşüktür; metinler yine de seçilebilir düz metindir.
  Doldurma kuralları: sablonlar/ALANLAR.md
-->
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Elif Yılmaz — Özgeçmiş</title>
<style>
  :root {
    --ana: #0f5257;       /* koyu petrol */
    --ikincil: #f2994a;   /* turuncu vurgu */
    --zemin: #f6f3ee;     /* sağ sütun zemini */
    --yazi: #1e1e1e;
    --soluk: #5f6368;
  }
  /* Baskı: sayfa kenarsız; iç boşluklar her sayfada tekrarlanır (box-decoration-break) */
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  html { background: #e4e1dc; }
  body {
    margin: 0;
    font-family: "Trebuchet MS", "Segoe UI", "Helvetica Neue", Arial, sans-serif;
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
    background: #fff;
    box-shadow: 0 1px 10px rgba(0,0,0,.15);
    display: flex;
    flex-direction: column;
  }

  /* Başlık bandı */
  header {
    background: var(--ana);
    color: #fff;
    padding: 14mm 14mm 10mm;
    position: relative;
  }
  header::after {
    content: "";
    position: absolute; left: 14mm; bottom: 0;
    width: 28mm; height: 2.2mm;
    background: var(--ikincil);
  }
  h1 { margin: 0; font-size: 28pt; line-height: 1.05; letter-spacing: .01em; }
  .unvan { margin: 2mm 0 4mm; font-size: 12.5pt; color: var(--ikincil); font-weight: bold; }
  .iletisim { font-size: 9.3pt; opacity: .92; }
  .iletisim span { display: inline-block; margin-right: 5mm; }

  /* Özet şeridi */
  .ozet { padding: 7mm 14mm 0; font-size: 10.5pt; color: #333; }

  /* Gövde */
  .govde {
    flex: 1;
    display: grid;
    grid-template-columns: 1fr 62mm;
    gap: 0 8mm;
    padding: 7mm 14mm 12mm;
    -webkit-box-decoration-break: clone;
    box-decoration-break: clone;
  }
  .sag { background: var(--zemin); padding: 6mm 6mm; border-radius: 3mm; align-self: start; }
  section { margin-bottom: 6mm; }
  section:last-child { margin-bottom: 0; }
  h2 {
    margin: 0 0 3mm;
    font-size: 11.5pt;
    color: var(--ana);
    letter-spacing: .04em;
    display: flex; align-items: center; gap: 2.5mm;
  }
  h2::before { content: ""; width: 3.5mm; height: 3.5mm; border-radius: 50%; background: var(--ikincil); flex-shrink: 0; }
  p { margin: 0; }

  .kayit { margin-bottom: 4mm; padding-left: 3.5mm; border-left: 1.5px solid #e2ddd5; break-inside: avoid; }
  .kayit:last-child { margin-bottom: 0; }
  .baslik { font-weight: bold; font-size: 10.5pt; }
  .tarih { font-size: 8.8pt; color: var(--ana); font-weight: bold; letter-spacing: .03em; }
  .alt { color: var(--soluk); }
  ul { margin: 1.2mm 0 0; padding-left: 4.2mm; }
  li { margin-bottom: .8mm; }
  li::marker { color: var(--ikincil); }

  .sag p { margin-bottom: 2mm; font-size: 9.5pt; }
  .sag .ad { display: block; font-weight: bold; color: var(--ana); }

  @media print {
    html { background: none; }
    .sayfa { margin: 0; min-height: 0; box-shadow: none; }
  }
</style>
</head>
<body>
<div class="sayfa">

  <header>
    <h1>Elif Yılmaz</h1>
    <p class="unvan">Bilgisayar Mühendisi | Frontend Geliştirme</p>
    <p class="iletisim">
      <span>İzmir</span><span>0555 000 00 00</span><span>elif.yilmaz.ornek@example.com</span><span>github.com/elifyilmaz-ornek</span>
    </p>
  </header>

  <div class="ozet"><p>Bilgisayar Mühendisliği lisans mezunu; Vue.js ve JavaScript ile frontend geliştirme alanında staj deneyimine sahip. Firebase kullanılan bitirme projesinde 4 kişilik ekipte frontend kısmını geliştirdi; uygulama bölümde 200'den fazla öğrenci tarafından kullanıldı.</p></div>

  <div class="govde">
    <main>
      <section>
        <h2>Eğitim</h2>
        <div class="kayit">
          <div class="tarih">2020 – 2024</div>
          <div class="baslik">Bilgisayar Mühendisliği (Lisans)</div>
          <div class="alt">Ege Üniversitesi, İzmir</div>
          <div class="alt">GNO: 3.12</div>
        </div>
      </section>

      <section>
        <h2>Projeler</h2>
        <div class="kayit">
          <div class="tarih">2024</div>
          <div class="baslik">Kampüs Etkinlik Uygulaması</div>
          <div class="alt">Bitirme projesi · Vue.js, Firebase</div>
          <ul>
            <li>Vue.js ve Firebase ile öğrencilerin kampüs etkinliklerini görebildiği web uygulamasının frontend kısmını geliştirdim.</li>
            <li>Bölümde 200'den fazla öğrencinin kullandığı uygulamanın geliştirildiği 4 kişilik ekipte frontend tarafında çalıştım.</li>
          </ul>
        </div>
        <div class="kayit">
          <div class="baslik">Kişisel Blog Sitesi</div>
          <div class="alt">Kişisel proje</div>
          <ul>
            <li>HTML, CSS ve JavaScript ile kişisel blog sitesi geliştirdim.</li>
          </ul>
        </div>
      </section>

      <section>
        <h2>İş Deneyimi</h2>
        <div class="kayit">
          <div class="tarih">Tem 2023 – Eyl 2023</div>
          <div class="baslik">Yazılım Stajyeri</div>
          <div class="alt">Deniz Teknoloji A.Ş. · İzmir</div>
          <ul>
            <li>Şirketin iç panel uygulamasının frontend tarafında görev aldım.</li>
            <li>Vue.js ile iç paneldeki bazı sayfaları geliştirdim.</li>
            <li>Hataların düzeltilmesine katıldım.</li>
            <li>REST API'lerden veri çekme çalışmalarında yer aldım.</li>
          </ul>
        </div>
      </section>
    </main>

    <aside class="sag">
      <section>
        <h2>Yetenekler</h2>
        <p><span class="ad">Frontend</span>JavaScript, Vue.js, HTML, CSS</p>
        <p><span class="ad">Araçlar ve yöntemler</span>Git, Firebase, REST API</p>
        <p><span class="ad">Programlama</span>Python (temel)</p>
      </section>

      <section>
        <h2>Diller</h2>
        <p><span class="ad">İngilizce</span>Orta (B1)</p>
      </section>
    </aside>
  </div>

</div>
</body>
</html>
```

> **PDF'e çevirmek için:** Kodu kopyala, bir metin düzenleyiciye yapıştır, `cv.html` adıyla kaydet. Dosyayı tarayıcıda aç, **Yazdır (Ctrl+P) → Hedef: PDF olarak kaydet** seç. "Üst bilgi ve alt bilgi" seçeneğini kapat, "Arka plan grafikleri"ni aç.

## Rapor

### Uyum skoru
İlan verilmediği için uyum skoru hesaplanmadı. Genel değerlendirme aşağıda.

### Güçlü yanlar
- Bilgisayar Mühendisliği lisans mezunu, GNO 3.12.
- Vue.js ve JavaScript ile hem staj hem bitirme projesi üzerinden frontend deneyimi.
- Bitirme projesi bölümde 200'den fazla öğrenci tarafından kullanıldı (bu bilgi sana ait, CV'de yer alıyor).

### Yapılan başlıca değişiklikler
- Kişisel bilgiler çıkarıldı: T.C. kimlik no, tam adres (yalnızca şehir bırakıldı), doğum tarihi, medeni hal.
- Özetteki "çalışkan, dinamik, takım çalışmasına yatkın" klişeleri çıkarıldı; özet üçüncü şahıs yapısıyla ve deneyim yılı yerine staj ile bitirme projesine dayanarak yeniden yazıldı.
- Staj maddelerinde "sorumluydum", "yardımcı oldum" ve "ilgilendim" ifadeleri, gerçek rolünü aşmayan fiillerle değiştirildi ("katıldım", "yer aldım", "geliştirdim").
- Başlık unvanı "Bilgisayar Mühendisi | Frontend Geliştirme" oldu; kişinin sahip olmadığı bir unvan yazılmadı.
- Bölüm sırası yeni mezun kuralına göre düzenlendi: Eğitim ve Projeler, İş Deneyiminin önüne alındı.
- Yetenekler: "Takım çalışması, iletişim, problem çözme" çıkarıldı, yıldız gösterimi kaldırıldı, yalnızca araç ve bilgi alanları bırakıldı.
- "Referanslar" bölümü ve lise bilgisi çıkarıldı.

### Eksik / geliştirilebilecek alanlar
- İlan olmadığı için hedef pozisyona göre eşleştirme yapılmadı. İlan gelirse uyum skoru hesaplanabilir.
- Kısa vadede yapılabilecekler: Vue.js ve Firebase projesinin GitHub deposunu açıklama (README) ile düzenlemek; İngilizce için YDS veya IELTS gibi bir sınav puanı varsa eklemek.
- Python "temel" düzeyde yazıldı; bunu ileri düzeye taşımak için bir proje veya kurs eklenebilir.

### Senden gelecek bilgilerle daha da güçlenebilir
- Staj sırasında ölçülebilir bir sonuç oldu mu (sayfa sayısı, hata azalması, yüklenme süresi gibi)?
- Kişisel blog sitesi ne zaman yapıldı ve yayında mı? Tarih eklenebilir.
- Bitirme projesinde frontend tarafında kaç sayfa veya özellik geliştirdin?
- Hedef pozisyon veya sektör nedir? Unvan ve özet buna göre uyarlanabilir.
- Varsa sertifika, kurs veya ödül var mı?
