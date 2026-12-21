"""Skill'in kural ve şablon dosyalarını ana kaynaklardan üretir, yüklenecek zip'i hazırlar.

Kullanım:  python skill/derle.py
Elle düzenlenenler: skill/cv-uyum/SKILL.md ve skill/cv-uyum/araclar/cv.py
Üretilenler (elle düzenleme): kurallar/*.md (TALIMAT.md, ILANA-GORE-DUZENLE.md) ve sablonlar/*.html
"""
import re
import zipfile
from pathlib import Path

KOK = Path(__file__).resolve().parent.parent
SKILL = KOK / "skill" / "cv-uyum"
NOT = "<!-- Bu dosya skill/derle.py ile üretilir; elle düzenleme. -->\n\n"


def kes(metin, bas, son):
    """bas başlığından son başlığına kadar olan parça; başlık değişirse sessizce eksik üretme."""
    for b in (bas, son):
        assert len(re.findall(rf"^{re.escape(b)}", metin, re.M)) == 1, f"başlık bulunamadı: {b}"
    i = re.search(rf"^{re.escape(bas)}", metin, re.M).start()
    j = re.search(rf"^{re.escape(son)}", metin, re.M).start()
    return metin[i:j].rstrip().removesuffix("---").rstrip() + "\n\n"


t = (KOK / "TALIMAT.md").read_text(encoding="utf-8")
i = (KOK / "ILANA-GORE-DUZENLE.md").read_text(encoding="utf-8")

yazim = ("# Yazım kuralları\n\n" + NOT
         + "Çıktı biçimi SKILL.md'deki gibidir; CV'yi HTML olarak yazma, bilgi dosyasına yaz.\n\n"
         + kes(t, "### 2.1 ", "### 2.2 ") + kes(t, "## 4. Yazım", "## 5. ATS") + kes(t, "## 5. ATS", "## 6. İlana"))
ilan = ("# İlana uydurma kuralları\n\n" + NOT
        + "Puanı `araclar/cv.py puan` hesaplar. Buradaki formül, hesabın neye baktığını anlaman içindir.\n"
        + "Tabloları kullanıcıya gösterme, isterse göster. Strateji için onay bekleme; kararı etkileyen bir belirsizlik varsa sor.\n\n"
        + kes(i, "### Aşama 1 ", "#### b) ATS") + kes(i, "#### Karar", "### Aşama 4 ")
        + kes(i, "### Aşama 5 ", "### Aşama 7 "))
for eski, yeni in ((" ve kullanıcıya **kısa bir tablo** olarak göster:", ":"),
                   ("Değişiklik **diff** olarak da gösterilsin: en kritik 5 madde için", "Teslim mesajındaki eski → yeni örnekleri şu mantıkla seç:"),
                   ("Raporda tek satırla bildir: `Dürüstlük denetimi: X cümle kontrol edildi, Y düzeltme yapıldı.`", ""),
                   ("### Aşama 1 — ", "## "), ("### Aşama 2 — ", "## "), ("### Aşama 3 — ", "## "), ("### Aşama 5 — ", "## "), ("### Aşama 6 — ", "## ")):
    assert ilan.count(eski) == 1, eski  # SKILL.md'deki teslim biçimiyle çelişmesin
    ilan = ilan.replace(eski, yeni)
ek = ("# Ek çıktılar\n\n" + NOT + "Yalnızca kullanıcının istediğini hazırla. CV'deki bilgilerin dışına çıkma.\n\n"
      + kes(i, "3. **Ön yazı**", "### Aşama 8 "))

(SKILL / "kurallar").mkdir(parents=True, exist_ok=True)
(SKILL / "sablonlar").mkdir(exist_ok=True)
for ad, icerik in {"yazim": yazim, "ilan": ilan, "ek-ciktilar": ek}.items():
    (SKILL / "kurallar" / f"{ad}.md").write_text(icerik.rstrip() + "\n", encoding="utf-8", newline="\n")
for s in ("klasik", "modern", "minimal", "yaratici", "profesyonel", "zarif"):
    (SKILL / "sablonlar" / f"{s}.html").write_text((KOK / "sablonlar" / f"{s}.html").read_text(encoding="utf-8"), encoding="utf-8", newline="\n")

metin = (SKILL / "SKILL.md").read_text(encoding="utf-8")
aciklama = re.search(r"^description: (.+)$", metin, re.M)[1]
assert len(aciklama) <= 1024, f"description çok uzun: {len(aciklama)}"
for yol in re.findall(r"\]\((kurallar/[\w-]+\.md)\)", metin):
    assert (SKILL / yol).is_file(), yol

zip_yolu = KOK / "cv-uyum-skill.zip"
with zipfile.ZipFile(zip_yolu, "w", zipfile.ZIP_DEFLATED) as z:
    for f in sorted(SKILL.rglob("*")):
        if f.is_file() and "__pycache__" not in f.parts:
            z.write(f, f"cv-uyum/{f.relative_to(SKILL).as_posix()}")
print(f"{zip_yolu.name}: {zip_yolu.stat().st_size // 1024} KB, {len(zipfile.ZipFile(zip_yolu).namelist())} dosya")
