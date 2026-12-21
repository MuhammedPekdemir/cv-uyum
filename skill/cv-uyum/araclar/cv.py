"""CV Uyum aracı: CV'yi denetler, şablona yerleştirir, PDF yapar, ilan puanını hesaplar.

Yalnızca Python standart kütüphanesini kullanır; internete bağlanmaz.

  cv.py oku   eski-cv.docx [--cikti kaynak.txt]
  cv.py uret  cv-bilgilerim.json [--cv AD] [--kaynak kaynak.txt] [--sablon AD] [--cikti KLASOR] [--duz]
  cv.py puan  gereksinimler.json [baska-ilan.json ...] [--bilgi cv-bilgilerim.json] [--cv AD] [--kaynak kaynak.txt]
  cv.py foto  cv-bilgilerim.json resim.jpg [--cv AD]
"""
import argparse
import base64
import html
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile
from datetime import date
from pathlib import Path
from xml.etree import ElementTree

SABLON_KLASORU = Path(__file__).resolve().parent.parent / "sablonlar"
SABLONLAR = ["klasik", "modern", "minimal", "yaratici", "profesyonel", "zarif"]
KISI = ["ad_soyad", "unvan", "telefon", "eposta", "konum"]
LISTELER = {
    "deneyim": ["pozisyon", "kurum", "yer", "bas", "bit", "maddeler"],
    "egitim": ["bolum", "okul", "bas", "bit", "egitim_detay"],
    "projeler": ["proje_adi", "tarih", "proje_detay", "maddeler"],
    "yetenekler": ["grup", "yetenekler"],
    "diller": ["dil", "seviye"],
    "sertifikalar": ["sertifika", "veren", "tarih"],
    "baglantilar": ["baglanti"],
    "diger": ["etiket", "deger"],
}
KLISELER = ["çalışkan", "dinamik", "takım oyuncusu", "iletişimi güçlü", "sonuç odaklı", "yeniliklere açık",
            "stres altında", "problem çözme yeteneği yüksek", "team player", "hard-working", "detail-oriented"]
# Rolü büyüten fiiller: kaynakta karşılığı yoksa uyarılır
BUYUTEN = ["yönet", "lider", "öncülük", "kurdum", "led", "managed", "directed", "headed", "founded"]
BUYUTEN_KAYNAK = ["yönet", "lider", "öncülük", "müdür", "kurdum", "kurucu", "led", "manage", "direct", "head", "found"]
INGILIZCE = {"Profesyonel Özet": "Professional Summary", "Profil": "Profile", "İş Deneyimi": "Work Experience", "Deneyim": "Experience",
             "Eğitim": "Education", "Projeler": "Projects", "Yetenekler": "Skills", "Sertifikalar": "Certifications", "Diller": "Languages",
             "Diğer": "Additional Information", "İletişim": "Contact", "Telefon": "Phone", "E-posta": "Email", "Konum": "Location"}
SINIRLAR = ["bazı", "yardım", "destek", "katıl", "katkı", "kısmen", "temel düzey", "gözlem"]


class Hata(Exception):
    pass


# ---------- Veri ----------
def oku(yol):
    try:
        return json.loads(Path(yol).read_text(encoding="utf-8-sig"))
    except FileNotFoundError:
        raise Hata(f"Dosya bulunamadı: {yol}")
    except json.JSONDecodeError as e:
        raise Hata(f"{yol} okunamadı: satır {e.lineno}, {e.msg}")


def cvleri_oku(yol):
    d = oku(yol)
    if not isinstance(d, dict) or d.get("uygulama") != "cv-uyum" or not isinstance(d.get("cvler"), list) or not d["cvler"]:
        raise Hata(f"{yol} bir CV Uyum dosyası değil (uygulama: cv-uyum ve dolu bir cvler listesi gerekir)")
    for c in d["cvler"]:
        bicim_denetle(c)
    return d


def bicim_denetle(c):
    """Yanlış yazılmış alan sessizce kaybolmasın."""
    if not isinstance(c, dict):
        raise Hata("cvler içindeki her kayıt bir nesne olmalı")
    ad = c.get("ad", "?")
    bilinen = {"temel", "ek", "ilanMetni", "durum", "durumTarih", "id", "ilan", "ad", "dil", "sablon", "egitimOnce", "foto", "kisi", "ozet", *LISTELER}
    fazla = set(c) - bilinen
    if fazla:
        raise Hata(f"{ad}: bilinmeyen alan {sorted(fazla)}")
    kisi = c.setdefault("kisi", {})
    kayitlar = [("kisi", kisi, KISI)]
    for liste, alanlar in LISTELER.items():
        if not isinstance(c.setdefault(liste, []), list):
            raise Hata(f"{ad}: {liste} bir liste olmalı")
        kayitlar += [(liste, k, alanlar) for k in c[liste]]
    for nerede, k, alanlar in kayitlar:
        if not isinstance(k, dict):
            raise Hata(f"{ad}: {nerede} içindeki kayıt nesne olmalı")
        if set(k) - set(alanlar):
            raise Hata(f"{ad}: {nerede} içinde bilinmeyen alan {sorted(set(k) - set(alanlar))}; olabilecekler: {alanlar}")
        for a in alanlar:
            if not isinstance(k.setdefault(a, ""), str):
                raise Hata(f"{ad}: {nerede}.{a} metin olmalı")
    for a in ("ozet", "foto"):
        if not isinstance(c.setdefault(a, ""), str):
            raise Hata(f"{ad}: {a} metin olmalı")
    if c.setdefault("dil", "tr") not in ("tr", "en"):
        raise Hata(f"{ad}: dil tr ya da en olmalı")
    if c.setdefault("sablon", "klasik") not in SABLONLAR:
        raise Hata(f"{ad}: şablon şunlardan biri olmalı: {', '.join(SABLONLAR)}")


def cv_sec(d, ad):
    if ad is None:
        return d["cvler"][0]
    bulunan = [c for c in d["cvler"] if c.get("ad") == ad]
    if len(bulunan) != 1:
        raise Hata(f'"{ad}" adlı {"CV yok" if not bulunan else "birden fazla CV var"}. Olanlar: {[c.get("ad") for c in d["cvler"]]}')
    return bulunan[0]


def dolu(k):
    return any(v.strip() for v in k.values())


def maddeler(s):
    return [m for m in (re.sub(r"^\s*[-•*–]\s+", "", x).strip() for x in s.split("\n")) if m]


# ---------- Tarih ----------
AYLAR = {a: n for dizi in ("oca şub mar nis may haz tem ağu eyl eki kas ara", "jan feb mar apr may jun jul aug sep oct nov dec")
         for n, a in enumerate(dizi.split(), 1)}


def ay_no(s):
    """'Mar 2021', '03/2021', '2021', 'Günümüz' → ay sayısı (yıl*12+ay); anlaşılmazsa None."""
    k = re.sub(r"[(]?\b(beklenen|tahmini|expected)\b[):]?", "", kucuk(s)).strip()
    if re.match(r"(günümüz|halen|devam|bugün|present|current|now)", k):
        return date.today().year * 12 + date.today().month
    m = re.fullmatch(r"(?:([^\W\d]+)\.?\s+|(\d{1,2})[./])?((?:19|20)\d\d)", k)
    if not m:
        return None
    ay = AYLAR.get(m[1][:3]) if m[1] else int(m[2] or 1)
    return int(m[3]) * 12 + ay if ay and 1 <= ay <= 12 else None


def deneyim_yili(c):
    """Tarihlerden toplam deneyim (yıl); üst üste binen işler bir kez sayılır. Tarih okunamazsa None."""
    aralik = []
    for k in c["deneyim"]:
        if dolu(k):
            b, s = ay_no(k["bas"]), ay_no(k["bit"])
            if b is None or s is None or s < b:
                return None
            aralik.append((b, s))
    toplam = son = 0
    for b, s in sorted(aralik):
        toplam += max(0, s - max(b, son))
        son = max(son, s)
    return toplam / 12


def tarih_denetle(c):
    uyari, bugun, onceki = [], date.today().year * 12 + date.today().month, None
    for liste in ("deneyim", "egitim"):
        onceki = None
        for k in c[liste]:
            ad = " / ".join(x for x in list(k.values())[:2] if x)
            b, s = ay_no(k["bas"]), ay_no(k["bit"])
            for a, n in (("bas", b), ("bit", s)):
                if k[a].strip() and n is None:
                    uyari.append(f'{ad}: "{k[a]}" tarihi anlaşılamadı; "Mar 2021" gibi yaz.')
            if liste == "deneyim" and dolu(k) and not (k["bas"].strip() and k["bit"].strip()):
                uyari.append(f"{ad}: başlangıç ya da bitiş tarihi eksik.")
            if b and s and s < b:
                uyari.append(f"{ad}: bitiş başlangıçtan önce.")
            if b and b > bugun:
                uyari.append(f"{ad}: başlangıç tarihi gelecekte.")
            if onceki and s and s > onceki:
                uyari.append(f"{liste}: sıra yeniden eskiye değil ({ad}).")
            onceki = s or onceki
    return uyari


# ---------- Denetim ----------
def kucuk(s):
    return re.sub(r"\s+", " ", s.replace("İ", "i").replace("I", "ı").lower())


def gecer(kelime, metin):
    """Kelime metinde kelime başından geçiyor mu? Türkçe ekler (Excel'de, stoku) eşleşir."""
    k = kucuk(kelime).strip()
    duz = lambda s: s.replace("ı", "i")  # SQL/Illustrator gibi İngilizce adlarda I/ı farkı
    return bool(k) and re.search(r"(?<!\w)" + re.escape(duz(k)) + (r"(?!\w)" if len(k) < 3 else ""), duz(kucuk(metin))) is not None


def serbest(c):
    """Kişinin anlatımı: özet ve maddeler."""
    return "\n".join([c["ozet"], *(k["maddeler"] for k in c["deneyim"]), *(k["maddeler"] + "\n" + k["proje_detay"] for k in c["projeler"])])


def tum_metin(c):
    return "\n".join([*c["kisi"].values(), c["ozet"], *(v for l in LISTELER for k in c[l] for v in k.values())])


def sayilar(s):
    """Türkçe ve İngilizce yazım aynı sayılır: 4.000 = 4,000 ve 2,5 = 2.5"""
    s = re.sub(r"(?<=\d)[.,](?=\d{3}(?!\d))", "", s)
    return {x.replace(",", ".") for x in re.findall(r"\d+(?:[.,]\d+)?", s)}


def yetenek_listesi(c):
    return [y.strip() for k in c["yetenekler"] for y in re.split(r"[,;](?![^(]*\))", k["yetenekler"]) if y.strip()]


def yalin(y):
    return re.sub(r"\s*\(.*?\)", "", y).strip()


def ayni_kayit(liste, k, asil, ceviri):
    """Uyarlanan kayıt Ana CV'deki bir kayıtla aynı mı? Çeviride adlar değişebilir; tarih, kurum ve seviye değişemez."""
    if not ceviri:
        return all(k[a].strip() == asil[a].strip() for a in SABIT[liste])
    t = lambda x: ay_no(x) or kucuk(x).strip()
    if not all(t(k[a]) == t(asil[a]) for a in ("bas", "bit", "tarih") if a in k):
        return False
    if liste == "deneyim":
        return kucuk(k["kurum"]).strip() == kucuk(asil["kurum"]).strip()
    if liste == "diller":
        duzey = lambda x: re.findall(r"[ABC][12]", x) or sorted(sayilar(x))
        return duzey(k["seviye"]) == duzey(asil["seviye"])
    return True


# İşin, okulun, belgenin kimliği ilana göre değişmez
SABIT = {"deneyim": ["pozisyon", "kurum", "yer", "bas", "bit"], "egitim": ["bolum", "okul", "bas", "bit"],
         "projeler": ["proje_adi", "tarih"], "diller": ["dil", "seviye"], "sertifikalar": ["sertifika", "veren", "tarih"]}


def denetle(c, ana, kaynak):
    hata, uyari = [], tarih_denetle(c)
    ceviri = c["dil"] != ana["dil"]
    metin = tum_metin(c)
    if not c["kisi"]["ad_soyad"].strip():
        hata.append("Ad soyad boş.")
    if not c["kisi"]["telefon"].strip() and not c["kisi"]["eposta"].strip():
        uyari.append("Telefon da e-posta da yok; işveren ulaşamaz.")
    if re.search(r"(?<!\d)[1-9]\d{10}(?!\d)", metin):
        hata.append("T.C. kimlik numarasına benzeyen 11 haneli bir sayı var; çıkar.")
    for k in ("doğum tarihi", "medeni hal", "kan grubu", "t.c. kimlik"):
        if k in kucuk(metin):
            uyari.append(f'Hassas bilgi olabilir: "{k}".')
    if "{{" in metin:
        hata.append("Metinde {{ }} yer tutucusu kalmış.")
    for k in KLISELER:
        if gecer(k, serbest(c)):
            uyari.append(f'Klişe ifade: "{k}".')

    if c is not ana:
        for liste in SABIT:
            kalan = [k for k in ana[liste] if dolu(k)]
            for k in c[liste]:
                es = next((a for a in kalan if ayni_kayit(liste, k, a, ceviri)), None)
                if es:
                    kalan.remove(es)
                elif dolu(k):
                    hata.append(f"{liste}: \"{' / '.join(k[a] for a in SABIT[liste] if k[a])}\" Ana CV'deki hiçbir kayıtla aynı değil.")
        if ceviri:
            uyari.append("Çeviri CV: unvan, bölüm, okul, proje ve belge adlarının doğru çevrildiğini Ana CV'ye bakarak kontrol et.")
        elif kucuk(c["kisi"]["unvan"]).strip() != kucuk(ana["kisi"]["unvan"]).strip():
            uyari.append(f"Unvan değişmiş: \"{ana['kisi']['unvan']}\" → \"{c['kisi']['unvan']}\". İlandan mı kopyalandı?")
        for k in c["deneyim"]:
            eski = next((a for a in ana["deneyim"] if (a["pozisyon"], a["kurum"], a["bas"]) == (k["pozisyon"], k["kurum"], k["bas"])), None)
            for s in SINIRLAR if eski and not ceviri else []:
                if s in kucuk(eski["maddeler"]) and s not in kucuk(k["maddeler"]):
                    uyari.append(f"{k['pozisyon']} / {k['kurum']}: Ana CV'deki \"{s}…\" ifadesi yok olmuş; rol büyümüş olabilir.")

        for liste, ad in (("deneyim", "kurum"), ("projeler", "proje_adi")):  # araç, kullanılmadığı işe bağlanmış mı?
            for k in c[liste] if not ceviri else []:
                eski = next((a for a in ana[liste] if (a[ad], a.get("bas")) == (k[ad], k.get("bas"))), None)
                arac = [y for y in map(yalin, yetenek_listesi(ana)) if eski and len(y) > 1 and gecer(y, "\n".join(k.values())) and not gecer(y, "\n".join(eski.values()))]
                if arac:
                    uyari.append(f"{k[ad]}: \"{', '.join(arac)}\" Ana CV'de bu işte geçmiyor; orada kullanıldığı söylenmediyse sil.")

    # Karşılaştırma tabanı: uyarlanan CV için Ana CV, Ana CV için kullanıcının ham metni
    taban, taban_adi = (tum_metin(ana), "Ana CV") if c is not ana else (kaynak, "kaynak metin")
    yil = deneyim_yili(c)
    iddia = [int(n) for n in re.findall(r"(?<!\d)(\d{1,2})\+?\s*(?:yıl|years?)", kucuk(c["ozet"]))]
    if yil is not None:
        for n in iddia:
            if n > yil + .1 and c["deneyim"]:
                uyari.append(f"Özette {n} yıl yazıyor, iş tarihleri {yil:.1f} yıl gösteriyor.")
    if taban:
        hesap = {str(n) for n in iddia if yil is not None and yil * .75 - 1 <= n <= yil + .1}  # tarihten hesaplanan ("10 yılı aşkın" gibi yuvarlanan) yıl uydurma değildir
        yeni = sayilar(serbest(c)) - sayilar(taban) - hesap
        # Uyarlanan CV, Ana CV'nin alt kümesidir: yeni sayı ya da beceri hatadır. Ham metinde yazım farkı olabilir: uyarı yeter.
        if yeni:
            (uyari if c is ana else hata).append(f"{taban_adi} içinde olmayan sayı: {', '.join(sorted(yeni))}.")
        for y in yetenek_listesi(c):
            if not gecer(yalin(y), taban):
                (uyari if c is ana or ceviri else hata).append(f'Yetenek {taban_adi} içinde bu adla geçmiyor: "{y}".')
        if any(gecer(b, serbest(c)) for b in BUYUTEN) and not any(gecer(b, taban) for b in BUYUTEN_KAYNAK):
            uyari.append(f"Yönetme/liderlik anlatan bir fiil var ama {taban_adi} içinde böyle bir şey yok; rol büyümüş olabilir.")
    if c is not ana:
        for y in yetenek_listesi(ana):
            if len(yalin(y)) > 1 and not gecer(yalin(y), serbest(ana)) and gecer(yalin(y), serbest(c)):
                uyari.append(f'"{y}" Ana CV\'de yalnızca yetenek listesinde; burada kullanılmış deneyim gibi yazılmış.')
    return hata, uyari


# ---------- Şablon ----------
BOS = "\ue000"
KORU = "\ue001"
BOLUM_VERISI = {"projeler": "proje", "yetenekler": "yetenek_grubu", "diller": "dil", "sertifikalar": "sertifika"}


def cv_verisi(c):
    al = lambda ad: [dict(k) for k in c[ad] if dolu(k)]
    v = {**c["kisi"], "ozet": c["ozet"], "foto": c["foto"], "baglanti": al("baglantilar"), "deneyim": al("deneyim"),
         "egitim": al("egitim"), "proje": al("projeler"), "yetenek_grubu": al("yetenekler"), "dil": al("diller"),
         "sertifika": al("sertifikalar"), "diger": al("diger")}
    for k in v["deneyim"] + v["egitim"]:
        k["tarih"] = " – ".join(x.strip() for x in (k["bas"], k["bit"]) if x.strip())
    for k in v["deneyim"] + v["proje"]:
        k["madde"] = [{"madde": m} for m in maddeler(k["maddeler"])]
    return v


ADRES = re.compile(r"(?:https?://)?(?:www\.)?(?:[a-z0-9-]+\.)+(?:com|org|net|io|dev|me|app|ai|co|info|tr)(?:/[^\s<>()|,;·]*)?(?<![.:])")


def bagla(ad, s):
    """Web ve e-posta adresini tıklanabilir yapar; tireden satıra bölünürse PDF'ten bozuk okunur, yalnızca / sonrasında ya da @ önünde bölünsün."""
    def a(adres, href):
        dar = ";white-space:nowrap" if max(map(len, re.split("[/@]", adres))) <= 28 else ""
        return f'<a href="{href}" style="color:inherit;text-decoration:none{dar}">{re.sub("/(?=[^/])|(?=@)", lambda m: m[0] + "<wbr>", adres)}</a>'
    if ad == "eposta":
        return a(s, "mailto:" + s) if re.fullmatch(r"[\w.+-]+@[\w.-]+", s) else s
    if ad in ("baglanti", "proje_detay", "madde", "deger"):
        return ADRES.sub(lambda m: a(m[0], m[0] if m[0].startswith("http") else "https://" + m[0]) if ad == "baglanti" or "/" in m[0] else m[0], s)
    return s


def doldur(s, v):
    bos = lambda ad: isinstance(v.get(ad), str) and not v[ad].strip()

    def bolum(m):
        d = v.get(BOLUM_VERISI.get(m[1], m[1]))
        return m[2] if (d.strip() if isinstance(d, str) else d) else ""

    def alan(m):
        d = v.get(m[1])
        return (bagla(m[1], html.escape(d.strip())) or BOS) if isinstance(d, str) else m[0]

    # "Şirket · Şehir", "Grup: liste" gibi çiftlerden biri boşsa ayırıcıyı koyma
    s = re.sub(r"\{\{(\w+)\}\}((?:<[^>]+>|\s)*)[,·:]((?:<[^>]+>|\s)*)\{\{(\w+)\}\}",
               lambda m: f"{{{{{m[1]}}}}}{m[2]}{m[3]}{{{{{m[4]}}}}}" if bos(m[1]) or bos(m[4]) else m[0], s)
    s = re.sub(r"<!-- BOLUM:(\w+) -->(.*?)<!-- /BOLUM:\1 -->", bolum, s, flags=re.S)
    s = re.sub(r"<!-- TEKRAR:(\w+) -->(.*?)<!-- /TEKRAR:\1 -->",
               lambda m: "".join(doldur(m[2], k).replace("{{", "{" + KORU + "{") for k in v.get(m[1], [])), s, flags=re.S)
    s = re.sub(r"\{\{(\w+)\}\}", alan, s)
    return s.replace("{" + KORU + "{", "{{")


def cv_html(c, sablon=None):
    s = (SABLON_KLASORU / f"{sablon or c['sablon']}.html").read_text(encoding="utf-8")
    if c.get("egitimOnce"):
        one = []
        for ad in ("egitim", "projeler"):
            m = re.search(rf"<!-- BOLUM:{ad} -->.*?<!-- /BOLUM:{ad} -->", s, re.S)
            one.append(m[0])
            s = s.replace(m[0], "")
        s = s.replace("<!-- BOLUM:deneyim -->", "\n".join(one) + "<!-- BOLUM:deneyim -->")
    if c["dil"] == "en":
        s = re.sub(r'(<h2>|<span class="etiket">)([^<]*)(</)', lambda m: m[1] + INGILIZCE[m[2].strip()] + m[3], s)
        s = s.replace('<html lang="tr">', '<html lang="en">')
        s = re.sub(r"<h1(?=[ >])", '<h1 lang="tr"', s)  # Türkçe ad büyük harfe doğru çevrilsin (Elif → ELİF)
    s = doldur(s, cv_verisi(c))
    bas, govde = s.split("<body>", 1)
    bas = re.sub(r"<title>.*?</title>", lambda _: f"<title>{html.escape(c['kisi']['ad_soyad'].strip())} - CV</title>", bas, flags=re.S)
    bas = re.sub(r"<!--.*?-->\n?", "", bas, flags=re.S)
    govde = re.sub(r"<!--.*?-->", "", govde, flags=re.S)
    govde = re.sub(r'<span class="etiket">[^<]*</span>\s*' + BOS, "", govde).replace(BOS, "").replace(" data-bos-ise-sil", "")
    while True:  # boş kalan öğeleri içten dışa sil
        yeni = re.sub(r"<(p|span|b|div|ul|li|main|aside|section)\b[^>]*>\s*</\1>", "", govde)
        yeni = re.sub(r"(<p\b[^>]*>)\s*<br>", r"\1", yeni)
        yeni = re.sub(r"<section>\s*<h2>[^<]*</h2>\s*</section>", "", yeni)
        if yeni == govde:
            return bas + "<body>" + govde
        govde = yeni


# ---------- Metin ----------
W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
YEDEK = "{http://schemas.openxmlformats.org/markup-compatibility/2006}Fallback"


def docx_metni(yol):
    """Word dosyasının üst bilgi, gövde, tablo, metin kutusu ve gizli bağlantılarını metne çevirir."""
    def topla(oge, satirlar):
        parca = []
        for c in oge:
            if c.tag == YEDEK or c.tag == W + "del":  # aynı kutunun kopyası ve silinmiş metin
                continue
            if c.tag == W + "t":
                parca.append(c.text or "")
            elif c.tag == W + "tab":
                parca.append("\t")
            elif c.tag in (W + "br", W + "cr"):
                parca.append("\n")
            elif c.tag == W + "p":
                satirlar.append(topla(c, satirlar))
            elif c.tag != W + "pPr":
                parca.append(topla(c, satirlar))
        return "".join(parca)

    try:
        with zipfile.ZipFile(yol) as z:
            adlar = z.namelist()
            if "word/document.xml" not in adlar:
                raise Hata("Bu bir Word (.docx) dosyası değil")
            if sum(x.file_size for x in z.infolist()) > 100_000_000:
                raise Hata("Word dosyası çok büyük")
            sirali = [a for a in adlar if re.fullmatch(r"word/header\d*\.xml", a)] + ["word/document.xml"] + [a for a in adlar if re.fullmatch(r"word/footer\d*\.xml", a)]
            satirlar = []
            for a in sirali:
                topla(ElementTree.fromstring(z.read(a)), satirlar)
            baglanti = []
            for a in adlar:
                if re.fullmatch(r"word/_rels/(document|header\d*|footer\d*)\.xml\.rels", a):
                    baglanti += [r.get("Target") for r in ElementTree.fromstring(z.read(a)) if r.get("TargetMode") == "External" and r.get("Type", "").endswith("/hyperlink")]
    except (zipfile.BadZipFile, ElementTree.ParseError):
        raise Hata("Word dosyası açılamadı; eski .doc ise Word'de .docx olarak kaydet")
    metin = "\n".join(x.strip() for x in satirlar if x.strip())
    ek = [b for b in dict.fromkeys(baglanti) if b and b.removeprefix("mailto:") not in metin]
    return metin + ("\n\nMetindeki bağlantılar:\n" + "\n".join(ek) if ek else "")


def komut_oku(a):
    yol = Path(a.dosya)
    if not yol.is_file():
        raise Hata(f"Dosya bulunamadı: {yol}")
    if yol.suffix.lower() != ".docx":
        raise Hata("Bu komut yalnızca .docx okur; PDF, resim ve metin dosyasını kendin oku")
    metin = docx_metni(yol)
    if not metin.strip():
        raise Hata("Dosyada metin yok; CV resim olarak eklenmiş olabilir")
    if a.cikti:
        if Path(a.cikti).exists():
            raise Hata(f"{a.cikti} zaten var; başka ad ver")
        Path(a.cikti).write_text(metin + "\n", encoding="utf-8")
    print(metin)
    return 0


def duz_metin(c):
    """Kariyer sitelerinin formlarına yapıştırmak için biçimsiz CV."""
    v, en = cv_verisi(c), c["dil"] == "en"
    bol, birles = [], lambda ayrac, *x: ayrac.join(y.strip() for y in x if y.strip())
    ekle = lambda ad, satirlar: bol.append((INGILIZCE[ad] if en else ad.replace("i", "İ")).upper() + "\n" + "\n".join(x for x in satirlar if x)) if any(satirlar) else None
    k = c["kisi"]
    bol.append("\n".join(x for x in (k["ad_soyad"].strip(), k["unvan"].strip(), birles(" | ", k["konum"], k["telefon"], k["eposta"]), *(b["baglanti"].strip() for b in v["baglanti"])) if x))
    ekle("Profesyonel Özet", [c["ozet"].strip()])
    isler = [y for x in v["deneyim"] for y in (birles(" | ", x["pozisyon"], birles(", ", x["kurum"], x["yer"]), x["tarih"]), *("- " + m["madde"] for m in x["madde"]))]
    egitim = [birles(" | ", x["bolum"], x["okul"], x["tarih"], x["egitim_detay"]) for x in v["egitim"]]
    proje = [y for x in v["proje"] for y in (birles(" | ", x["proje_adi"], x["proje_detay"], x["tarih"]), *("- " + m["madde"] for m in x["madde"]))]
    sira = [("İş Deneyimi", isler), ("Eğitim", egitim), ("Projeler", proje)]
    for ad, satirlar in sira[1:] + sira[:1] if c.get("egitimOnce") else sira:
        ekle(ad, satirlar)
    ekle("Yetenekler", [birles(": ", x["grup"], x["yetenekler"]) for x in v["yetenek_grubu"]])
    ekle("Diller", [birles(": ", x["dil"], x["seviye"]) for x in v["dil"]])
    ekle("Sertifikalar", [birles(" | ", x["sertifika"], x["veren"], x["tarih"]) for x in v["sertifika"]])
    ekle("Diğer", [birles(": ", x["etiket"], x["deger"]) for x in v["diger"]])
    return "\n\n".join(bol) + "\n"


# ---------- PDF ----------
def tarayici():
    for ad in ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "microsoft-edge", "chrome", "msedge", "brave-browser"):
        if shutil.which(ad):
            return shutil.which(ad)
    kokler = [os.environ.get(x, "") for x in ("ProgramFiles", "ProgramFiles(x86)", "LOCALAPPDATA")]
    adaylar = [Path(k) / y for k in kokler if k for y in ("Google/Chrome/Application/chrome.exe", "Microsoft/Edge/Application/msedge.exe", "BraveSoftware/Brave-Browser/Application/brave.exe")]
    adaylar += [Path(f"/Applications/{a}.app/Contents/MacOS/{a}") for a in ("Google Chrome", "Microsoft Edge", "Chromium", "Brave Browser")]
    for a in adaylar:
        if a.is_file():
            return str(a)
    try:  # bazı ortamlarda tarayıcı yalnızca Playwright ile gelir
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p:
            return p.chromium.executable_path if Path(p.chromium.executable_path).is_file() else None
    except Exception:
        return None


def pdf_yap(html_yolu, pdf_yolu):
    exe = tarayici()
    if not exe:
        return None, "bu ortamda Chrome, Edge ya da Chromium yok"
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profil:
        gecici = Path(profil) / "cv.pdf"
        komut = [exe, "--headless=new", "--disable-gpu", "--no-first-run", "--no-pdf-header-footer", f"--user-data-dir={profil}", f"--print-to-pdf={gecici}"]
        if hasattr(os, "geteuid") and os.geteuid() == 0:
            komut.append("--no-sandbox")  # kapsayıcıda root iken Chrome başka türlü açılmaz; sayfa bize ait ve betiksiz
        try:
            r = subprocess.run([*komut, html_yolu.resolve().as_uri()], capture_output=True, timeout=90)
        except (OSError, subprocess.TimeoutExpired) as e:
            return None, f"tarayıcı çalışmadı ({type(e).__name__})"
        if not gecici.is_file() or not gecici.stat().st_size:
            return None, f"tarayıcı PDF vermedi (kod {r.returncode})"
        veri = gecici.read_bytes()
    try:
        pdf_yolu.write_bytes(veri)
    except PermissionError:
        raise Hata(f"{pdf_yolu.name} başka bir programda açık; kapatıp yeniden dene")
    return len(re.findall(rb"/Type\s*/Page(?!s)\b", veri)), None


def dosya_adi(s):
    return re.sub(r'[\\/:*?"<>|\s–—-]+', "-", s.strip()).strip("-.")[:80]


def kaynak_oku(yol):
    if not yol:
        return ""
    try:
        return Path(yol).read_text(encoding="utf-8-sig")
    except FileNotFoundError:
        raise Hata(f"Dosya bulunamadı: {yol}")


def komut_uret(a):
    d = cvleri_oku(a.dosya)
    c, ana = cv_sec(d, a.cv), d["cvler"][0]
    kaynak = kaynak_oku(a.kaynak)
    hata, uyari = denetle(c, ana, kaynak)
    if c is not ana:  # Ana CV kaynağa aykırıysa uyarlanan CV de aykırıdır
        h2, u2 = denetle(ana, ana, kaynak)
        hata += [f"Ana CV: {x}" for x in h2]
        uyari += [f"Ana CV: {x}" for x in u2]
    for x in uyari:
        print("UYARI:", x)
    for x in hata:
        print("HATA:", x)
    if hata:
        print("Dosya üretilmedi. Hataları düzelt.")
        return 1
    klasor = Path(a.cikti)
    klasor.mkdir(parents=True, exist_ok=True)
    ad = "-".join(x for x in (dosya_adi(c["kisi"]["ad_soyad"]), "CV", "" if c is ana else dosya_adi(c.get("ad", ""))) if x)
    html_yolu = klasor / f"{ad}.html"
    html_yolu.write_text(cv_html(c, a.sablon), encoding="utf-8")
    sayfa, neden = pdf_yap(html_yolu, klasor / f"{ad}.pdf")
    if neden:
        print(f"PDF yapılamadı: {neden}.\nHTML: {html_yolu}")
    else:
        print(f"PDF: {klasor / (ad + '.pdf')} ({sayfa} sayfa)")
        yil = deneyim_yili(c)
        if sayfa > 2 or sayfa == 2 and yil is not None and yil < 5:
            print(f"UYARI: {sayfa} sayfa; {'en çok 2' if sayfa > 2 else '5 yıldan az deneyimde 1'} sayfa olmalı, ilgisizleri kısalt.")
    if a.duz:
        (klasor / f"{ad}.txt").write_text(duz_metin(c), encoding="utf-8")
        print(f"DÜZ METİN: {klasor / (ad + '.txt')}")
    print(f"Denetim: {len(uyari)} uyarı." + ("" if kaynak else " Kaynak metin verilmedi; Ana CV karşılaştırılmadı."))
    return 0


# ---------- Puan ----------
AGIRLIK = {("Z", False): 3, ("Z", True): 4, ("T", False): 1, ("T", True): 1.5, ("Y", False): .5, ("Y", True): .5}


def puanla(g):
    gerek, kosul = g.get("gereksinimler"), g.get("kosullar", [])
    if not isinstance(gerek, list) or not gerek:
        raise Hata("gereksinimler listesi boş")
    satir = []
    for x in gerek:
        ad, guc, tur = x.get("ad", "?"), x.get("guc"), x.get("tur")
        if tur not in ("Z", "T", "Y"):
            raise Hata(f"{ad}: tur Z, T ya da Y olmalı")
        if isinstance(guc, bool) or not isinstance(guc, (int, float)) or not 0 <= guc <= 1:
            raise Hata(f"{ad}: guc 0 ile 1 arasında olmalı")
        if x.get("cins") not in (None, "", "dil", "sure"):
            raise Hata(f"{ad}: cins yalnızca dil ya da sure olabilir")
        if guc > 0 and not str(x.get("kanit", "")).strip():
            raise Hata(f"{ad}: guc {guc} verilmiş ama kanit yok")
        satir.append({**x, "ad": ad, "agirlik": AGIRLIK[tur, bool(x.get("oncelikli"))], "net": x.get("net", guc not in (.2, .4))})
    for k in kosul:
        if k.get("durum") not in ("evet", "bilinmiyor", "hayir"):
            raise Hata(f"{k.get('ad')}: durum evet, bilinmiyor ya da hayir olmalı")
    toplam = sum(x["agirlik"] for x in satir)
    alinan = sum(x["agirlik"] * x["guc"] for x in satir)
    uyum = int(alinan / toplam * 100 + .5 + 1e-9)

    eleme = [f"Koşul karşılanmıyor: {k['ad']}" for k in kosul if k["durum"] == "hayir"]
    for x in satir:
        if x["tur"] == "Z" and x.get("cins") == "dil" and x["guc"] <= .2:
            eleme.append(f"Zorunlu dil seviyesi çok düşük: {x['ad']}")
        if x["tur"] == "Z" and x.get("cins") == "sure" and x["guc"] < .5 and g.get("kidemli"):
            eleme.append(f"Zorunlu deneyim süresinin yarısından azı var: {x['ad']}")
    yildiz = [x for x in satir if x["tur"] == "Z" and x.get("oncelikli")]
    if sum(x["guc"] == 0 for x in yildiz) * 2 > len(yildiz):
        eleme.append("Öncelikli zorunluların yarısından fazlası yok")

    teknik = [x for x in satir if x["tur"] != "Y"]
    net = sum(bool(x["net"]) for x in teknik) / len(teknik) if teknik else 0
    belirsiz = [k["ad"] for k in kosul if k["durum"] == "bilinmiyor"]
    guven = "Düşük" if net < .5 or len(belirsiz) > 1 else "Orta" if net <= .8 or belirsiz else "Yüksek"
    karar = ("🔴 Önerilmez" if eleme or uyum < 35 else "🟠 Uzak ihtimal; önce eksik kapat" if uyum < 55
             else "🟡 Başvur; ön yazıda eksikleri dengele" if uyum < 75 else "🟢 Güçlü aday, başvur")
    adim = sorted(((x["agirlik"] * (.6 - x["guc"]) / toplam * 100, x["agirlik"], x["ad"]) for x in teknik if x["guc"] < .6 and not x.get("cins")), reverse=True)[:3]
    return dict(satir=satir, alinan=alinan, toplam=toplam, uyum=uyum, eleme=eleme, guven=guven, net=net, belirsiz=belirsiz, karar=karar, adim=adim)


def karsilastir(dosyalar):
    sira = []
    for y in dosyalar:
        g = oku(y)
        p = puanla(g)
        eksik = max((x for x in p["satir"] if x["tur"] != "Y"), key=lambda x: x["agirlik"] * (1 - x["guc"]), default=None)
        sira.append((bool(p["eleme"]), -p["uyum"], g.get("ilan") or Path(y).stem, p, eksik))
    print("İlan | uyum | karar | güven | en büyük eksik")
    for _, _, ad, p, eksik in sorted(sira, key=lambda x: x[:3]):
        print(f"- {ad} | %{p['uyum']} | {p['karar']} | {p['guven']} | {eksik['ad'] if eksik and eksik['guc'] < 1 else 'yok'}" + (f" | ELEME: {'; '.join(p['eleme'])}" if p["eleme"] else ""))
    return 0


def komut_puan(a):
    if len(a.dosya) > 1:
        return karsilastir(a.dosya)
    g = oku(a.dosya[0])
    p = puanla(g)
    yaz = lambda n: f"{n:.2f}".rstrip("0").rstrip(".").replace(".", ",")
    print(f"UYUM: %{p['uyum']} ({yaz(p['alinan'])} / {yaz(p['toplam'])})\nKARAR: {p['karar']}\nGÜVEN: {p['guven']} (kanıtların %{p['net'] * 100:.0f}'i net)")
    for x in p["eleme"]:
        print("ELEME:", x)
    if p["belirsiz"]:
        print("SORULACAK KOŞUL:", "; ".join(p["belirsiz"]))
    print("\nGereksinim | tür | ağırlık | güç | kanıt")
    for x in p["satir"]:
        print(f"- {x['ad']} | {x['tur']}{'*' if x.get('oncelikli') else ''} | {yaz(x['agirlik'])} | {yaz(x['guc'])} | {x.get('kanit') or 'yok'}")
    if p["adim"]:
        print("\nPuanı en çok artıracak eksikler (iş, proje ya da kursla kapanırsa):")
        for puan, _, ad in p["adim"]:
            print(f"- {ad}: yaklaşık +{puan:.0f} puan")
    if a.bilgi:
        d = cvleri_oku(a.bilgi)
        metin = tum_metin(cv_sec(d, a.cv))
        alinti = metin + "\n" + kaynak_oku(a.kaynak)
        for x in p["satir"]:  # alıntı gerçekten kişinin bilgisinde var mı?
            kel = re.findall(r"\w{4,}", x.get("kanit") or "") or [x.get("kanit") or ""]
            if x["guc"] > 0 and x.get("cins") != "sure" and sum(gecer(k, alinti) for k in kel) < .6 * len(kel):
                print(f"UYARI: \"{x['ad']}\" için yazılan kanıt CV'de bulunamadı, aynen alıntıla: {x['kanit']}")
        anahtar = [k for k in g.get("anahtar", []) if isinstance(k, str)]
        if anahtar:
            var = [k for k in anahtar if gecer(re.sub(r"(?<=[^\W\d]{3})\d+$", "", k), metin)]  # HTML5 = HTML
            print(f"\nKELİME: ilanın {len(anahtar)} önemli kelimesinden {len(var)} tanesi CV'de geçiyor.")
            print("CV'de olmayan:", ", ".join(k for k in anahtar if k not in var) or "yok", "(yalnızca kişide gerçekten varsa eklenir)")
    return 0


def komut_foto(a):
    d = cvleri_oku(a.dosya)
    try:
        veri = Path(a.resim).read_bytes()
    except FileNotFoundError:
        raise Hata(f"Dosya bulunamadı: {a.resim}")
    tur = "jpeg" if veri[:3] == b"\xff\xd8\xff" else "png" if veri[:8] == b"\x89PNG\r\n\x1a\n" else "webp" if veri[8:12] == b"WEBP" else None
    if not tur:
        raise Hata("Fotoğraf JPG, PNG ya da WEBP olmalı")
    if len(veri) > 3_000_000:
        raise Hata("Fotoğraf 3 MB'tan büyük; küçült")
    foto = f"data:image/{tur};base64,{base64.b64encode(veri).decode()}"
    for c in [cv_sec(d, a.cv)] if a.cv else d["cvler"]:
        c["foto"] = foto
    Path(a.dosya).write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding="utf-8")
    print("Fotoğraf eklendi. Yalnızca profesyonel ve zarif şablonlarında görünür.")
    return 0


def main():
    for akis in (sys.stdout, sys.stderr):
        akis.reconfigure(encoding="utf-8")
    p = argparse.ArgumentParser(description="CV Uyum aracı")
    alt = p.add_subparsers(dest="komut", required=True)
    u = alt.add_parser("uret"); u.add_argument("dosya"); u.add_argument("--cv"); u.add_argument("--kaynak")
    u.add_argument("--sablon", choices=SABLONLAR); u.add_argument("--cikti", default="."); u.add_argument("--duz", action="store_true"); u.set_defaults(is_=komut_uret)
    q = alt.add_parser("puan"); q.add_argument("dosya", nargs="+"); q.add_argument("--bilgi"); q.add_argument("--kaynak"); q.add_argument("--cv"); q.set_defaults(is_=komut_puan)
    o = alt.add_parser("oku"); o.add_argument("dosya"); o.add_argument("--cikti"); o.set_defaults(is_=komut_oku)
    f = alt.add_parser("foto"); f.add_argument("dosya"); f.add_argument("resim"); f.add_argument("--cv"); f.set_defaults(is_=komut_foto)
    a = p.parse_args()
    try:
        return a.is_(a)
    except Hata as e:
        print("HATA:", e)
        return 1


if __name__ == "__main__":
    sys.exit(main())
