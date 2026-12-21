"""Şablonları web/kaynak.html içine gömüp tek dosyalık cv-uyum.html üretir.

Kullanım:  python web/derle.py
cv-uyum.html elle düzenlenmez; değişiklik web/kaynak.html ya da sablonlar/ içinde yapılır.
"""
import json
from pathlib import Path

KOK = Path(__file__).resolve().parent.parent
ADLAR = ["klasik", "modern", "minimal", "yaratici", "profesyonel", "zarif"]
ISARET = "/*__SABLONLAR__*/{}"

kaynak = (KOK / "web" / "kaynak.html").read_text(encoding="utf-8")
assert kaynak.count(ISARET) == 1, "kaynak.html içinde şablon işareti bulunamadı"
sablonlar = {a: (KOK / "sablonlar" / f"{a}.html").read_text(encoding="utf-8") for a in ADLAR}
veri = json.dumps(sablonlar, ensure_ascii=False).replace("<", "\\u003c")
cikti = KOK / "cv-uyum.html"
cikti.write_text(kaynak.replace(ISARET, veri), encoding="utf-8", newline="\n")
print(f"{cikti.name}: {cikti.stat().st_size // 1024} KB, {len(sablonlar)} sablon")
