// Tarih seçimi ve "neler yaptın" için hazır cümleler
import { useEffect, useRef, useState } from "react";
import { AY } from "../veri.js";
import { ALANLAR, alanBul } from "../beceri.js";
import { CUMLELER, cumleKur, eklenmis, maddeEkle, sayiIster, surer, tarihOku, tarihYaz } from "../yazi.js";
import { Alan, Dugme, Ikon } from "./Ortak.jsx";

const AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

// Değer yazı olarak durur ("Mar 2021"); okunamayan eski bir yazı varsa olduğu gibi düzenlenir
// devam: "Devam ediyor" düğmesi; yalnizYil: ay sorulmaz; ileri: kaç yıl sonrası seçilebilsin
export function TarihSec({ etiket, deger = "", yaz, dil = "tr", devam, yalnizYil, ileri = 0, ...p }) {
  const suruyor = surer(deger), t = suruyor ? { ay: -1, yil: 0 } : tarihOku(deger), [ay, setAy] = useState(-1), buYil = new Date().getFullYear(); // ay: yıl seçilene kadar bekleyen ay
  useEffect(() => { if (t?.yil || suruyor) setAy(-1); }, [deger]);
  if (!t) return <Alan etiket={etiket} deger={deger} yaz={yaz} {...p} />;
  const seciliAy = t.yil ? t.ay : ay, yillar = Array.from({ length: buYil + ileri - 1959 }, (_, i) => buYil + ileri - i);
  if (t.yil && !yillar.includes(t.yil)) yillar.push(t.yil);
  return <div className="alan tarih" role="group" aria-label={etiket}><span>{etiket}</span>
    <div className="tarih-ic">
      {!yalnizYil && <select aria-label={`${etiket}: ay`} disabled={suruyor} value={seciliAy} onChange={e => { const a = Number(e.target.value); if (t.yil) yaz(tarihYaz(a, t.yil, dil)); else setAy(a); }}><option value={-1}>Ay</option>{AYLAR.map((a, i) => <option key={a} value={i}>{a}</option>)}</select>}
      <select {...p} aria-label={`${etiket}: yıl`} disabled={suruyor} value={t.yil || ""} onChange={e => { const y = Number(e.target.value); if (!y) setAy(seciliAy); yaz(tarihYaz(yalnizYil ? -1 : seciliAy, y, dil)); }}><option value="">Yıl</option>{yillar.map(y => <option key={y} value={y}>{y}</option>)}</select>
    </div>
    {devam && <div className="cipler"><Dugme aria-pressed={suruyor} onClick={() => yaz(suruyor ? "" : dil === "en" ? "Present" : "Günümüz")}>{suruyor && <Ikon ad="tik" />}Devam ediyor</Dugme></div>}
  </div>;
}

// Mesleğe göre cümle seçilir, sayı istenirse yazılır, maddelere eklenir
export function MaddeOnerisi({ pozisyon, suren, deger = "", yaz }) {
  const bulunan = alanBul(pozisyon), [secilen, setSecilen] = useState(""), [acik, setAcik] = useState(null), [sayi, setSayi] = useState(""), kutu = useRef(null), alan = secilen || bulunan;
  useEffect(() => { setAcik(null); setSayi(""); }, [alan]);
  useEffect(() => { if (acik) kutu.current?.focus(); }, [acik]);
  if (!pozisyon?.trim()) return null;
  const liste = (CUMLELER[alan] || []).filter(x => !eklenmis(deger, x.kalip)), ekle = () => { yaz(maddeEkle(deger, cumleKur(acik.kalip, sayi, suren))); setAcik(null); setSayi(""); };
  const sec = x => { if (acik === x) return setAcik(null); setSayi(""); if (sayiIster(x.kalip)) setAcik(x); else { setAcik(null); yaz(maddeEkle(deger, cumleKur(x.kalip, "", suren))); } };
  return <div className="madde-oneri">
    <div className="oneri-ust"><span>Bunları yaptıysan dokun</span><select aria-label="Cümlelerin alanı" value={alan} onChange={e => setSecilen(e.target.value)}>{!alan && <option value="">Meslek alanı seç</option>}{ALANLAR.map(a => <option key={a.ad}>{a.ad}</option>)}</select></div>
    {liste.length > 0 && <div className="cipler">{liste.map(x => <Dugme key={x.ad} className="oneri" aria-expanded={sayiIster(x.kalip) ? acik === x : undefined} onClick={() => sec(x)}><Ikon ad="arti" />{x.ad}</Dugme>)}</div>}
    {acik && <div className="yer-sor cumle-kur" role="group" aria-label={acik.ad}>
      <p>{cumleKur(acik.kalip, sayi || "…", suren)}</p>
      <div className="giris-satir"><input ref={kutu} inputMode="numeric" maxLength={7} aria-label="Sayı (biliyorsan)" placeholder="Sayı, biliyorsan" value={sayi} onChange={e => setSayi(e.target.value.replace(/[^\d.]/g, ""))} onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); ekle(); } }} /><Dugme className="yapistir" onClick={ekle}>{sayi ? "Ekle" : "Sayısız ekle"}</Dugme></div>
    </div>}
  </div>;
}
