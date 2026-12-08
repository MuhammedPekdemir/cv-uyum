```html
<!DOCTYPE html>
<!--
  CV Uyum — Modern şablon
  Solda renkli yan sütun (iletişim, yetenekler, diller, diğer), sağda ana içerik.
  Rengi değiştirmek için :root içindeki --vurgu değerini değiştirin.
  Doldurma kuralları: sablonlar/ALANLAR.md
-->
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Seda Korkmaz — Özgeçmiş</title>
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
      <p><span class="etiket">Telefon</span>0544 000 00 02</p>
      <p><span class="etiket">E-posta</span>seda.korkmaz.ornek@example.com</p>
      <p><span class="etiket">Konum</span>İstanbul</p>
      <p>github.com/sedakorkmaz-ornek</p>
    </section>

    <section>
      <h2>Yetenekler</h2>
      <p><span class="grup">Veri analizi ve raporlama</span><br>Excel (ileri), Visual Basic for Applications (VBA, temel), SQL (Yapılandırılmış Sorgu Dili, temel-orta), Python (temel), Power BI (orta)</p>
      <p><span class="grup">Muhasebe yazılımları</span><br>Luca, Logo</p>
      <p><span class="grup">Muhasebe ve vergi</span><br>Muhasebe standartları, vergi mevzuatı, Katma Değer Vergisi (KDV), muhtasar</p>
    </section>

    <section>
      <h2>Diller</h2>
      <p><span class="grup">İngilizce</span><br>B2</p>
    </section>
  </aside>

  <main class="ana">
    <header>
      <h1>Seda Korkmaz</h1>
      <p class="unvan">Muhasebe Uzmanı | Excel, SQL, Python ve Power BI</p>
    </header>

    <section>
      <h2>Profil</h2>
      <p>Muhasebe alanında 8 yıllık deneyime sahip uzman. Cari hesap mutabakatı ve aylık raporlama süreçlerini Excel ile yürüttü; Excel makrosuyla mutabakat süresini 2 günden 4 saate indirdi. SQL, Python ve Power BI ile veri analizi projeleri geliştirerek muhasebe bilgisini veri odaklı işlere taşımayı hedefliyor.</p>
    </section>

    <section>
      <h2>Projeler</h2>
      <div class="kayit">
        <div class="ust"><span class="baslik">Borsa İstanbul hisse verisi panosu</span><span class="tarih">2025</span></div>
        <div class="alt">Python (pandas), Power BI</div>
        <ul>
          <li>Borsa İstanbul hisse verilerini Python (pandas) ile çekip Power BI panosunda görselleştirdim.</li>
        </ul>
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
        <div class="alt">Udemy (tamamlandı)</div>
      </div>
    </section>

    <section>
      <h2>İş Deneyimi</h2>
      <div class="kayit">
        <div class="ust"><span class="baslik">Muhasebe Uzmanı</span><span class="tarih">Şub 2018 – Günümüz</span></div>
        <div class="alt">Bosfor Lojistik A.Ş. · İstanbul</div>
        <ul>
          <li>Aylık mizan ve bilanço hazırlığına katıldım.</li>
          <li>Her ay yaklaşık 300 cari hesabın mutabakatını Excel'de pivot tablolar ve DÜŞEYARA ile gerçekleştirdim.</li>
          <li>Mutabakat sürecini Excel makrosuyla hızlandırarak işlem süresini 2 günden 4 saate indirdim.</li>
          <li>Yönetim için aylık maliyet raporları hazırladım.</li>
          <li>Kendi inisiyatifimle Power BI'da nakit akışı panosunu hazırladım; pano haftalık toplantılarda kullanılıyor.</li>
          <li>Muhasebe işlemlerinde Luca muhasebe programını kullandım.</li>
        </ul>
      </div>
      <div class="kayit">
        <div class="ust"><span class="baslik">Muhasebe Elemanı</span><span class="tarih">Eyl 2015 – Oca 2018</span></div>
        <div class="alt">Demir Mali Müşavirlik · İstanbul</div>
        <ul>
          <li>25 firmanın KDV ve muhtasar beyannamelerini hazırladım.</li>
          <li>Defter kayıtlarını girdim.</li>
        </ul>
      </div>
    </section>

    <section>
      <h2>Eğitim</h2>
      <div class="kayit">
        <div class="ust"><span class="baslik">İktisat (Lisans)</span><span class="tarih">2011 – 2015</span></div>
        <div class="alt">İstanbul Üniversitesi</div>
        <div class="alt">Genel Not Ortalaması (GNO): 3.0</div>
      </div>
    </section>
  </main>

</div>
</body>
</html>
```

> **PDF'e çevirmek için:** Kodu kopyala, bir metin düzenleyiciye yapıştır, `cv.html` adıyla kaydet. Dosyayı tarayıcıda aç, **Yazdır (Ctrl+P) → Hedef: PDF olarak kaydet** seç. "Üst bilgi ve alt bilgi" seçeneğini kapat, "Arka plan grafikleri"ni aç.

## 📋 Rapor

### Güçlü yanlar ve iyileştirme önerileri
İlan verilmediği için uyum skoru hesaplanmadı.

- **Güçlü yanlar:** 8 yıllık muhasebe deneyimi, Excel'de ileri düzey kullanım, somut bir süreç iyileştirmesi (2 günden 4 saate), Power BI ile yönetim tarafından kullanılan bir pano.
- **Öneri 1:** SQL (temel-orta) ve Python (temel) seviyesini veri analistliği için yeterli düzeye getirmek. Bu alanda kısa bir kurs ya da bir proje, CV'nin en çok kazanacağı yer.
- **Öneri 2:** Power BI (orta) için tanınmış bir sertifika (örn. Microsoft PL-300) almak, bu alandaki yetkinliği belgelemek.
- **Öneri 3:** Kişisel projeyi GitHub'da daha görünür hale getirmek (kısa açıklama, kullanılan veri kaynağı, ekran görüntüsü).

### Yapılan başlıca değişiklikler
- Unvan "Muhasebe Uzmanı" olarak korundu. "Veri analisti" başlığa yazılmadı, çünkü bu unvana henüz sahip değil. Hedef, profil cümlesinde ifade edildi.
- "Takım oyuncusu" ve "detaycıyım" gibi klişeler çıkarıldı; yerlerine somut bilgiler kondu.
- Kariyer değiştiren kuralına göre Projeler ve Sertifikalar, İş Deneyimi'nin üstüne alındı.
- Deneyim maddeleri "ne yaptım + nasıl + sonuç" biçimine getirildi. Power BI maddesinde, öznesi başka kişi olan cümle ("finans müdürü kullanıyor") kişinin kendi eylemine çevrildi.
- Yetenekler kategorilere ayrıldı; veri analizi araçları ayrı gruba alındı.
- İlk kullanımda kısaltmalar açıldı (Katma Değer Vergisi (KDV), Genel Not Ortalaması (GNO), SQL, VBA).
- Tarihler "Şub 2018 – Günümüz" biçiminde yazıldı.
- Boş kalan "Diğer" bölümü eklenmedi.

### Eksik / geliştirilebilecek alanlar
- Veri analizi tarafında CV'de görünen yetkinlikler temel ve orta düzeyde. Bu seviyeler abartılmadı.
- Kişisel proje tek. GitHub bağlantısı eklendi, ancak içeriği incelemedim.
- Sayısal sonucu olan veri analizi işi yok. Power BI panosunun kaç kişi tarafından kullanıldığı ya da hangi kararı desteklediği CV'de yazılı değil.
- Yapay zekâya yönelik ya da şüpheli bir ifade içeren ilan metni verilmedi; bu konuda uyarı yok.

### Senden gelecek bilgilerle daha da güçlenebilir
- Power BI nakit akışı panosu için somut bir çıktı (örn. haftalık toplantı sayısı, panodan çıkan bir karar ya da iyileşme) eklenebilir.
- Bosfor'daki cari hesap mutabakatı için zaman tasarrufu dışında bir sonuç (örn. hata oranı) varsa eklenebilir.
- Kişisel projeye ölçülebilir bir sonuç (örn. kaç hisse, hangi dönem, kaç işlem) eklenebilir.
