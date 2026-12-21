"""Skill aracının testleri.  Çalıştır:  python skill/test_cv.py
Kişiler kurgusaldır. PDF testi bilgisayarda Chrome/Edge yoksa atlanır.
"""
import contextlib
import copy
import io
import json
import re
import sys
import tempfile
import unittest
import zipfile
from datetime import date
from pathlib import Path

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent / "cv-uyum" / "araclar"))
import cv  # noqa: E402

KAYNAK = """Elif Yılmaz, İzmir 0555 000 00 00 elif@example.com
Ege Üniversitesi Bilgisayar Mühendisliği 2020-2024, ortalama 3.12
Deniz Teknoloji yazılım stajyeri Temmuz 2023 - Eylül 2023: Vue.js ile bazı sayfaları yaptım, hata düzeltmeye yardım ettim
200'den fazla öğrencinin kullandığı etkinlik uygulaması. JavaScript, Git biliyorum. İngilizce B1"""


def ornek(**k):
    c = {"ad": "Ana CV", "kisi": {"ad_soyad": "Elif Yılmaz", "unvan": "Bilgisayar Mühendisi", "eposta": "elif@example.com", "konum": "İzmir"},
         "ozet": "Vue.js ile arayüz geliştiren mühendis.",
         "deneyim": [{"pozisyon": "Yazılım Stajyeri", "kurum": "Deniz Teknoloji", "bas": "Tem 2023", "bit": "Eyl 2023",
                      "maddeler": "Vue.js ile bazı sayfaları yaptım.\nHata düzeltmeye yardım ettim."}],
         "egitim": [{"bolum": "Bilgisayar Mühendisliği", "okul": "Ege Üniversitesi", "bas": "2020", "bit": "2024"}],
         "projeler": [{"proje_adi": "Etkinlik uygulaması", "maddeler": "200'den fazla öğrencinin kullandığı uygulamayı yaptım."}],
         "yetenekler": [{"grup": "Yazılım", "yetenekler": "JavaScript, Vue.js, Git"}],
         "diller": [{"dil": "İngilizce", "seviye": "Orta (B1)"}], **k}
    cv.bicim_denetle(c)
    return c


def kopya(ana, **k):
    c = {**copy.deepcopy(ana), "ad": "İlan", **k}
    cv.bicim_denetle(c)
    return c


def calistir(*arg):
    cikti, eski = io.StringIO(), sys.argv
    cikti.reconfigure = lambda **_: None
    sys.argv = ["cv.py", *map(str, arg)]
    try:
        with contextlib.redirect_stdout(cikti):
            kod = cv.main()
    finally:
        sys.argv = eski
    return kod, cikti.getvalue()


class Durustluk(unittest.TestCase):
    def setUp(self):
        self.ana = ornek()

    def denetle(self, **k):
        return cv.denetle(kopya(self.ana, **k), self.ana, KAYNAK)

    def test_ana_cv_temiz(self):
        self.assertEqual(cv.denetle(self.ana, self.ana, KAYNAK), ([], []))

    def test_degismeyen_kopya_temiz(self):
        self.assertEqual(self.denetle(), ([], []))

    def test_uydurmalar_pdf_durdurur(self):
        d = self.ana["deneyim"][0]
        for ad, k in {
            "beceri": {"yetenekler": [{"grup": "", "yetenekler": "JavaScript, React"}]},
            "sayı": {"ozet": "3 yıl deneyimli mühendis."},
            "dil seviyesi": {"diller": [{"dil": "İngilizce", "seviye": "İleri (C1)"}]},
            "pozisyon": {"deneyim": [{**d, "pozisyon": "Frontend Developer"}]},
            "tarih": {"deneyim": [{**d, "bas": "Tem 2021"}]},
            "aynı iş iki kez": {"deneyim": [d, d]},
            "sertifika": {"sertifikalar": [{"sertifika": "AWS Certified Developer"}]},
        }.items():
            with self.subTest(ad):
                self.assertTrue(self.denetle(**k)[0])

    def test_supheliler_uyarilir(self):
        d = self.ana["deneyim"][0]
        for ad, k in {
            "sınır düşmüş": {"deneyim": [{**d, "maddeler": "Vue.js ile sayfaları yaptım.\nHata düzeltmeye yardım ettim."}]},
            "rol büyümüş": {"deneyim": [{**d, "maddeler": d["maddeler"] + "\nEkibi yönettim."}]},
            "beyan deneyim olmuş": {"ozet": "Git ile çalışan mühendis."},
            "unvan": {"kisi": {**self.ana["kisi"], "unvan": "Frontend Developer"}},
            "araç yanlış işte": {"deneyim": [{**d, "maddeler": d["maddeler"] + "\nJavaScript ile form yaptım."}]},
            "klişe": {"ozet": "Dinamik mühendis."},
        }.items():
            with self.subTest(ad):
                self.assertTrue(self.denetle(**k)[1])

    def test_kimlik_no_durdurur(self):
        self.assertTrue(self.denetle(diger=[{"etiket": "No", "deger": "12345678901"}])[0])

    def test_ingilizce_ceviri(self):
        en = dict(dil="en", ozet="Engineer building interfaces with Vue.js.",
                  egitim=[{"bolum": "BSc Computer Engineering", "okul": "Ege University", "bas": "2020", "bit": "2024"}],
                  projeler=[{"proje_adi": "Event app", "maddeler": "Built an app used by over 200 students."}],
                  diller=[{"dil": "English", "seviye": "Intermediate (B1)"}])
        is_ = {"pozisyon": "Software Intern", "kurum": "Deniz Teknoloji", "bas": "Jul 2023", "bit": "Sep 2023", "maddeler": "Built some pages with Vue.js."}
        self.assertEqual(self.denetle(**en, deneyim=[is_])[0], [])
        self.assertTrue(self.denetle(**en, deneyim=[{**is_, "bas": "Jul 2021"}])[0])
        self.assertTrue(self.denetle(**{**en, "diller": [{"dil": "English", "seviye": "Advanced (C1)"}]}, deneyim=[is_])[0])
        self.assertTrue(any("liderlik" in u for u in self.denetle(**en, deneyim=[{**is_, "maddeler": "Led the team."}])[1]))


class Tarih(unittest.TestCase):
    def test_ay_no(self):
        for s, b in {"Mar 2021": (2021, 3), "Mart 2021": (2021, 3), "03/2021": (2021, 3), "Ağu 2023": (2023, 8), "Aug 2023": (2023, 8),
                     "Şubat 2018": (2018, 2), "Kasım 2019": (2019, 11), "Jun 2020": (2020, 6), "2016": (2016, 1), "Expected Jun 2028": (2028, 6), "Haz 2028 (beklenen)": (2028, 6), "ILIK 2020": None, "13/2020": None}.items():
            with self.subTest(s):
                self.assertEqual(cv.ay_no(s), b and b[0] * 12 + b[1])
        self.assertEqual(cv.ay_no("Günümüz"), date.today().year * 12 + date.today().month)

    def test_ust_uste_isler_bir_kez_sayilir(self):
        c = ornek(deneyim=[{"kurum": "B", "bas": "Oca 2020", "bit": "Oca 2022"}, {"kurum": "A", "bas": "Oca 2019", "bit": "Oca 2021"}])
        self.assertEqual(cv.deneyim_yili(c), 3)

    def test_yil_iddiasi(self):
        isler = [{"pozisyon": "Uzman", "kurum": "A", "bas": "Oca 2015", "bit": "Haz 2023", "maddeler": "Rapor yazdım."}]
        c = ornek(ozet="8 yılı aşkın deneyim.", deneyim=isler)
        self.assertFalse([u for u in cv.denetle(c, c, KAYNAK + "Ocak 2015 - Haziran 2023")[1] if "yıl" in u or "sayı" in u])
        c = ornek(ozet="7 yılı aşkın deneyim.", deneyim=isler)
        self.assertFalse([u for u in cv.denetle(c, c, KAYNAK + "Ocak 2015 - Haziran 2023")[1] if "sayı" in u])
        c = ornek(ozet="14 yıllık deneyim.", deneyim=isler)
        self.assertTrue([u for u in cv.denetle(c, c, KAYNAK)[1] if "14 yıl" in u])

    def test_takvim_yili_deneyim_sayilmaz(self):
        c = ornek(ozet="2023 yılında staj yaptı.")
        self.assertFalse([u for u in cv.denetle(c, c, KAYNAK)[1] if "yıl yazıyor" in u])

    def test_sayi_yazimi(self):
        self.assertEqual(cv.sayilar("4.000 kişi, 2,5 gün, 3.12"), cv.sayilar("4,000 people, 2.5 days, 3.12"))

    def test_bozuk_tarih(self):
        self.assertTrue(cv.tarih_denetle(ornek(deneyim=[{"kurum": "A", "bas": "Mar 2022", "bit": "Mar 2021"}])))
        self.assertTrue(cv.tarih_denetle(ornek(deneyim=[{"kurum": "A", "bas": "geçen yaz", "bit": "Mar 2021"}])))


class Cikti(unittest.TestCase):
    def test_sablonlar(self):
        for s in cv.SABLONLAR:
            for dil in ("tr", "en"):
                with self.subTest(s, dil=dil):
                    h = cv.cv_html(ornek(sablon=s, dil=dil, ozet='<b>"A&B"</b>'))
                    self.assertNotRegex(h, r"\{\{|BOLUM|TEKRAR|\ue000|\ue001")
                    self.assertIn("&lt;b&gt;", h)
                    self.assertIn(f'<html lang="{dil}">', h)
                    self.assertEqual("Education" in h, dil == "en")
                    if dil == "en":
                        self.assertNotRegex(h, "<h2>[^<]*(?:Deneyim|Eğitim|Yetenek|Diller|İletişim|Profil<)")

    def test_adresler(self):
        h = cv.bagla("baglanti", "linkedin.com/in/elif-yilmaz")
        self.assertIn('href="https://linkedin.com/in/elif-yilmaz"', h)
        self.assertIn("nowrap", h)
        self.assertIn('href="mailto:a-b@example.com"', cv.bagla("eposta", "a-b@example.com"))
        self.assertIn('>github.com/<wbr>elif/<wbr>x</a>. Bitti', cv.bagla("madde", "Kod: github.com/elif/x. Bitti"))
        for duz in ("Vue.js ve HTML/CSS", "Node.js/Express", "ASP.NET/MVC", "javascript:alert(1)"):
            self.assertEqual(cv.bagla("madde", duz), duz)

    def test_duz_metin(self):
        m = cv.duz_metin(ornek())
        self.assertIn("İŞ DENEYİMİ\nYazılım Stajyeri | Deniz Teknoloji | Tem 2023 – Eyl 2023\n- Vue.js", m)
        self.assertIn("WORK EXPERIENCE", cv.duz_metin(ornek(dil="en")))

    def test_uret(self):
        with tempfile.TemporaryDirectory() as t:
            y = Path(t) / "cv.json"
            y.write_text(json.dumps({"uygulama": "cv-uyum", "cvler": [ornek()]}), encoding="utf-8")
            kod, c = calistir("uret", y, "--cikti", t, "--duz")
            self.assertEqual(kod, 0, c)
            self.assertTrue((Path(t) / "Elif-Yılmaz-CV.txt").is_file())
            if not cv.tarayici():
                self.skipTest("tarayıcı yok")
            self.assertIn("(1 sayfa)", c)

    def test_uydurma_dosya_uretmez(self):
        with tempfile.TemporaryDirectory() as t:
            y, ana = Path(t) / "cv.json", ornek()
            y.write_text(json.dumps({"uygulama": "cv-uyum", "cvler": [ana, kopya(ana, yetenekler=[{"grup": "", "yetenekler": "React"}])]}), encoding="utf-8")
            kod, _ = calistir("uret", y, "--cv", "İlan", "--cikti", t)
            self.assertEqual((kod, [p.name for p in Path(t).iterdir()]), (1, ["cv.json"]))

    def test_bozuk_girdi(self):
        with tempfile.TemporaryDirectory() as t:
            y = Path(t) / "cv.json"
            for metin in ("{", "[]", '{"uygulama":"cv-uyum","cvler":[{"isim":"x"}]}', '{"uygulama":"cv-uyum","cvler":[{"dil":"de"}]}'):
                y.write_text(metin, encoding="utf-8")
                with self.subTest(metin):
                    kod, c = calistir("uret", y)
                    self.assertEqual(kod, 1)
                    self.assertIn("HATA", c)


class Word(unittest.TestCase):
    def docx(self, t, govde, **ek):
        ns = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"'
        y = Path(t) / "eski.docx"
        with zipfile.ZipFile(y, "w") as z:
            z.writestr("word/document.xml", f"<w:document {ns}><w:body>{govde}</w:body></w:document>")
            z.writestr("word/header1.xml", f"<w:hdr {ns}><w:p><w:r><w:t>Elif Yılmaz</w:t></w:r></w:p></w:hdr>")
            z.writestr("word/_rels/document.xml.rels", '<Relationships><Relationship Type="x/hyperlink" TargetMode="External" Target="https://linkedin.com/in/elif"/></Relationships>')
        return y

    def test_oku(self):
        p = lambda x: f"<w:p><w:r>{x}</w:r></w:p>"
        kutu = f"<w:txbxContent>{p('<w:t>Beceriler</w:t>')}</w:txbxContent>"
        govde = (p("<w:t>Uzman</w:t><w:tab/><w:t>2020</w:t>") + f"<w:tbl><w:tr><w:tc>{p('<w:t>Excel</w:t>')}</w:tc></w:tr></w:tbl>"
                 + p(f"<mc:AlternateContent><mc:Choice>{kutu}</mc:Choice><mc:Fallback>{kutu}</mc:Fallback></mc:AlternateContent>"))
        with tempfile.TemporaryDirectory() as t:
            kod, c = calistir("oku", self.docx(t, govde), "--cikti", Path(t) / "kaynak.txt")
            self.assertEqual(kod, 0)
            self.assertEqual(c.count("Beceriler"), 1)
            for x in ("Elif Yılmaz", "Uzman\t2020", "Excel", "linkedin.com/in/elif"):
                self.assertIn(x, c)
            self.assertEqual(calistir("oku", Path(t) / "eski.docx", "--cikti", Path(t) / "kaynak.txt")[0], 1, "var olan dosya ezilmemeli")

    def test_word_olmayan(self):
        with tempfile.TemporaryDirectory() as t:
            y = Path(t) / "a.docx"
            y.write_bytes(b"\xd0\xcf\x11\xe0")
            self.assertEqual(calistir("oku", y)[0], 1)


class Puan(unittest.TestCase):
    g = staticmethod(lambda guc, tur="Z", **k: {"ad": k.pop("ad", "X"), "tur": tur, "guc": guc, "kanit": "Vue.js ile sayfaları yaptım" if guc else "", **k})

    def test_hesap(self):
        p = cv.puanla({"gereksinimler": [self.g(1.0, oncelikli=True), self.g(.4), self.g(0, "T"), self.g(1.0, "Y")]})
        self.assertEqual((p["alinan"], p["toplam"], p["uyum"]), (4 + 1.2 + .5, 8.5, 67))

    def test_bantlar(self):
        for guc, isaret in ((.75, "🟢"), (.74, "🟡"), (.55, "🟡"), (.54, "🟠"), (.35, "🟠"), (.34, "🔴")):
            self.assertIn(isaret, cv.puanla({"gereksinimler": [self.g(guc)]})["karar"])

    def test_eleme(self):
        tam = [self.g(1.0)] * 5
        for ad, g in {"koşul": {"kosullar": [{"ad": "Ehliyet", "durum": "hayir"}], "gereksinimler": tam},
                      "dil": {"gereksinimler": tam + [self.g(.2, cins="dil")]},
                      "süre": {"kidemli": True, "gereksinimler": tam + [self.g(.4, cins="sure")]},
                      "yıldız": {"gereksinimler": tam + [self.g(0, oncelikli=True)]}}.items():
            with self.subTest(ad):
                self.assertIn("🔴", cv.puanla(g)["karar"])

    def test_kanitsiz_puan_yok(self):
        with self.assertRaises(cv.Hata):
            cv.puanla({"gereksinimler": [{"ad": "React", "tur": "Z", "guc": 1.0}]})

    def test_uydurma_kanit_ve_karsilastirma(self):
        with tempfile.TemporaryDirectory() as t:
            b, x, y = (Path(t) / n for n in ("cv.json", "a.json", "b.json"))
            b.write_text(json.dumps({"uygulama": "cv-uyum", "cvler": [ornek()]}), encoding="utf-8")
            x.write_text(json.dumps({"ilan": "Zayıf", "gereksinimler": [self.g(.2)]}), encoding="utf-8")
            y.write_text(json.dumps({"ilan": "Güçlü", "gereksinimler": [self.g(1.0), {**self.g(1.0, ad="React"), "kanit": "React projesi geliştirdim"}], "anahtar": ["HTML5", "Vue.js"]}), encoding="utf-8")
            c = calistir("puan", y, "--bilgi", b)[1]
            self.assertEqual(re.findall(r'UYARI: "(\w+)"', c), ["React"])
            self.assertIn("2 önemli kelimesinden 1 tanesi", c)
            c = calistir("puan", x, y)[1]
            self.assertLess(c.index("Güçlü"), c.index("Zayıf"))


if __name__ == "__main__":
    unittest.main()
