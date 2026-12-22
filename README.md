# CV Uyum

[![Lisans: MIT](https://img.shields.io/badge/lisans-MIT-blue.svg)](LICENSE)
[![Sürüm](https://img.shields.io/github/v/release/MuhammedPekdemir/cv-uyum?label=s%C3%BCr%C3%BCm&color=14594a)](../../releases/latest)
![Dil: Türkçe](https://img.shields.io/badge/dil-T%C3%BCrk%C3%A7e-red.svg)

**CV'ni hazırlar, başvuracağın ilana uydurur, PDF verir.** Sende olmayanı CV'ye yazmaz; ilana ne kadar uyduğunu ve neyin eksik olduğunu açıkça söyler. Ücretsiz, üyelik yok.

*An open-source toolkit that writes honest CVs and tailors them to job ads with any AI assistant. Turkish interface; can also produce English CVs.*

![Ana ekran: İlana uyarla, Sıfırdan CV yap, CV'mi güncelle, CV'mi değiştir](web/ana-ekran.png)

## Başla

| Ne kullanıyorsun? | En kolay yol |
|---|---|
| **ChatGPT, Gemini ya da başka bir yapay zekâ** | **[CV Uyum sayfasını aç](https://muhammedpekdemir.github.io/cv-uyum/)** ve ne yapacağını seç |
| **Claude** | [Skill'i kur](skill/KURULUM.md), sonra "CV hazırla" yaz. PDF doğrudan sohbette gelir |
| **Yapay zekâ kullanmak istemiyorum** | [Aynı sayfada](https://muhammedpekdemir.github.io/cv-uyum/) formu kendin doldur |

### Dört seçenek

| Seçenek | Sen ne verirsin? |
|---|---|
| **İlana uyarla** | İlan metni ve şimdiki CV'n |
| **Sıfırdan CV yap** | Düğmelerden seçimler, kendi yazdığın beceri ve diller, birkaç kısa bilgi |
| **CV'mi güncelle** | Yeni iş, okul, kurs ya da beceri |
| **CV'mi değiştir** | Güçlendir, kısalt, düzelt, İngilizceye çevir seçenekleri |

### Sonra üç adım

![İlana uyarla: solda CV'n, sağda ilan](web/ilana-uyarla.png)

1. İstenen bilgiyi ekle, **Devam et**'e bas. CV dosyanı sürükleyip bırakabilirsin; Word ve metin dosyasını sayfa okur.
2. **ChatGPT**, **Gemini** ya da **Claude** düğmesine bas: mesaj kopyalanır, site açılır. Sohbete yapıştır.
3. Gelen cevabı kopyala, sayfada **Cevabı yapıştır**'a bas; CV'n kendiliğinden dolar. Uyarıları (ilan varsa puanı da) gör, tasarımı seç, **PDF olarak kaydet**.

![Sonuç bölümü: uyum puanı, eksikler ve CV önizlemesi](web/ekran.png)

### İş deneyimi

![Tarihi seç, yaptığın işlere dokun](web/is-tarih.png)

Tarihleri listeden seç, süren işte "Devam ediyor"a bas. Pozisyonunu yazınca mesleğine göre hazır cümleler çıkar; gerçekten yaptıklarına dokun, sayısını biliyorsan yaz. Yapay zekâsız dolduruyorsan kısa özeti de sayfa senin bilgilerinden yazar.

### Beceri ve diller

![Becerini yaz ya da öneriden seç, nerede öğrendiğini işaretle](web/beceri-dil.png)

Becerini kendin yaz ya da mesleğine göre gelen önerilere dokun. İşte mi, kursta mı öğrendiğini işaretlersen CV'n ve puanın buna göre dürüstçe hazırlanır. İstediğin dili ekle; seviyeleri "Günlük konuşmayı yürütürüm" gibi açıklamalardan seç ya da kendin yaz. İlana uyarlarken ilanda geçip CV'nde olmayan beceriler de çıkar; gerçekten sende varsa tek dokunuşla eklersin.

Eski CV'n PDF ise seç; sayfa onu 2. adımda sohbete eklemeni hatırlatır.

Sonraki ilanda bilgilerini tekrar girmezsin: CV'n sayfada kayıtlıysa **İlana uyarla**'yı seçip yalnızca yeni ilanı yapıştır. CV'ni güncellediğinde eski hali de "(önceki)" adıyla durur.

> İnternetsiz kullanmak için [son sürümden](../../releases/latest) `cv-uyum.html` dosyasını indirip çift tıkla.

## Ne alırsın?

- **PDF CV:** 6 tasarım, Türkçe ya da İngilizce
- **Uyum puanı ve karar:** Başvur, önce eksik kapat ya da önerilmez
- **Eksiklerin:** İlanda istenip sende olmayanlar ve kapatırsan puanına katkısı. CV'ye eklenmez, sana söylenir. Gerçekten varsa **Bende var** ile ekleyip yeniden uyarlarsın
- **Ön yazı ve mülakat hazırlığı:** Yapay zekâna yapıştıracağın hazır mesajlar
- **Başvuru takibi:** Başvurdum, görüşme, kabul, ret
- **İlan karşılaştırması:** Birden fazla ilana uydurduysan puanları yan yana
- **Uydurma kontrolü:** İlana uydurulan CV'de Ana CV'nde olmayan beceri, sayı, iş ya da dil seviyesi çıkarsa uyarır

Uyum puanı bir tahmindir, şirketin puanı değildir. CV'yi göndermeden önce her cümlesini oku.

## Tasarımlar

| Klasik | Modern | Minimal |
|---|---|---|
| ![Klasik](sablonlar/onizleme/klasik.png) | ![Modern](sablonlar/onizleme/modern.png) | ![Minimal](sablonlar/onizleme/minimal.png) |
| Tek sütun, kurumsal. İşe alım yazılımları için en güvenlisi. | Renkli yan sütun. Teknoloji, satış, pazarlama. | Bol boşluk, renksiz. Her sektör. |

| Yaratıcı | Profesyonel | Zarif |
|---|---|---|
| ![Yaratıcı](sablonlar/onizleme/yaratici.png) | ![Profesyonel](sablonlar/onizleme/profesyonel.png) | ![Zarif](sablonlar/onizleme/zarif.png) |
| Renkli başlık. Tasarım, medya, reklam. | Yuvarlak fotoğraf (isteğe bağlı). | Yan sütunda fotoğraf (isteğe bağlı). |

## Gizlilik

- Sayfanın sunucusu yoktur ve ağ erişimi kapalıdır: yazdıkların bize ya da başka bir yere gönderilmez.
- Sayfadaki CV'n mesaja eklenirken adın, telefonun, e-postan, bağlantıların ve fotoğrafın çıkarılır.
- Kutuya kendin yazdığın metinden T.C. kimlik no, cep telefonu ve e-posta çıkarılır; adın gibi diğer bilgiler kalır.
- Yapay zekâya yapıştırdığın her şey (eski CV dosyan dahil) o hizmete gider ve onun gizlilik kuralları geçerlidir.
- "Bu cihazda hatırla"yı açarsan bilgilerin yalnızca o tarayıcıda saklanır. Ortak bilgisayarda açma. Bunun dışında yalnızca açık/koyu tema seçimin saklanır.

## Sık sorulanlar

**Cevap yarım kaldı.** Yapay zekâya "JSON'un tamamını yeniden ver" yaz.

**PDF'te üstte tarih ya da adres görünüyor.** Yazdırma penceresinde "Üst bilgi ve alt bilgi"yi kapat, "Arka plan grafikleri"ni aç.

**Telefonda olur mu?** Sayfa telefonda açılır. PDF için tarayıcının yazdır menüsünü kullanır; en rahatı bilgisayardır.

**Beni işe aldırır mı?** Hayır. Gerçek bilgini daha açık ve ilana uygun anlatmanı sağlar.

## Geliştiriciler için

| Dosya | Görev |
|---|---|
| `cv-uyum.html` | Sayfa (React). `web/src/`, `CHATGPT-GEMINI.md` ve `sablonlar/` dosyalarından tek dosya olarak üretilir |
| `CHATGPT-GEMINI.md` | Sayfanın kopyaladığı kısa talimat |
| `skill/` | Claude skill'i. `python skill/derle.py` ile paketlenir |
| `TALIMAT.md`, `ILANA-GORE-DUZENLE.md` | Ayrıntılı kurallar. Skill'in kural dosyaları buradan üretilir; sayfa olmadan doğrudan yapay zekâya da verilebilir |
| `sablonlar/` | Tasarımlar ve [şablon kuralları](sablonlar/ALANLAR.md) |
| `ornekler/` | Örnek çıktılar, kurgusal test CV'leri ve sonuçlar |

Sayfayı değiştirmek için: `cd web`, `npm install`, `npm run derle`. Kaynak `web/src/` içindedir; sayfayı kullananın bir şey kurması gerekmez.

Testler: `python skill/test_cv.py` ve `node web/test.mjs`

Katkı için [KATKI.md](KATKI.md), planlananlar için [YOL-HARITASI.md](YOL-HARITASI.md). Hata bildirirken gerçek kişisel bilgilerini paylaşma.

## Lisans

[MIT](LICENSE)
