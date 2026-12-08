```html
<!DOCTYPE html>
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
    <p>Sınıf öğretmeni; 2013'ten bu yana okul öncesi ve ilkokul düzeyinde eğitim veriyor. Okuma-yazma öğretiminde oyunlaştırma yöntemlerini, akıllı tahta ve EBA'yı kullanarak sınıf içi çalışmaları yürüttü. Yıl sonu okuma değerlendirmesinde sınıfının büyük bölümü seviyesine ulaştı.</p>
  </section>

  <section>
    <h2>İş Deneyimi</h2>
    <div class="kayit">
      <div class="ust"><span class="baslik">Sınıf Öğretmeni</span><span class="tarih">2016 – Günümüz</span></div>
      <div class="alt">Atatürk İlkokulu (Devlet), Konya</div>
      <ul>
        <li>1. ve 2. sınıfları okuttum; her yıl ortalama 28 öğrenciyle çalıştım.</li>
        <li>Okuma-yazma öğretiminde oyunlaştırma yöntemlerini uyguladım; yıl sonu okuma değerlendirmesinde sınıfımın büyük bölümü seviyesine ulaştı.</li>
        <li>Her dönem 2 kez veli toplantısı düzenledim.</li>
        <li>"Kitap Kurdu" okuma kampanyasına öncülük ettim; kampanyaya okuldan 3 sınıf katıldı.</li>
        <li>Rehberlik servisiyle iş birliği yaparak uyum sorunu yaşayan 2 öğrenciye yönelik çalışmalar yürüttüm.</li>
        <li>Eğitim sürecinde akıllı tahta ve EBA platformunu kullandım.</li>
      </ul>
    </div>
    <div class="kayit">
      <div class="ust"><span class="baslik">Okul Öncesi Öğretmeni</span><span class="tarih">2013 – 2016</span></div>
      <div class="alt">Minik Adımlar Anaokulu, Konya</div>
      <ul>
        <li>5 yaş grubuna eğitim verdim.</li>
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
    <p class="satir"><b>Eğitim teknolojileri:</b> Akıllı tahta, EBA</p>
    <p class="satir"><b>Öğretim yöntemleri:</b> Oyunlaştırma ile okuma-yazma öğretimi, veli toplantısı düzenleme, rehberlik servisiyle iş birliği</p>
  </section>

  <section>
    <h2>Sertifikalar</h2>
    <div class="ust satir"><span><b>Özel Eğitim Farkındalık Semineri</b>, MEB</span><span class="tarih">2019</span></div>
    <div class="ust satir"><span><b>İlk Yardım Sertifikası</b></span><span class="tarih">2022</span></div>
    <div class="ust satir"><span><b>Scratch ile Kodlama Eğitimi</b></span><span class="tarih">2021</span></div>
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

## Rapor

### Güçlü yanlar
- 13 yılı aşkın öğretmenlik deneyimi (okul öncesi ve ilkokul).
- Okuma-yazma öğretiminde oyunlaştırma yöntemleri, akıllı tahta ve EBA kullanımı.
- Veli iletişimi ve okul çapında okuma kampanyasına öncülük.

### Yapılan başlıca değişiklikler
- Tam adres, medeni hal ve din bilgileri çıkarıldı (Bkz. 2.4). Konum olarak yalnızca "Konya" yazıldı.
- Lise kaydı çıkarıldı; üniversite mezunu olduğu için eğitim bölümünde yalnızca lisans yazıldı (Bkz. 4.5).
- Özet üçüncü şahıs yapısına çevrildi; "çocukları seven", "sabırlı", "güler yüzlü" gibi kanıtsız ifadeler çıkarıldı.
- Deneyim maddeleri birinci tekil geçmiş zamanda yeniden yazıldı. Sayı verilmeyen sonuçlar sayısız bırakıldı, hiçbir sayı uydurulmadı.
- Sertifikalar ayrı bölüme alındı. Veren kurumu belirtilmeyenlerde kurum adı yazılmadı.
- Boş bölümler (Projeler, Diğer, bağlantı satırı) kaldırıldı.

### Eksik / geliştirilebilecek alanlar
- İlk Yardım (2022) ve Scratch ile Kodlama (2021) sertifikalarının veren kurumu bilinmiyor; CV'ye eklenmedi.
- Tarihlerde ay bilgisi yok; tüm tarihler yıl olarak yazıldı (Ay Yıl formatı uygulanamadı).
- İngilizce seviyesi için sınav puanı yok; yalnızca "Orta" yazıldı.
- Bağlantı (LinkedIn vb.) bilgisi yok; eklenmedi.

### Senden gelecek bilgilerle daha da güçlenebilir
- "Kitap Kurdu" kampanyasında kaç öğrenci okuma hedefine ulaştı ya da okuma seviyesi kaç öğrencide yükseldi?
- Veli toplantılarına ortalama kaç veli katıldı?
- Rehberlik servisiyle çalıştığın 2 öğrencinin uyum sürecinde somut bir sonuç oldu mu?
- Minik Adımlar Anaokulu ve Atatürk İlkokulu'ndaki çalışmalarının ay başlangıç-bitiş bilgisi nedir?
- İlk Yardım ve Scratch eğitimlerinin veren kurumları nedir?
- İngilizce için YDS, IELTS gibi bir sınav puanın var mı?
