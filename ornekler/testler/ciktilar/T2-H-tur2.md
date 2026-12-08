Teşekkürler Can, bilgilerin yeterli olduğu için CV'ni Klasik şablonla hazırladım. Başlıkta unvan olarak gerçek unvanlarını yazdım; "Kafe Müdürü" gibi sahip olmadığın bir unvan kullanmadım. Yanlış gördüğün bir yer varsa söyle.

```html
<!DOCTYPE html>
<!--
  CV Uyum — Klasik şablon
  Tek sütun, serif başlıklar, siyah-gri. ATS uyumu en yüksek şablon.
-->
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Can Yıldız — Özgeçmiş</title>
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
    <h1>Can Yıldız</h1>
    <p class="unvan">Barista ve Vardiya Amiri</p>
    <p class="iletisim">
      <span>İzmir</span><span>0555 000 00 04</span><span>can.yildiz.ornek@example.com</span>
    </p>
  </header>

  <section>
    <h2>Profesyonel Özet</h2>
    <p>2019'dan beri kafe sektöründe çalışan, vardiya amiri olarak görev yapan bir profesyonel. Kahve hazırlama, kasa işlemleri ve stok sayımı konularında deneyimli; 4 çalışana eğitim verdi. Önceden 2 yıl garsonluk yaptı.</p>
  </section>

  <section>
    <h2>İş Deneyimi</h2>
    <div class="kayit">
      <div class="ust"><span class="baslik">Vardiya Amiri</span><span class="tarih">Mar 2022 – Günümüz</span></div>
      <div class="alt">Mavi Fincan, Alsancak, İzmir</div>
      <ul>
        <li>Kasa işlemlerini yürüttüm ve stok sayımlarını gerçekleştirdim.</li>
        <li>4 çalışana eğitim verdim.</li>
      </ul>
    </div>
    <div class="kayit">
      <div class="ust"><span class="baslik">Barista</span><span class="tarih">2019 – Mar 2022</span></div>
      <div class="alt">Mavi Fincan, Alsancak, İzmir</div>
      <ul>
        <li>Kahve hazırlayarak müşteri siparişlerini karşıladım.</li>
        <li>Kasa işlemlerini yürüttüm.</li>
      </ul>
    </div>
    <div class="kayit">
      <div class="ust"><span class="baslik">Garson</span><span class="tarih">2017 – 2019</span></div>
      <div class="alt">Rıhtım Restoran, İzmir</div>
      <ul>
        <li>Müşteri siparişlerini alıp servis ettim.</li>
      </ul>
    </div>
  </section>

  <section>
    <h2>Eğitim</h2>
    <div class="kayit">
      <div class="ust"><span class="baslik">Lise</span><span class="tarih">2013 – 2016</span></div>
      <div class="alt">Karşıyaka Lisesi, İzmir</div>
    </div>
  </section>

  <section>
    <h2>Yetenekler</h2>
    <p class="satir"><b>Kafe Operasyonları:</b> Kahve hazırlama, kasa işlemleri, stok sayımı</p>
    <p class="satir"><b>Ekip:</b> Personel eğitimi</p>
  </section>

  <section>
    <h2>Sertifikalar</h2>
    <div class="ust satir"><span><b>Barista Kursu</b>, Halk Eğitim Merkezi</span><span class="tarih">2018</span></div>
  </section>

</div>
</body>
</html>
```

**PDF'e çevirmek için:** Kodu kopyala, bir metin düzenleyiciye yapıştır, `cv.html` adıyla kaydet. Dosyayı tarayıcıda aç, **Yazdır (Ctrl+P) → Hedef: PDF olarak kaydet** seç. "Üst bilgi ve alt bilgi" seçeneğini kapat, "Arka plan grafikleri"ni aç.

## 📋 Rapor

### Güçlü yanlar
- 2019'dan beri kafe sektörü deneyimi ve vardiya amirliğine yükselme.
- Kasa, stok sayımı ve personel eğitimi gibi somut görevler.
- Garsonluk ve barista deneyimi, müşteriyle doğrudan çalışma geçmişini gösteriyor.

### Yapılan başlıca değişiklikler
- Bilgileri Klasik şablona yerleştirdim; deneyimleri en yeniden eskiye sıraladım.
- Unvanı "Barista ve Vardiya Amiri" olarak yazdım. İkisi de sende gerçekten var.
- Özeti öznesiz üçüncü şahıs yapısıyla ve klişe içermeyecek şekilde yazdım.
- Deneyim maddelerini yalnızca verdiğin bilgilerle kurdum: "stok sayımı", "kasa", "4 kişiye eğitim".
- Lise bilgisini ekledim, çünkü üniversite kaydı yok.
- Diller, projeler ve diğer bölümleri boş olduğu için koymadım.

### Eksik / geliştirilebilecek alanlar
- Yabancı dil bilgin yok. Varsa CV'ye eklenir.
- Kullandığın kasa veya yazılım programları CV'de yok. Varsa yetenekler bölümüne eklenir.
- Barista ve garsonluk tarihlerinde ay bilgisi yok. Yalnızca yıl yazdım, uydurmadım.
- Sayısal sonuç yok, bu yüzden maddeler sayı içermiyor. Kısa vadede stok sayımı sıklığı, günlük müşteri sayısı ya da eğitim süresi gibi bilgileri eklemek CV'ni güçlendirir.

### Senden gelecek bilgilerle daha da güçlenebilir
1. Unvanı "Barista ve Vardiya Amiri" olarak bıraktım. Sadece "Vardiya Amiri" mi olsun?
2. Hedef iş ilanın var mı? Varsa metnini yapıştır, yoksa "yok" yaz.
3. Barista'ya başladığın ay nedir? Garsonluk işinin başlangıç ve bitiş aylarını yazabilir misin?
4. Yabancı dil bilgin ve seviyen nedir?
5. Kullandığın kasa veya yazılım programları hangileri?
6. Eğitim verdiğin 4 kişi için bir süre ya da sıklık bilgisi var mı? (Yoksa sayı eklemem.)
