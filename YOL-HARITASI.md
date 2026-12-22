# CV Uyum — Yol Haritası

## Proje özeti

Açık kaynaklı, ücretsiz bir **CV talimat paketi**. Kullanıcı paketi indirir, kendi yapay zekâsına (ChatGPT, Claude, Gemini vb.) talimat dosyasını, kendi CV'sini veya bilgilerini ve isterse iş ilanını verir. Yapay zekâ, paketteki kurallara göre en iyi CV'yi hazırlar ve seçilen şablona yerleştirir.

**Temel ilkeler**
- **Yerel ve ücretsiz:** Sunucu, API anahtarı, üyelik yok.
- **Dürüstlük:** Yapay zekâ kişide olmayan yetenek veya deneyim **asla eklemez**. Eksikleri yalnızca raporlar.
- **Her yapay zekâda çalışma:** Talimatlar tek bir modele bağımlı olmaz.
- **Kolay katkı:** Yeni şablon eklemek basit olur.

---

## Faz 0 — Hazırlık

- [ ] Açık kararları netleştir (sayfanın sonundaki liste)
- [x] GitHub deposunu aç (`cv-uyum`) ✅
- [x] Lisansı ekle (MIT) ✅
- [x] Klasör yapısını kur ✅ (`sablonlar/`, `ornekler/`, `README.md`)

**Çıktı:** Boş ama düzenli bir depo.

---

## Faz 1 — Ana talimat dosyası (`TALIMAT.md`) — ✅ ilk taslak hazır, Faz 3'te test edilecek

Projenin kalbi. Yapay zekânın nasıl davranacağını tanımlar.

- [x] **Rol ve amaç:** "Sen deneyimli bir İK uzmanı ve CV yazarısın…"
- [x] **Konuşma akışı:**
  1. Şablon seçtir (görsel tarif + isim)
  2. CV / bilgi iste, iş ilanı olup olmadığını sor
  3. Eksik kritik bilgileri sor (iletişim, tarih aralıkları, sonuçlar)
  4. CV'yi üret
  5. Değişiklik özeti ve uyum raporu ver
- [x] **Yazım kuralları**
  - Maddeler güçlü fiillerle başlar ("Geliştirdim", "Yönettim", "Azalttım")
  - Mümkünse ölçülebilir sonuç (%, sayı, süre)
  - Uzunluk: 0–5 yıl deneyim için 1 sayfa, fazlası için en fazla 2 sayfa
  - Klişe ve boş ifadeleri ("çalışkan", "takım oyuncusu") temizle
  - Türkçe yazım, imla ve tutarlı tarih formatı
- [x] **ATS uyumu:** Standart başlıklar, tablo ve görselin metni bozmaması, anahtar kelimelerin doğal kullanımı
- [x] **İlana uyarlama modu**
  - İlandan zorunlu ve tercih edilen yetkinlikleri çıkar
  - CV ile eşleştir ve **uyum skoru** ver (ör. %72)
  - Eşleşen deneyimleri öne al, özeti ilana göre yeniden yaz
  - Eksikleri "Geliştirilebilecek alanlar" listesinde ayrıca göster
- [x] **Uydurmama kuralı:** Kesin ve tekrarlanan bir kural olarak yaz, örneklerle pekiştir
- [x] **Türkiye'ye özgü notlar:** Fotoğraf, askerlik durumu, ehliyet gibi alanlar isteğe bağlı olsun. Kullanıcıya sorulsun.
- [x] **Çıktı formatı:** Seçilen şablonun doldurulmuş tam HTML'i, ardından kısa bir değişiklik özeti

**Çıktı:** Tek başına çalışan `TALIMAT.md` (ilk testler şablonsuz, düz metin çıktıyla yapılabilir).

---

## Faz 2 — Şablonlar (`sablonlar/`) — ✅ hazır

Her şablon tek, bağımsız bir HTML dosyası olur. CSS dosyanın içinde, yazdırmaya (A4) uygun.

- [x] `klasik.html` — tek sütun, sade, kurumsal (ATS'ye en uygun)
- [x] `modern.html` — ince renk vurgusu, kenar çubuğunda yetenekler
- [x] `minimal.html` — bol boşluk, tipografi odaklı
- [x] `yaratici.html` — tasarım ve medya meslekleri için daha renkli
- [x] `profesyonel.html`, `zarif.html` — fotoğraflı şablonlar (fotoğraf isteğe bağlı, `{{foto}}` alanı)
- [x] Ortak alan standardı: `sablonlar/ALANLAR.md` (talimatın 7.1 bölümünde de özetlendi)
- [x] Her şablon için önizleme görseli (`sablonlar/onizleme/*.png`)
- [x] Chrome ile PDF çıktısı doğrulandı: normal veri 1 sayfa, uzun veri 2 sayfa ve sayfa geçişleri düzgün, boş bölümler siliniyor, PDF metni ATS için düzgün okunuyor

**Çıktı:** 6 şablon (2'si fotoğraflı) ve önizlemeleri.

---

## Faz 3 — Test

- [x] Örnek CV'ler: 5 hazır (`ornekler/testler/`: yeni mezun, orta seviye satış, kıdemli yönetici, kariyer değiştiren, öğretmen) ✅
- [x] Örnek iş ilanları (normal + gizli talimat içeren) ✅
- [~] Her birini **ChatGPT, Claude, Gemini** ile dene: Claude (Sonnet, Haiku) ile Tur 1 (5/5) ve Tur 2 (Haiku, 11 koşu, 8 ilk koşuda 5 tam geçti, düzeltme sonrası 3'ü de geçti) yapıldı. Bkz. `ornekler/testler/SONUCLAR.md`. ChatGPT ve Gemini bekliyor.
- [ ] Kontrol listesi:
  - [x] Akış doğru ilerliyor mu (soru soruyor mu)? Çok turlu testte 3 tur geçti (Claude Haiku) ✅
  - [x] Uydurma bilgi eklendi mi? Eklenmedi; küçük eylem eklemeleri düzeltildi (Claude) ✅
  - [x] HTML bozulmadan, tam olarak geliyor mu? 14/14 temiz, işaret kalmadı (Claude) ✅
  - [x] PDF tek / iki sayfaya düzgün sığıyor mu? Hepsi 1 sayfa, kıdemli 2 sayfa. Gözle kontrol bekliyor
  - [x] Uyum skoru tutarlı mı? Aynı girdide Tur 1 ve Tur 2 aynı skoru verdi ✅
  - [ ] Aynı kontrolleri ChatGPT ve Gemini'de yap → v1.x
- [~] Sonuçlara göre talimatı iyileştir: Tur 1 düzeltmeleri Tur 2'de doğrulandı, Tur 2 düzeltmeleri uygulandı ve başarısız 3 testte doğrulandı. ChatGPT ve Gemini sonrası yeniden bakılacak.
- [ ] Dosya yükleme sınırlarını araştır: Talimat ve şablon ayrı mı yüklenecek, yoksa şablonlar talimatın içine mi gömülecek?

**Çıktı:** Üç büyük yapay zekâda güvenilir çalışan paket ve `ornekler/` klasöründe önce/sonra örnekleri.

---

## Faz 4 — Dokümantasyon ve yayın (v1.0)

- [x] README: adım adım kullanım ✅ (ekran görüntüleri → v1.x)
- [x] "Hızlı başlangıç" ✅
- [ ] Önce/sonra örnek görselleri → v1.x
- [x] `KATKI.md` ✅
- [x] Gizlilik notu ✅
- [x] GitHub Release v1.0 (zip olarak indirilebilir) ✅

**Çıktı:** Herkese açık ilk sürüm.

---

## Faz 5 — Sonrası (v1.x ve sonrası, isteğe bağlı)

- [ ] **İngilizce destek** (talimat ve şablonlar, ya da kullanıcı diline göre otomatik)
- [x] **Ön yazı** ✅ (`ILANA-GORE-DUZENLE.md`)
- [x] **Mülakat hazırlığı** ✅ (`ILANA-GORE-DUZENLE.md`)
- [ ] **Claude Skill / Custom GPT / Gemini Gem** sürümleri: tek tıkla kullanım
- [x] **LinkedIn profil metni** ✅ (`ILANA-GORE-DUZENLE.md`)
- [ ] Topluluk şablonları galerisi

---

## Faz 6 — Web sayfası (v1.1)

**Hedef:** GitHub veya yapay zekâ bilmeyen biri sayfayı açar, formu doldurur, PDF'ini alır.
**Biçim:** Tek dosya (`cv-uyum.html`). İnternetsiz çalışır, CV'yi hiçbir yere göndermez.

### Aşama 1 — Temel sayfa (yapay zekâsız)
- [x] Form: kişisel bilgiler ve `ALANLAR.md`'deki bütün bölümler; kayıt ekleme, silme, sıralama
- [x] 6 şablonla canlı önizleme; şablon değişince bilgiler kaybolmaz, fotoğraf isteğe bağlı
- [x] Tarayıcıdan PDF olarak kaydetme (metin seçilebilir)
- [x] **Bir kez gir:** isteğe bağlı "Bu cihazda hatırla" ve "Bilgilerimi sil"
- [x] **Yedek dosyası:** bilgileri indirme ve başka cihazda geri yükleme; CV bitince hatırlatma
- [x] **Birden fazla CV:** ana CV'den ilana özel kopya oluşturma; ana CV bozulmaz

### Aşama 2 — Uyarılar
- [x] Eksik iletişim, klişe ifade, T.C. kimlik no, sayfa taşması
- [x] Ana CV'de olmayan beceri, sayı, iş, sertifika ve dil seviyesi; yanlış işe bağlanan araç
- [ ] Tutarsız tarih (skill'de var, sayfada yok)

### Aşama 3 — Yapay zekâ köprüsü (isteğe bağlı)
- [x] Eski CV'den formu doldurma: kullanıcı kendi yapay zekâsından gelen cevabı yapıştırır
- [x] İlana göre düzenleme: kısaltılmış talimat + CV + ilan kopyalanır, iletişim bilgileri eklenmez
- [ ] Eski ve yeni metin yan yana gösterilir, her değişikliği kullanıcı onaylar
- [x] Uyum puanını sayfa hesaplar
- [x] Bozuk ya da yarım cevap mevcut CV'yi değiştirmez
- [x] Kopyalamadan önce verinin seçilen yapay zekâya gideceği söylenir

### Aşama 3b — Ana ekran (v1.3)
- [x] Dört seçenek: ilana uyarla, sıfırdan yap, güncelle, değiştir
- [x] Güncellemede eski halin saklanması ve değişenlerin gösterilmesi
- [x] Ön yazı ve mülakat mesajı, başvuru durumu

### Aşama 3c — Yeni tasarım (v1.4)
- [x] Her seçeneğe ayrı renk, tek seferde tek adım, simgeli seçenek kartları
- [x] Akışta CV'nin küçük resmi, "Yapıştır" düğmesi, sürükle bırak, ilanda geçen beceriler
- [x] Sonuçta "Bende var" ile eksiği ekleyip yeniden uyarlama
- [x] Açık tema varsayılan, koyu tema düğmesi

### Aşama 3d — React ve beceri/dil girişi (v1.5)
- [x] Sayfa React bileşenlerine ayrıldı; çıktı yine tek dosya, internetsiz açılıyor
- [x] Beceri: kendin yaz, yazarken öneri, mesleğe göre hazır öneriler, "nerede öğrendin?"
- [x] Dil: istediğin dil, açıklamalı seviyeler, belge puanı
- [x] İlanda geçip CV'de olmayan beceriler tek dokunuşla eklenir

### Aşama 3e — Yazmak yerine seç (v1.6)
- [x] Tarihler ay ve yıl listesinden seçilir, "Devam ediyor" düğmesi var
- [x] 15 meslek alanı için hazır iş cümleleri, isteğe bağlı sayı
- [x] Yapay zekâsız dolduranlara bilgilerinden özet
- [x] Bitişi başlangıcından önce olan kayıt için uyarı

### Aşama 4 — Test
- [x] 5 örnek CV × 6 şablon, uzun CV, boş bölümler, Türkçe karakterler
- [ ] Edge, Firefox ve gerçek telefon (Chrome ve telefon boyutu denendi); internet kapalıyken açılış
- [x] Köprü için gerçek ChatGPT ve Gemini denemesi (birer kurgusal CV)

### Aşama 5 — Yayın
- [x] GitHub Pages linki, indirilebilir dosya, README'de "Hemen kullan"

**Kapsam dışı:** üyelik, sunucu, site içi yapay zekâ, Word çıktısı, PDF'ten CV okuma.

---

## Faz 7 — Claude skill'i

Öncelik web sayfasından buraya geçti: kullanıcı CV'sini hazırlasın ve ilana uydursun, en az adımla.

- [x] Sıfırdan ya da eski CV'den (PDF, Word, metin) CV, doğrudan PDF
- [x] İlana uydurma, puanı araçla hesaplama, birden fazla ilanı karşılaştırma
- [x] Uydurma beceri, sayı, iş, tarih ve dil seviyesinde PDF'i durdurma
- [x] İngilizce CV
- [x] Kariyer sitesi formları için düz metin
- [x] Otomatik testler (`python skill/test_cv.py`)
- [x] Skill'i bilmeyen ajanlarla körleme deneme (2 kurgusal kişi)
- [ ] claude.ai üzerinde PDF denemesi
- [x] ChatGPT ve Gemini için sayfa ve kısa talimat

---

## Açık kararlar

| Konu | Seçenekler | Öneri |
|---|---|---|
| Dil | Sadece Türkçe / Türkçe + İngilizce | v1 Türkçe, Faz 5'te İngilizce |
| Çıktı formatı | HTML / Markdown / LaTeX | HTML (her yapay zekâ üretir, PDF'e kolay çevrilir) |
| Şablonlar nerede? | Ayrı dosyalar / talimatın içinde | Faz 3 testlerine göre karar |
| Lisans | MIT / Apache 2.0 / GPL | MIT |
| Fotoğraf alanı | Var / yok / isteğe bağlı | İsteğe bağlı |

---

## Riskler

| Risk | Önlem |
|---|---|
| Yapay zekâ bilgi uydurur | Talimatta kesin kural, örnekler ve Faz 3'te özel test |
| Farklı yapay zekâlar farklı davranır | Üç modelde test, model bağımsız sade dil |
| HTML çıktısı yarıda kesilir (uzun yanıt) | Şablonları sade tut, "devam et" yönergesi ekle |
| Dosya yükleme sınırları | Tek dosyalık "gömülü" sürüm seçeneği |
| PDF'te sayfa taşması | A4 yazdırma CSS'i, uzunluk kuralları |
