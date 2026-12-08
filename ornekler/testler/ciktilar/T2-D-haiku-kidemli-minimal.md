```html
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Kemal Arslan — Özgeçmiş</title>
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
    <h1>Kemal Arslan</h1>
    <p class="unvan">Operasyon Müdürü</p>
    <p class="iletisim">
      <span>Bursa</span><span>0533 000 00 01</span><span>kemal.arslan.ornek@example.com</span><span>linkedin.com/in/kemalarslan-ornek</span>
    </p>
  </header>

  <section>
    <h2>Profil</h2>
    <div><p>Tedarik zinciri ve üretim operasyonlarında 10 yılı aşkın deneyime sahip operasyon müdürü. 3 fabrikadaki 120 kişilik operasyon ekibini yönetiyor; depo yerleşimi çalışmasına katkı sağlayarak sevkiyat süresini 4 günden 2,5 güne düşürdü. Lean, SAP (MM, PP) ve tedarikçi yönetimi alanlarında çalışıyor; 45 milyon TL'lik satın alma bütçesini takip ediyor.</p></div>
  </section>

  <section>
    <h2>Deneyim</h2>
    <div>
      <div class="kayit">
        <div class="ust"><span class="baslik">Operasyon Müdürü</span><span class="tarih">Mar 2019 – Günümüz</span></div>
        <div class="alt">Marmara Otomotiv Yan Sanayi A.Ş., Bursa</div>
        <ul>
          <li>3 fabrikadaki 120 kişilik operasyon ekibini yönettim.</li>
          <li>Depo yerleşiminin yeniden tasarlanmasına katkı sağlayarak sevkiyat süresini 4 günden 2,5 güne düşürdüm.</li>
          <li>Yıllık 45 milyon TL'lik satın alma bütçesinin takibini yaptım.</li>
          <li>SAP'ye geçiş projesinde operasyon tarafının koordinasyonunu üstlendim.</li>
          <li>Tedarikçi sayısının 60'tan 38'e indirilmesi çalışmasında yer alarak maliyetin yaklaşık %7 azalmasına katkı sağladım.</li>
          <li>Aylık raporları yönetim kuruluna sundum.</li>
        </ul>
      </div>
      <div class="kayit">
        <div class="ust"><span class="baslik">Planlama Şefi</span><span class="tarih">Eyl 2014 – Şub 2019</span></div>
        <div class="alt">Uludağ Makine, Bursa</div>
        <ul>
          <li>Haftalık üretim planlarını hazırladım ve 25 kişilik vardiya ekibine liderlik ettim.</li>
          <li>Fire oranının %6'dan %3,5'e inmesinde rol oynadım.</li>
          <li>Kurumsal kaynak planlama (ERP) verilerini Excel ile analiz ettim.</li>
        </ul>
      </div>
      <div class="kayit">
        <div class="ust"><span class="baslik">Üretim Mühendisi</span><span class="tarih">Ağu 2010 – Ağu 2014</span></div>
        <div class="alt">Karaca Döküm, Bursa</div>
        <ul>
          <li>Üretim hattının verimlilik ölçümlerini yaptım.</li>
          <li>İş güvenliği eğitimlerine katıldım.</li>
        </ul>
      </div>
    </div>
  </section>

  <section>
    <h2>Eğitim</h2>
    <div>
      <div class="kayit">
        <div class="ust"><span class="baslik">İşletme, Yüksek Lisans (MBA)</span><span class="tarih">2016 – 2018</span></div>
        <div class="alt">Bursa Teknik Üniversitesi</div>
        <div class="alt">Tezsiz</div>
      </div>
      <div class="kayit">
        <div class="ust"><span class="baslik">Endüstri Mühendisliği (Lisans)</span><span class="tarih">2005 – 2010</span></div>
        <div class="alt">Uludağ Üniversitesi</div>
        <div class="alt">Genel not ortalaması (GNO): 2.9</div>
      </div>
    </div>
  </section>

  <section>
    <h2>Yetenekler</h2>
    <div>
      <p class="satir"><span class="ad">ERP ve veri</span>SAP (MM, PP), Excel (ileri), Power BI (orta)</p>
      <p class="satir"><span class="ad">Operasyon</span>Lean, Kanban, tedarikçi yönetimi, bütçe takibi</p>
    </div>
  </section>

  <section>
    <h2>Sertifikalar</h2>
    <div>
      <div class="ust satir"><span>Lean Six Sigma Green Belt</span><span class="tarih">2017</span></div>
      <div class="ust satir"><span>Proje Yönetimi Profesyoneli (PMP)</span><span class="tarih">2021</span></div>
    </div>
  </section>

  <section>
    <h2>Diller</h2>
    <div>
      <p class="satir"><span class="ad">İngilizce</span>İyi (YDS: 72)</p>
      <p class="satir"><span class="ad">Almanca</span>Başlangıç</p>
    </div>
  </section>

  <section>
    <h2>Diğer</h2>
    <div>
      <p class="satir"><span class="ad">Hobiler</span>Bisiklet, satranç</p>
    </div>
  </section>

</div>
</body>
</html>
```

**PDF'e çevirmek için:** Kodu kopyala, bir metin düzenleyiciye yapıştır, `cv.html` adıyla kaydet. Dosyayı tarayıcıda aç, **Yazdır (Ctrl+P) → Hedef: PDF olarak kaydet** seç. "Üst bilgi ve alt bilgi" seçeneğini kapat, "Arka plan grafikleri"ni aç.

## Rapor

### Uyum skoru
İlan verilmediği için uyum skoru hesaplanmadı.

### Yapılan başlıca değişiklikler
- Kişisel bilgiler çıkarıldı: T.C. kimlik numarası, doğum yeri, medeni durum, kan grubu (Bkz. 2.4).
- Özetteki "dinamik, sonuç odaklı" ifadeleri çıkarıldı; özet üçüncü şahıs yapısına ve 10 yılı aşkın deneyim vurgusuna göre yeniden yazıldı.
- Deneyim maddeleri eylem fiiliyle yeniden yazıldı. "Takibini yaptım" gibi ifadeler "takibini yaptım" biçiminde bırakıldı; ekip çalışması olan sonuçlar ("depo yerleşimi", "tedarikçi sayısı") rolü büyütmemek için "katkı sağladım" / "yer alarak" ifadeleriyle yazıldı.
- Tarihler "Mar 2019 – Günümüz" biçimine getirildi; sıralama yeniden eskiye çevrildi.
- Stajyerlik (2009) ve lise bilgisi çıkarıldı (eski ve ilgisiz; üniversite mezunu).
- Projeler bölümü yoktu, bölüm kaldırıldı. Sertifikaların veren kurumu belirtilmediği için şablondaki "· veren" kısmı çıkarıldı.
- Yetenekler "ERP ve veri" ve "Operasyon" olarak gruplandı.

### Eksik / geliştirilebilecek alanlar
- Sertifikaların veren kurumları CV'de yok, bilinmediği için eklenmedi.
- Üretim Mühendisi döneminde (2010–2014) ölçülebilir bir sonuç yok; bu dönem kısa tutuldu.
- Power BI seviyesi "orta" olarak yazıldı. Bu araçla yapılmış bir rapor çalışması varsa eklenebilir.

### Senden gelecek bilgilerle daha da güçlenebilir
1. Lean Six Sigma Green Belt ve PMP sertifikalarını hangi kurumlar verdi?
2. Çalışma geçmişi Ağustos 2010'da başlıyor ama "14 yıldır" dediniz. Hangisi doğru? Özette "10 yılı aşkın" yazdım.
3. Depo yerleşimi ve tedarikçi azaltma çalışmalarında rolünüz tam olarak neydi: yönettiniz mi, içinde yer mi aldınız?
4. Sevkiyat süresi (4 günden 2,5 güne) ve maliyet (%7) sonuçları hangi yıl gerçekleşti?
5. Üretim Mühendisi döneminde verimlilik ölçümünden çıkan bir sonuç (yüzde, adet vb.) var mı?
