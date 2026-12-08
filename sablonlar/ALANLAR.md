# Şablon Alan Standardı

Bütün şablonlar aynı işaretleme kurallarını ve alan adlarını kullanır. Böylece yapay zekâ hangi şablon seçilirse seçilsin aynı şekilde doldurur. Yeni şablon ekleyen katkıcılar da bu kurallara uymalıdır.

## İşaretleme kuralları

| İşaret | Anlamı |
|---|---|
| `{{alan}}` | Yer tutucu. İlgili bilgiyle değiştirilir. Çıktıda hiç `{{…}}` kalmamalıdır. |
| `<!-- BOLUM:ad -->` … `<!-- /BOLUM:ad -->` | Bir CV bölümü. Bu bölüm için veri yoksa **işaretlerle birlikte tamamen silinir**. Ana sütundaki bölümler, talimattaki sıralama kurallarına göre (ör. yeni mezunda Eğitim öne) **bütün olarak yer değiştirebilir**. |
| `<!-- TEKRAR:ad -->` … `<!-- /TEKRAR:ad -->` | Tekrarlanan kayıt (her iş, her okul, her madde…). Her kayıt için blok kopyalanır. İç içe olabilir (ör. `deneyim` içinde `madde`). |
| `data-bos-ise-sil` | Bu özelliği taşıyan öğenin içindeki alan boşsa **öğe tamamen silinir** (ör. not ortalaması yoksa o satır). |

Doldurma bittiğinde bütün `BOLUM` ve `TEKRAR` yorumları ile `data-bos-ise-sil` özellikleri çıktıdan kaldırılır.

## Alanlar

### Başlık
| Alan | Örnek |
|---|---|
| `{{ad_soyad}}` | Elif Yılmaz |
| `{{unvan}}` | Bilgisayar Mühendisi \| Frontend Geliştirme |
| `{{telefon}}` | 0555 000 00 00 |
| `{{eposta}}` | elif@example.com |
| `{{konum}}` | İzmir |
| `BOLUM:foto` → `{{foto}}` | foto.jpg (yalnızca fotoğraflı şablonlarda; fotoğraf yoksa blok silinir, resim `cv.html` ile aynı klasöre konur) |
| `TEKRAR:baglanti` → `{{baglanti}}` | linkedin.com/in/elifyilmaz, github.com/elifyilmaz |

### Bölümler
| Bölüm | Tekrar bloğu | Alanlar |
|---|---|---|
| `ozet` | — | `{{ozet}}` |
| `deneyim` | `TEKRAR:deneyim` | `{{pozisyon}}`, `{{kurum}}`, `{{yer}}`, `{{tarih}}` + `TEKRAR:madde` → `{{madde}}` |
| `egitim` | `TEKRAR:egitim` | `{{bolum}}` (örn. "Bilgisayar Mühendisliği (Lisans)"), `{{okul}}`, `{{tarih}}`, `{{egitim_detay}}` (örn. "GNO: 3.12", isteğe bağlı) |
| `projeler` | `TEKRAR:proje` | `{{proje_adi}}`, `{{proje_detay}}` (teknolojiler / rol, isteğe bağlı), `{{tarih}}` (isteğe bağlı) + `TEKRAR:madde` → `{{madde}}` |
| `yetenekler` | `TEKRAR:yetenek_grubu` | `{{grup}}` (örn. "Frontend"), `{{yetenekler}}` (virgülle ayrılmış liste) |
| `diller` | `TEKRAR:dil` | `{{dil}}`, `{{seviye}}` (örn. "İleri (C1)") |
| `sertifikalar` | `TEKRAR:sertifika` | `{{sertifika}}`, `{{veren}}`, `{{tarih}}` |
| `diger` | `TEKRAR:diger` | `{{etiket}}` (örn. "Ehliyet"), `{{deger}}` (örn. "B sınıfı") |

### Biçim notları
- `{{tarih}}` her zaman hazır biçimde yazılır: `Mar 2021 – Günümüz`, `2020 – 2024`.
- `{{yetenekler}}` düz metindir: `JavaScript, Vue.js, HTML/CSS`. Yıldız, çubuk veya yüzde kullanılmaz.
- HTML özel karakterleri (`&`, `<`, `>`) metin içinde kaçışlanır (`&amp;` vb.).

## Yeni şablon eklemek için
1. Tek dosya olmalı: CSS `<style>` içinde. Harici font, görsel veya JavaScript olmamalı (çevrimdışı çalışmalı).
2. A4 yazdırmaya uygun olmalı (`@page { size: A4; }`).
3. Yukarıdaki alanların hepsini kullanmalı (bir şablon bir bölümü desteklemiyorsa bunu dosyanın başındaki yorumda belirtmeli).
4. Bilgiler metin olarak kalmalı (ATS için). İkon ya da görsel içinde bilgi verilmemeli.
