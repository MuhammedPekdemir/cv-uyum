```html
<!DOCTYPE html>
<!--
  CV Uyum — Klasik şablon
  Tek sütun, serif başlıklar, siyah-gri. ATS uyumu en yüksek şablon.
  Doldurma kuralları: sablonlar/ALANLAR.md
-->
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ayşe Demir — Özgeçmiş</title>
<style>
  @page { size: A4; margin: 11mm 15mm; }
  * { box-sizing: border-box; }
  html { background: #e9e9e9; }
  body {
    margin: 0;
    font-family: Georgia, "Times New Roman", Times, serif;
    font-size: 10pt;
    line-height: 1.34;
    color: #1a1a1a;
  }
  .sayfa {
    width: 210mm;
    min-height: 297mm;
    margin: 10mm auto;
    padding: 14mm 16mm;
    background: #fff;
    box-shadow: 0 1px 8px rgba(0,0,0,.15);
  }

  /* Başlık */
  header { text-align: center; margin-bottom: 4mm; }
  h1 {
    margin: 0;
    font-size: 21pt;
    font-weight: normal;
    letter-spacing: .06em;
    text-transform: uppercase;
  }
  .unvan { margin: 1mm 0 2mm; font-size: 11pt; font-style: italic; color: #444; }
  .iletisim { font-size: 9.5pt; color: #333; }
  .iletisim span + span::before { content: "  ·  "; white-space: pre; color: #888; }

  /* Bölümler */
  section { margin-top: 3.5mm; }
  h2 {
    margin: 0 0 2mm;
    padding-bottom: .8mm;
    border-bottom: 1px solid #1a1a1a;
    font-size: 10.5pt;
    font-weight: bold;
    letter-spacing: .08em;
    text-transform: uppercase;
  }
  p { margin: 0; }

  /* Kayıtlar */
  .kayit { margin-bottom: 3mm; break-inside: avoid; }
  .kayit:last-child { margin-bottom: 0; }
  .ust { display: flex; justify-content: space-between; align-items: baseline; gap: 6mm; }
  .baslik { font-weight: bold; }
  .tarih { white-space: nowrap; font-size: 10pt; color: #333; }
  .alt { font-style: italic; color: #444; }
  ul { margin: .8mm 0 0; padding-left: 5mm; }
  li { margin-bottom: .5mm; }

  /* Satır listeleri (yetenek, dil, diğer) */
  .satir { margin-bottom: .6mm; }
  .satir b { font-weight: bold; }

  @media print {
    html { background: none; }
    .sayfa { width: auto; min-height: 0; margin: 0; padding: 0; box-shadow: none; }
  }
</style>
</head>
<body>
<div class="sayfa">

  <header>
    <h1>Ayşe Demir</h1>
    <p class="unvan">Sınıf Öğretmeni</p>
    <p class="iletisim">
      <span>Konya</span><span>0505 000 00 03</span><span>ayse.demir.ornek@example.com</span>
    </p>
  </header>

  <section>
    <h2>Profesyonel Özet</h2>
    <p>13 yılı aşkın eğitim deneyimine sahip sınıf öğretmeni. Okul öncesi ve ilkokul düzeyinde çalıştı; okuma-yazma öğretiminde oyunlaştırma yöntemlerini, akıllı tahta ve EBA (Eğitim Bilişim Ağı) gibi araçları kullanarak öğrencilerinin büyük kısmının yıl sonu okuma seviyesine ulaştığı bir öğretim sürdürdü.</p>
  </section>

  <section>
    <h2>İş Deneyimi</h2>
    <div class="kayit">
      <div class="ust"><span class="baslik">Sınıf Öğretmeni</span><span class="tarih">2016 – Günümüz</span></div>
      <div class="alt">Atatürk İlkokulu (Devlet), Konya</div>
      <ul>
        <li>Her yıl ortalama 28 öğrencili 1. ve 2. sınıfları okuttum.</li>
        <li>Okuma-yazma öğretiminde oyunlaştırma yöntemleri kullandım; yıl sonu sınıf içi okuma değerlendirmesinde öğrencilerimin büyük kısmı seviyesine ulaştı.</li>
        <li>Her dönem 2 kez veli toplantısı düzenledim.</li>
        <li>Okulda 3 sınıfın katıldığı “Kitap Kurdu” okuma kampanyasına öncülük ettim.</li>
        <li>Rehberlik servisiyle birlikte uyum sorunu yaşayan 2 öğrenci için çalıştım.</li>
        <li>Derslerde akıllı tahta ve EBA platformunu kullandım.</li>
      </ul>
    </div>
    <div class="kayit">
      <div class="ust"><span class="baslik">Okul Öncesi Öğretmeni</span><span class="tarih">2013 – 2016</span></div>
      <div class="alt">Minik Adımlar Anaokulu, Konya</div>
      <ul>
        <li>5 yaş grubu çocuklara eğitim verdim.</li>
        <li>Yıl sonu gösterilerini hazırladım.</li>
      </ul>
    </div>
  </section>

  <section>
    <h2>Eğitim</h2>
    <div class="kayit">
      <div class="ust"><span class="baslik">Sınıf Öğretmenliği (Lisans)</span><span class="tarih">2009 – 2013</span></div>
      <div class="alt">Selçuk Üniversitesi</div>
    </div>
  </section>

  <section>
    <h2>Yetenekler</h2>
    <p class="satir"><b>Eğitim araçları:</b> Akıllı tahta, EBA</p>
    <p class="satir"><b>Öğretim yöntemleri:</b> Oyunlaştırma</p>
  </section>

  <section>
    <h2>Sertifikalar</h2>
    <div class="ust satir"><span><b>İlk Yardım Sertifikası</b></span><span class="tarih">2022</span></div>
    <div class="ust satir"><span><b>Scratch ile Kodlama Eğitimi</b></span><span class="tarih">2021</span></div>
    <div class="ust satir"><span><b>Özel Eğitim Farkındalık Semineri</b>, MEB</span><span class="tarih">2019</span></div>
  </section>

  <section>
    <h2>Diller</h2>
    <p class="satir"><b>İngilizce:</b> Orta</p>
  </section>

</div>
</body>
</html>
```

**PDF'e çevirmek için:** Kodu kopyala, bir metin düzenleyiciye yapıştır, `cv.html` adıyla kaydet. Dosyayı tarayıcıda aç, **Yazdır (Ctrl+P) → Hedef: PDF olarak kaydet** seç. "Üst bilgi ve alt bilgi" seçeneğini kapat, "Arka plan grafikleri"ni aç.

---

## Rapor

### Uyum skoru
İlan verilmediği için uyum skoru ve gereksinim tablosu hazırlanmadı.

### Güçlü yanlar
- 13 yılı aşkın öğretmenlik deneyimi (okul öncesi ve ilkokul).
- Okuma-yazma öğretiminde oyunlaştırma yöntemi kullanımı.
- Akıllı tahta ve EBA gibi dijital araç kullanımı.
- Veli iletişimi, kampanya öncülüğü ve rehberlik servisiyle çalışma örnekleri.

### Yapılan başlıca değişiklikler
- Özetteki kişisel niteleyiciler ("çocukları seven, sabırlı, güler yüzlü") çıkarıldı; özet deneyim ve çalışma alanlarına dayandırıldı. Deneyim yılı 2013 başlangıç tarihinden "13 yılı aşkın" olarak hesaplandı.
- Deneyim maddeleri eylem fiiliyle ve geçmiş zamanda yeniden yazıldı ("okutuyorum" → "okuttum").
- Tam adres (ilçe, sokak), medeni hal ve din çıkarıldı; konum yalnızca "Konya" yazıldı (gizlilik kuralı).
- Lise bilgisi çıkarıldı (üniversite mezunu).
- Sertifikalar yeniden eskiye sıralandı.
- Yetenekler araç ve yöntem olarak kategorilere ayrıldı.
- Boş kalan Projeler ve Diğer bölümleri yer almıyor.

### Eksik / geliştirilebilecek alanlar
- Tarihler yalnızca yıl olarak alındı; şablon "Ay Yıl" istiyor. Ay bilgisi uydurulmadı.
- Okul öncesi deneyiminde 2 madde var (önerilen 3–6). Daha fazla madde eklenmedi.
- İlk Yardım ve Scratch sertifikalarının veren kurumu belirtilmedi. Sadece Özel Eğitim seminerinde MEB yazıyor.
- İngilizce seviyesi "Orta" olarak yazıldı. CEFR düzeyi (örn. B1) ya da sınav puanı yok.
- Ölçülebilir sonuç eksik: yıl sonu okuma başarısı için oran ya da sayı yok.
- Ehliyet ve askerlik bilgisi yok, eklenmedi.

### Senden gelecek bilgilerle daha da güçlenebilir
- Okul öncesi ve ilkokul görevlerinin başlangıç ve bitiş ayları nedir?
- Yıl sonu okuma değerlendirmesinde seviyeye ulaşan öğrenci sayısı ya da oranı var mı?
- "Kitap Kurdu" kampanyasında sonuç olarak kaç öğrenci okudu ya da hangi dönem yapıldı?
- İlk Yardım ve Scratch sertifikalarını hangi kurum verdi?
- İngilizce için bir sınav puanın var mı?

tamam
