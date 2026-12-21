"""Şablonları ve CHATGPT-GEMINI.md talimatını web/kaynak.html içine gömüp tek dosyalık cv-uyum.html üretir.

Kullanım:  python web/derle.py
cv-uyum.html elle düzenlenmez; değişiklik web/kaynak.html, CHATGPT-GEMINI.md ya da sablonlar/ içinde yapılır.
"""
import json
from pathlib import Path

KOK = Path(__file__).resolve().parent.parent
ADLAR = ["klasik", "modern", "minimal", "yaratici", "profesyonel", "zarif"]
ISARET = "/*__SABLONLAR__*/{}"
TALIMAT = '/*__TALIMAT__*/""'

kaynak = (KOK / "web" / "kaynak.html").read_text(encoding="utf-8")
assert kaynak.count(ISARET) == kaynak.count(TALIMAT) == 1, "kaynak.html içinde şablon işareti bulunamadı"
sablonlar = {a: (KOK / "sablonlar" / f"{a}.html").read_text(encoding="utf-8") for a in ADLAR}
veri = json.dumps(sablonlar, ensure_ascii=False).replace("<", "\\u003c")
talimat = json.dumps((KOK / "CHATGPT-GEMINI.md").read_text(encoding="utf-8"), ensure_ascii=False).replace("<", "\\u003c")
cikti = KOK / "cv-uyum.html"
cikti.write_text(kaynak.replace(ISARET, veri).replace(TALIMAT, talimat), encoding="utf-8", newline="\n")
print(f"{cikti.name}: {cikti.stat().st_size // 1024} KB, {len(sablonlar)} sablon")
