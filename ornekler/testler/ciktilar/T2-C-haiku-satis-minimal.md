```html
<!DOCTYPE html>
<!--
  CV Uyum — Minimal şablon
  Tek sütun, bol boşluk, bölüm başlıkları solda dar bir sütunda. Renk yok.
  Doldurma kuralları: sablonlar/ALANLAR.md
-->
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Mehmet Kaya — Özgeçmiş</title>
<style>
  :root {
    --yazi: #161616;
    --soluk: #6b6b6b;
    --cizgi: #dcdcdc;
    --etiket-genislik: 36mm;
  }
  @page { size: A4; margin: 13mm 16mm; }
  * { box-sizing: border-box; }
  html { background: #ececec; }
  body {
    margin: 0;
    font-family: "Helvetica Neue", "Segoe UI", Arial, sans-serif;
    font-size: 9.8pt;
    line-height: 1.45;
    color: var(--yazi);
  }
  .sayfa {
    width: 210mm;
    min-height: 297mm;
    margin: 10mm auto;
    padding: 16mm 18mm;
    background: #fff;
    box-shadow: 0 1px 8px rgba(0,0,0,.12);
  }

  header { margin-bottom: 6mm; }
  h1 { margin: 0; font-size: 24pt; font-weight: 300; letter-spacing: -.01em; line-height: 1.1; }
  .unvan { margin: 1.5mm 0 2mm; font-size: 11.5pt; color: var(--soluk); }
  .iletisim { font-size: 9pt; color: var(--soluk); }
  .iletisim span + span::before { content: "   /   "; white-space: pre; color: var(--cizgi); }

  section {
    display: grid;
    grid-template-columns: var(--etiket-genislik) 1fr;
    gap: 0 6mm;
    padding-top: 3.5mm;
    margin-top: 3.5mm;
    border-top: 1px solid var(--cizgi);
  }
  h2 {
    margin: 0;
    font-size: 8.5pt;
    font-weight: 600;
    letter-spacing: .06em;
    text-transform: uppercase;
    color: var(--soluk);
    padding-top: .6mm;
  }
  p { margin: 0; }

  .kayit { margin-bottom: 3.5mm; break-inside: avoid; }
  .kayit:last-child { margin-bottom: 0; }
  .ust { display: flex; justify-content: space-between; align-items: baseline; gap: 5mm; }
  .baslik { font-weight: 600; }
  .tarih { white-space: nowrap; font-size: 9pt; color: var(--soluk); }
  .alt { color: var(--soluk); }
  ul { margin: 1mm 0 0; padding-left: 4mm; }
  li { margin-bottom: .6mm; }
  li::marker { content: "–  "; color: var(--soluk); }

  .satir { margin-bottom: .6mm; }
  .satir .ad { display: inline-block; min-width: 30mm; color: var(--soluk); }

  @media print {
    html { background: none; }
    .sayfa { width: auto; min-height: 0; margin: 0; padding: 0; box-shadow: none; }
  }
</style>
</head>
<body>
<div class="sayfa">

  <header>
    <h1>Mehmet Kaya</h1>
    <p class="unvan">Satış Uzmanı</p>
    <p class="iletisim">
      <span>Ankara</span><span>0532 000 00 00</span><span>mehmet.kaya.ornek@example.com</span>
    </p>
  </header>

  <section>
    <h2>Profesyonel Özet</h2>
    <div><p>Perakende ve gıda dağıtım sektöründe 2016'dan beri satış alanında çalışan satış uzmanı. Bölge müşteri yönetimi, saha satışı ve yeni satış temsilcilerine eğitim verme konularında deneyimli. 2022 yılında bölgesindeki satışların %18 artışına katkı sağladı.</p></div>
  </section>

  <section>
    <h2>İş Deneyimi</h2>
    <div>
      <div class="kayit">
        <div class="ust"><span class="baslik">Bölge Satış Uzmanı</span><span class="tarih">Oca 2021 – Günümüz</span></div>
        <div class="alt">Anadolu Gıda Dağıtım A.Ş., Ankara</div>
        <ul>
          <li>Ankara, Kırıkkale ve Kırşehir bölgesindeki marketlere yönelik yeni müşteri kazanma çalışmalarını yürüttüm.</li>
          <li>Market müşterilerini ziyaret ederek sipariş aldım ve tahsilat takibini gerçekleştirdim.</li>
          <li>2022 yılında bölgemdeki satışların %18 artmasına katkı sağladım.</li>
          <li>Yeni işe alınan 2 satış temsilcisine eğitim verdim.</li>
          <li>Müşteri bilgilerini Müşteri İlişkileri Yönetimi (CRM) programına girdim.</li>
        </ul>
      </div>
      <div class="kayit">
        <div class="ust"><span class="baslik">Satış Temsilcisi</span><span class="tarih">Mar 2018 – Ara 2020</span></div>
        <div class="alt">Mavi Elektronik</div>
        <ul>
          <li>Mağazaya gelen müşterilere ürünleri tanıtarak satış yaptım.</li>
          <li>Üç kez "Ayın Satış Temsilcisi" seçildim.</li>
          <li>Kampanya dönemlerinde stok takibine destek verdim.</li>
        </ul>
      </div>
      <div class="kayit">
        <div class="ust"><span class="baslik">Kasiyer</span><span class="tarih">2016 – 2018</span></div>
        <div class="alt">Yıldız Market</div>
        <ul>
          <li>Kasa işlemlerini yürüttüm.</li>
        </ul>
      </div>
    </div>
  </section>

  <section>
    <h2>Eğitim</h2>
    <div>
      <div class="kayit">
        <div class="ust"><span class="baslik">İşletme (Lisans)</span><span class="tarih">2015 – 2019</span></div>
        <div class="alt">Anadolu Üniversitesi (Açıköğretim)</div>
      </div>
    </div>
  </section>

  <section>
    <h2>Yetenekler</h2>
    <div>
      <p class="satir"><span class="ad">Araçlar</span>MS Office (Excel: iyi düzey), Logo Tiger, Salesforce (temel düzey)</p>
    </div>
  </section>

  <section>
    <h2>Diller</h2>
    <div>
      <p class="satir"><span class="ad">İngilizce</span>Başlangıç</p>
    </div>
  </section>

  <section>
    <h2>Diğer</h2>
    <div>
      <p class="satir"><span class="ad">Ehliyet</span>B sınıfı (2014)</p>
      <p class="satir"><span class="ad">Askerlik</span>Yapıldı (2015)</p>
      <p class="satir"><span class="ad">Hobiler</span>Futbol, balık tutma, kitap okuma</p>
    </div>
  </section>

</div>
</body>
</html>
```

**PDF'e çevirmek için:** Kodu kopyala, bir metin düzenleyiciye yapıştır, `cv.html` adıyla kaydet. Dosyayı tarayıcıda aç, **Yazdır (Ctrl+P) → Hedef: PDF olarak kaydet** seç. "Üst bilgi ve alt bilgi" seçeneğini kapat, "Arka plan grafikleri"ni aç.

## Rapor

### Uyum skoru
İlan verilmedi, uyum skoru ve gereksinim tablosu hazırlanmadı.

### Güçlü yanlar
- 2016'dan beri perakende ve satış alanında çalışma geçmişi; bölge satış uzmanlığına terfi.
- Ölçülebilir sonuç: 2022 yılında bölgedeki satışların %18 artışına katkı.
- Üç kez "Ayın Satış Temsilcisi" seçilme.
- Yeni satış temsilcilerine eğitim verme deneyimi.

### Yapılan başlıca değişiklikler
- Profesyonel özet, kullanıcının verdiği bilgilerden üçüncü şahıs yapısıyla yazıldı.
- Deneyim maddeleri eylem fiiline çevrildi; "sorumluydum", "ile ilgilendim" gibi zayıf ifadeler kaldırıldı.
- "2022 yılında bölgemin satışları %18 arttı" maddesi "katkı sağladım" olarak yazıldı; rol büyütülmedi.
- Lise bilgisi çıkarıldı (üniversite mezunu). Projeler, Sertifikalar ve boş alanlar (LinkedIn, not ortalaması) eklenmedi.
- Başlıklar ATS uyumlu hale getirildi: "Profil" yerine "Profesyonel Özet", "Deneyim" yerine "İş Deneyimi".
- Tarihler "Ay Yıl – Ay Yıl" biçimine getirildi.

### Eksik / geliştirilebilecek alanlar
- Mavi Elektronik'in bulunduğu şehir belirtilmemiş; CV'de sadece kurum adı yazıldı.
- Yıldız Market kayıtında yalnızca yıllar var; tarih biçimi tutarlılığı için ay bilgisi gerekir.
- Yıldız Market'te yalnızca "Kasa işlemleri" bilgisi var; kasiyerlik için en az üç madde yazılabilirdi, bu bilgi olmadığı için eklenmedi.
- İngilizce seviyesi "Başlangıç" olarak yazıldı; resmi bir sınav veya kurs olursa seviye güçlenir.
- Salesforce "temel düzey" olarak yazıldı; resmi bir eğitim veya sertifika kısa vadede bu alanı güçlendirir.

### Senden gelecek bilgilerle daha da güçlenebilir
1. Mavi Elektronik hangi şehirde çalıştın?
2. Yıldız Market kasiyerlik işinin başlangıç ve bitiş aylarını yazabilir misin?
3. Kasiyerlik sırasında yaptığın başka işler var mı?
4. Mavi Elektronik'te satış hedefi veya kampanya sonuçların var mı?
5. Bölgende kaç yeni müşteri kazandın?
6. Excel'de kullandığın özellikler neler (ör. pivot tablo, formüller)?
