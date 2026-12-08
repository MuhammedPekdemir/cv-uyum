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
    <p class="unvan">Bilgisayar Mühendisliği Mezunu | Frontend Geliştirme</p>
    <p class="iletisim">
      <span>İzmir</span><span>0555 000 00 00</span><span>elif.yilmaz.ornek@example.com</span><span>github.com/elifyilmaz-ornek</span>
    </p>
  </header>

  <div class="ozet"><p>Bilgisayar Mühendisliği lisans mezunu; Vue.js ve JavaScript ile frontend geliştirme alanında staj deneyimine sahip. Vue.js ve Firebase ile geliştirilen bir kampüs etkinlik uygulamasının frontend kısmını üstlenerek bölümdeki 200'den fazla öğrencinin kullandığı arayüzü geliştirdi.</p></div>

  <div class="govde">
    <main>
      <section>
        <h2>Eğitim</h2>
        <div class="kayit">
          <div class="tarih">2020 – 2024</div>
          <div class="baslik">Bilgisayar Mühendisliği (Lisans)</div>
          <div class="alt">Ege Üniversitesi</div>
          <div class="alt">GNO: 3.12</div>
        </div>
      </section>

      <section>
        <h2>Projeler</h2>
        <div class="kayit">
          <div class="tarih">2024</div>
          <div class="baslik">Kampüs Etkinlik Uygulaması (Bitirme Projesi)</div>
          <div class="alt">Vue.js, Firebase · 4 kişilik ekipte frontend geliştirme</div>
          <ul>
            <li>Öğrencilerin kampüs etkinliklerini görebildiği web uygulamasının frontend kısmını geliştirdim.</li>
            <li>Bölümde 200'den fazla öğrencinin kullandığı uygulamanın arayüzünü Vue.js ile oluşturdum.</li>
          </ul>
        </div>
        <div class="kayit">
          <div class="baslik">Kişisel Blog Sitesi</div>
          <ul>
            <li>HTML, CSS ve JavaScript ile kişisel blog sitesini geliştirdim.</li>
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
            <li>Şirketin iç panel uygulamasının frontend tarafında çalıştım.</li>
            <li>Vue.js ile iç panel uygulamasının bazı sayfalarını geliştirdim.</li>
            <li>Uygulamadaki hataları inceleyip düzeltmeye katıldım.</li>
            <li>REST (Temsili Durum Aktarımı) API'lerden veri çekme işlerini gerçekleştirdim.</li>
          </ul>
        </div>
      </section>
    </main>

    <aside class="sag">
      <section>
        <h2>Yetenekler</h2>
        <p><span class="ad">Frontend</span>Vue.js, JavaScript, HTML, CSS</p>
        <p><span class="ad">Araçlar</span>Git, Firebase, REST API</p>
        <p><span class="ad">Programlama</span>Python (temel düzey)</p>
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

**PDF'e çevirmek için:** Kodu kopyala, bir metin düzenleyiciye yapıştır, `cv.html` adıyla kaydet. Dosyayı tarayıcıda aç, **Yazdır (Ctrl+P) → Hedef: PDF olarak kaydet** seç. "Üst bilgi ve alt bilgi" seçeneğini kapat, "Arka plan grafikleri"ni aç.

---

## Rapor

### Güçlü yanlar
- Bilgisayar Mühendisliği lisans mezunu, GNO 3.12.
- Staj ve bitirme projesiyle Vue.js tabanlı frontend deneyimi.
- Bölümde 200'den fazla öğrencinin kullandığı bir proje (somut kullanım bilgisi).

### Yapılan başlıca değişiklikler
- T.C. kimlik no, tam adres, doğum tarihi ve medeni hal CV'den çıkarıldı (2.4). Adres yalnızca şehir olarak yazıldı (İzmir).
- "Referanslar" satırı çıkarıldı (4.5). Lise bilgisi çıkarıldı, çünkü üniversite mezunu (4.5).
- "Çalışkan, dinamik, takım çalışmasına yatkın, yeniliklere açık" gibi klişeler kaldırıldı. Özet, staj ve proje bilgisine dayanacak şekilde yeniden yazıldı (4.2, 4.4).
- Staj maddelerindeki "sorumluydum" ve "yardımcı oldum" ifadeleri eylem fiillerine çevrildi. Rol büyütülmedi (2.1, 4.3).
- Yetenek yıldızları ve "Takım çalışması, iletişim, problem çözme" kaldırıldı. Yetenekler kategorilere ayrıldı (4.6).
- Eğitim ve Projeler, İş Deneyiminin önüne alındı (4.1).
- Unvan "Bilgisayar Mühendisliği Mezunu | Frontend Geliştirme" olarak yazıldı. İlan olmadığı için kişinin kendi alanı kullanıldı (2.1).

### Eksik / geliştirilebilecek alanlar
- Eğitim ve proje tarihleri yalnızca yıl olarak yazıldı. Ay bilgisi verilmediği için uydurulmadı. Tarih formatı (Ay Yıl) bu nedenle tam tutarlı değil.
- Staj maddelerinde ölçülebilir sonuç yok. Sayı verilmediği için yazılmadı.
- Python bilgisi "temel düzey" olarak bırakıldı. Bunu büyütmek için kısa bir proje veya kurs önerilir.
- Vue.js ve JavaScript için GitHub'da küçük bir proje, kişisel blog ya da bitirme projesi için canlı bağlantı, işe alımcının doğrulayabileceği kanıt sağlar.
- Ehliyet, askerlik ve sertifika bilgisi verilmediği için CV'ye eklenmedi.

### Senden gelecek bilgilerle daha da güçlenebilir
1. Stajda düzelttiğin yaklaşık hata sayısı veya iyileştirdiğin sayfa sayısı var mı?
2. Eğitim (2020–2024) ve bitirme projesinin (2024) başlangıç ve bitiş aylarını yazabilir misin?
3. Bitirme projesinin yayında bir bağlantısı var mı?
4. Kişisel blog sitesi yayında mı, bağlantısı var mı?
5. Python ile yaptığın bir çalışma var mı? Varsa kısaca anlat.
