# Katkı Rehberi

CV Uyum'a katkı için kod bilmen şart değil. En çok ihtiyaç duyulan şey, paketin farklı yapay zekâlarla denenmesi.

## 1. Test sonucu paylaş

1. Paketi ChatGPT, Gemini ya da başka bir yapay zekâ ile kullan.
2. `ornekler/testler/` içindeki hazır CV ve ilanlardan birini seç. Gerçek CV'ni kullanırsan **sonucu paylaşma** ya da bütün kişisel bilgileri değiştir.
3. Bir [issue](../../issues) aç ve şunları yaz:
   - Yapay zekâ ve model adı
   - Kullandığın yol (sayfa / skill / `TALIMAT.md`), şablon, CV ve ilan
   - Ne bekliyordun, ne oldu (sorunlu cümleyi alıntıla)

Özellikle şunlara bak: uydurulmuş bilgi, büyütülmüş rol, yanlış hesaplanmış skor, çıktıda kalan `{{…}}` işaretleri.

## 2. Yeni şablon ekle

1. `sablonlar/klasik.html` dosyasını kopyala ve yeni bir ad ver.
2. Tasarımı değiştir. Alan adlarını ve `BOLUM` / `TEKRAR` işaretlerini [`sablonlar/ALANLAR.md`](sablonlar/ALANLAR.md) dosyasındaki gibi koru.
3. Şunları kontrol et:
   - Tek HTML dosyası, CSS içinde, JavaScript yok
   - A4'e düzgün yazdırılıyor (tarayıcıda Ctrl+P)
   - Metin seçilebiliyor; yazılar görsel olarak gömülmemiş
   - Boş bölümler silindiğinde tasarım bozulmuyor
4. Uydurma verilerle doldurulmuş bir örneği `ornekler/sablon-ornekleri/` klasörüne, ekran görüntüsünü `sablonlar/onizleme/` klasörüne koy.
5. Şablonu `README.md` ve `TALIMAT.md` içindeki tablolara ekle.

## 3. Talimatı iyileştir

- Önce sorunu gösteren bir örnek bul: hangi girdi, hangi hatalı çıktı.
- Kuralı kısa yaz, mümkünse bir ✗ / ✓ örneği ekle.
- `TALIMAT.md` ile `ILANA-GORE-DUZENLE.md` birbiriyle çelişmemeli. Birini değiştirince diğerine de bak.
- `CHATGPT-GEMINI.md` aynı kuralların kısa halidir; ona da yansıt. Sonra `python web/derle.py` ve `python skill/derle.py` çalıştır.
- `python skill/test_cv.py` ve `node web/test.mjs` geçmeli.
- Değişiklikten sonra en az bir testi yeniden çalıştır, sonucu [`ornekler/testler/SONUCLAR.md`](ornekler/testler/SONUCLAR.md) dosyasına ekle.
- **Dürüstlük kurallarını gevşeten** değişiklikler kabul edilmez.

## Gizlilik

Depoya gerçek kişi bilgisi (ad, telefon, e-posta, T.C. kimlik no, fotoğraf) ekleme. Kendi CV'nle yerel test yapacaksan `ornekler/testler/ozel/` klasörünü kullan; bu klasör git dışındadır.
