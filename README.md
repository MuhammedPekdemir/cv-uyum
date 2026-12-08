# CV Uyum

[![Lisans: MIT](https://img.shields.io/badge/lisans-MIT-blue.svg)](LICENSE)
![Durum: geliştirme](https://img.shields.io/badge/durum-geli%C5%9Ftirme-orange.svg)
![Dil: Türkçe](https://img.shields.io/badge/dil-T%C3%BCrk%C3%A7e-red.svg)

> Kendi yapay zekânla (ChatGPT, Claude, Gemini…) dakikalar içinde güçlü ve iş ilanına uygun bir CV hazırla. Ücretsiz, açık kaynak, uydurmasız.

*An open-source instruction pack that turns any AI chatbot into an honest CV writer. Currently Turkish only.*

**Durum:** Geliştirme aşamasında. Talimat ve 6 şablon (2'si fotoğraflı) hazır, farklı yapay zekâlarla testler sürüyor. Ayrıntılar: [YOL-HARITASI.md](YOL-HARITASI.md).

## Nedir?

CV Uyum bir web sitesi ya da uygulama değil, bir **talimat paketi**. Kendi yapay zekâna bu paketteki talimatı ve kendi bilgilerini veriyorsun. O da bilgilerini düzenleyip seçtiğin tasarıma yerleştiriyor. İş ilanı verdiysen CV'ni o ilana göre uyarlıyor.

- **Uydurma yok:** Yapay zekâ sende olmayan bir yetenek ya da deneyim eklemez. İlanda istenip sende olmayanları ayrıca listeler.
- **Uyum skoru:** İlan verirsen CV'nin ilana yüzde kaç uyduğunu, nasıl hesaplandığını ve neyin eksik olduğunu görürsün.
- **ATS uyumlu:** Standart başlıklar ve okunabilir metin. İşe alım sistemleri CV'ni doğru okur.
- **Ücretsiz ve gizli:** Sunucu, üyelik ya da ücret yok. Bilgilerin yalnızca kendi yapay zekâ hesabında kalır.

## Şablonlar

| Klasik | Modern | Minimal | Yaratıcı |
|---|---|---|---|
| ![Klasik](sablonlar/onizleme/klasik.png) | ![Modern](sablonlar/onizleme/modern.png) | ![Minimal](sablonlar/onizleme/minimal.png) | ![Yaratıcı](sablonlar/onizleme/yaratici.png) |
| Tek sütun, sade, kurumsal. ATS uyumu en yüksek. | Renkli yan sütun. Teknoloji, satış, pazarlama. | Bol boşluk, renksiz. Her sektör. | Renkli başlık bandı. Tasarım, medya, reklam. |

**Fotoğraflı şablonlar**

| Profesyonel | Zarif |
|---|---|
| ![Profesyonel](sablonlar/onizleme/profesyonel.png) | ![Zarif](sablonlar/onizleme/zarif.png) |
| Tek sütun, başlıkta yuvarlak fotoğraf. | Açık renkli yan sütunda fotoğraf. |

> Fotoğraflı şablonda fotoğrafını `foto.jpg` adıyla `cv.html` ile aynı klasöre koyman yeterli. Fotoğraf istemezsen yapay zekâ o alanı kaldırır.

Doldurulmuş örnekleri tarayıcında açmak için: [`ornekler/sablon-ornekleri/`](ornekler/sablon-ornekleri/)

## Nasıl kullanılır?

1. Bu sayfanın üstündeki yeşil **Code → Download ZIP** düğmesiyle paketi indir ve zip'i aç.
2. Yapay zekâna (ChatGPT, Claude, Gemini…) yeni bir sohbet aç ve şu dosyaları yükle:
   - `TALIMAT.md`
   - beğendiğin şablon: `sablonlar/klasik.html`, `modern.html`, `minimal.html`, `yaratici.html`, `profesyonel.html` ya da `zarif.html`
   - mevcut CV'n (PDF / Word). Yoksa bilgilerini sohbette yazarsın.
3. **"Başla"** yaz. Başvuracağın bir ilan varsa metnini yapıştır.
4. Yapay zekânın sorularını cevapla. Sonunda sana HTML kodu ve bir rapor verecek.
5. Kodu kopyala, Not Defteri'ne yapıştır ve `cv.html` adıyla kaydet. Dosyayı tarayıcıda aç, **Ctrl+P → PDF olarak kaydet**. "Üst bilgi ve alt bilgi"yi kapat, "Arka plan grafikleri"ni aç.

> **Dosya yükleyemiyor musun?** `TALIMAT.md`'nin içeriğini kopyalayıp sohbete yapıştırman da yeterli. Şablon dosyası olmadan da çalışır, ama o zaman tasarım her seferinde biraz farklı olur.

### Ne alırsın?

- Seçtiğin tasarımda, yazdırmaya hazır (A4) CV
- Neleri değiştirdiğinin kısa özeti
- İlan verdiysen: uyum skoru (ör. `%67 (hesap: 10 / 15)`), eşleşen ve eksik yetkinlikler, geliştirme önerileri

## Gizlilik

Bu paket hiçbir yere veri göndermez. Bilgilerini yalnızca kendi seçtiğin yapay zekâ hizmetine verirsin ve o hizmetin kendi gizlilik kuralları geçerlidir. Talimat, yapay zekâdan T.C. kimlik numarası ve açık adres gibi gereksiz kişisel bilgileri CV'ye koymamasını ister.

## Klasör yapısı

```
cv-uyum/
├── TALIMAT.md            ← yapay zekâya verilecek ana talimat
├── sablonlar/
│   ├── klasik.html, modern.html, minimal.html, yaratici.html
│   ├── profesyonel.html, zarif.html   ← fotoğraflı
│   ├── onizleme/         ← şablon önizleme görselleri
│   └── ALANLAR.md        ← şablon doldurma kuralları (yeni şablon ekleyecekler için)
├── ornekler/
│   ├── sablon-ornekleri/ ← örnek verilerle doldurulmuş şablonlar
│   └── testler/          ← test CV'leri, ilanlar ve sonuçlar
├── YOL-HARITASI.md       ← proje planı
├── LICENSE
└── README.md
```

## Katkı

Her türlü katkıya açığız:

- **Test:** Paketi ChatGPT ya da Gemini ile dene, sonucu bir [issue](../../issues) olarak paylaş. Hangi yapay zekâ, ne oldu, ne beklenirdi? (Gerçek kişisel bilgilerini paylaşma.)
- **Yeni şablon:** [`sablonlar/ALANLAR.md`](sablonlar/ALANLAR.md) dosyasındaki kurallara uyan tek bir HTML dosyası yeterli.
- **Talimat iyileştirme:** Yapay zekânın hatalı davrandığı bir durum bulduysan örneğiyle birlikte bildir.

## Lisans

[MIT](LICENSE). Özgürce kullanabilir, değiştirebilir ve paylaşabilirsin.
