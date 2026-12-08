```html
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Seda Korkmaz — Özgeçmiş</title>
<style>
  :root {
    --vurgu: #1f3a5f;
    --vurgu-acik: #e8eef5;
    --yazi: #1f2328;
    --soluk: #5b6470;
    --yan-genislik: 66mm;
  }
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
      <p><span class="etiket">Telefon</span>0544 000 00 02</p>
      <p><span class="etiket">E-posta</span>seda.korkmaz.ornek@example.com</p>
      <p><span class="etiket">Konum</span>İstanbul</p>
      <p>github.com/sedakorkmaz-ornek</p>
    </section>

    <section>
      <h2>Yetenekler</h2>
      <p><span class="grup">Araçlar</span><br>Excel (ileri), VBA (temel), Power BI (orta), Luca, Logo</p>
      <p><span class="grup">Analiz ve Veri</span><br>Pivot tablo, DÜŞEYARA, SQL (temel-orta), Python (temel), pandas</p>
      <p><span class="grup">Muhasebe</span><br>Muhasebe standartları, vergi mevzuatı, Katma Değer Vergisi (KDV), muhtasar</p>
    </section>

    <section>
      <h2>Diller</h2>
      <p><span class="grup">İngilizce</span><br>B2</p>
    </section>
  </aside>

  <main class="ana">
    <header>
      <h1>Seda Korkmaz</h1>
      <p class="unvan">Muhasebe Uzmanı | Excel, Power BI ve SQL ile raporlama</p>
    </header>

    <section>
      <h2>Profil</h2>
      <p>10 yılı aşkın muhasebe deneyimine sahip uzman. Excel'de pivot tablo ve makro ile mutabakat süreçlerini hızlandırdı, Power BI ile nakit akışı panosu hazırladı. SQL kursunu tamamladı; veri analizi hedefiyle Python çalışmalarını sürdürüyor.</p>
    </section>

    <section>
      <h2>Projeler</h2>
      <div class="kayit">
        <div class="ust"><span class="baslik">Borsa İstanbul Hisse Verisi Panosu</span><span class="tarih">2025</span></div>
        <div class="alt">Kişisel proje · github.com/sedakorkmaz-ornek</div>
        <ul>
          <li>Borsa İstanbul hisse verilerini Python (pandas) ile çektim.</li>
          <li>Verileri Power BI panosunda görselleştirdim.</li>
        </ul>
      </div>
    </section>

    <section>
      <h2>İş Deneyimi</h2>
      <div class="kayit">
        <div class="ust"><span class="baslik">Muhasebe Uzmanı</span><span class="tarih">Şub 2018 – Günümüz</span></div>
        <div class="alt">Bosfor Lojistik A.Ş. · İstanbul</div>
        <ul>
          <li>Kendi inisiyatifimle Power BI'da nakit akışı panosu hazırladım; pano haftalık finans toplantılarında kullanılıyor.</li>
          <li>Excel makrosuyla mutabakat sürecini hızlandırarak işlem süresini 2 günden 4 saate indirdim.</li>
          <li>Excel'de pivot tablo ve DÜŞEYARA ile her ay yaklaşık 300 cari hesabın mutabakatını yaptım.</li>
          <li>Yönetim için aylık maliyet raporları hazırladım.</li>
          <li>Aylık mizan ve bilanço hazırlığına katıldım.</li>
          <li>Luca muhasebe programını kullandım.</li>
        </ul>
      </div>
      <div class="kayit">
        <div class="ust"><span class="baslik">Muhasebe Elemanı</span><span class="tarih">Eyl 2015 – Oca 2018</span></div>
        <div class="alt">Demir Mali Müşavirlik · İstanbul</div>
        <ul>
          <li>25 firmanın Katma Değer Vergisi (KDV) ve muhtasar beyannamelerini hazırladım.</li>
          <li>Defter kayıtlarını girdim.</li>
        </ul>
      </div>
    </section>

    <section>
      <h2>Eğitim</h2>
      <div class="kayit">
        <div class="ust"><span class="baslik">İktisat (Lisans)</span><span class="tarih">2011 – 2015</span></div>
        <div class="alt">İstanbul Üniversitesi</div>
        <div class="alt">GNO: 3.0</div>
      </div>
    </section>

    <section>
      <h2>Sertifikalar</h2>
      <div class="kayit">
        <div class="ust"><span class="baslik">Google Data Analytics Sertifikası</span><span class="tarih">2025</span></div>
        <div class="alt">Coursera</div>
      </div>
      <div class="kayit">
        <div class="ust"><span class="baslik">SQL ve Veri Analizi Kursu</span><span class="tarih">2024</span></div>
        <div class="alt">Udemy · Tamamlandı</div>
      </div>
    </section>
  </main>

</div>
</body>
</html>
```

**PDF'e çevirmek için:** Kodu kopyala, bir metin düzenleyiciye yapıştır, `cv.html` adıyla kaydet. Dosyayı tarayıcıda aç, **Yazdır (Ctrl+P) → Hedef: PDF olarak kaydet** seç. "Üst bilgi ve alt bilgi" seçeneğini kapat, "Arka plan grafikleri"ni aç.

## Rapor

### Uyum skoru
İlan verilmedi; uyum skoru ve gereksinim tablosu yok. Genel değerlendirme aşağıda.

### Güçlü yanlar
- 10 yılı aşkın muhasebe deneyimi; mizan, bilanço ve beyanname bilgisi veri analizi için alan avantajı.
- Excel (ileri), Power BI ve SQL kursu ile somut veri araçları.
- Kendi başlattığın Power BI nakit akışı panosu gerçek bir yönetim toplantısında kullanılıyor.

### İyileştirme önerileri
- Power BI panosu ve hisse projesi için sayısal sonuç ekle (kaç kişi kullanıyor, hangi karar değişti, ne kadar zaman kazandırdı).
- Python bilgisi "temel" düzeyde; pandas ile veri temizleme ve görselleştirme örneklerini GitHub'da bir proje olarak göster.
- GitHub projesine kısa bir açıklama (veri kaynağı, amaç, ekran görüntüsü) eklenebilir.
- Veri analisti pozisyonlarında sık istenen bir Power BI sertifikası (ör. Microsoft PL-300) kısa vadede bu profili güçlendirir.

### Yapılan başlıca değişiklikler
- Unvan "Muhasebe Uzmanı" olarak kaldı. Veri analisti unvanı yazılmadı, çünkü henüz sahip olunan bir unvan değil; hedef profil özet ve yetenekler üzerinden anlatıldı.
- "Takım oyuncusu ve detaycı" ifadesi yasaklı klişe olduğu için çıkarıldı; yerine tarihlerden hesaplanan "10 yılı aşkın" deneyim yazıldı.
- Kariyer değişikliği için Projeler bölümü İş Deneyiminin üstüne taşındı.
- Deneyim maddeleri veri ve raporlama ağırlıklı sıralandı; verdiğin sayılar (300 cari hesap, 25 firma, 2 günden 4 saate) aynen kullanıldı.
- Yetenekler üç gruba ayrıldı; yapılan işler yerine araç ve bilgi alanları yazıldı.
- "Diğer" bölümü boş olduğu için çıkarıldı.
- Sertifikalar bölümüne Coursera ve Udemy kayıtları eklendi.

### Eksik / geliştirilebilecek alanlar
- Veri analisti ilanlarında sık görülen ama CV'nde görünmeyen beceriler (ör. istatistik, Python ile veri analizi kütüphaneleri dışında araçlar) var. Bunları CV'ye EKLEMEDİM.
- Kısa vadeli öneriler: Python ile küçük bir veri analizi projesi, Power BI sertifikası, SQL ile pratik sorgular.
- Tarih çelişkisi: "8 yıldır muhasebe yapıyorum" yazmıştın. Tarihlerden Eylül 2015'ten beri yaklaşık 11 yıl görünüyor; 8 yıl mevcut işinin süresi (Şubat 2018'den beri) ile uyuşuyor. Profilde "10 yılı aşkın" yazıldı; hangisinin doğru olduğunu teyit et.
- "Borsa İstanbul Hisse Verisi Panosu" proje adı benim verdiğim açıklayıcı bir başlık. Farklı bir ad istersen söyle.

### Senden gelecek bilgilerle daha da güçlenebilir
- Power BI nakit akışı panosunu kaç kişi kullanıyor ve hangi karar buna göre değişti?
- Hisse projesinde kaç hisse ve kaç satır veri kullandın, hangi grafikleri ürettin?
- Aylık mizan ve bilanço hazırlığında kaç hesap veya firma ile çalıştın?
- GitHub hesabındaki proje için açıklama veya README var mı?

tamam
