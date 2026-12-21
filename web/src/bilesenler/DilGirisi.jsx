// Dil girişi: hazır dillerden seç ya da kendin yaz; seviyeyi günlük dille açıklanan düğmelerden seç
import { useState } from "react";
import { kucuk } from "../puan.js";
import { DILLER, SEVIYELER } from "../beceri.js";
import { Dugme, Ikon } from "./Ortak.jsx";
import { YazEkle } from "./BeceriGirisi.jsx";

function DilKarti({ d, yaz, sil, yukari }) {
  const hazir = SEVIYELER.some(s => s[0] === d.seviye), [acik, setAcik] = useState(!d.seviye), [elle, setElle] = useState(false);
  return <li className="dil-kart" data-dil={d.dil}>
    <div className="dil-ust"><b>{d.dil || "Dil"}</b>{!acik && <span className="etiket iyi">{d.seviye || "Seviye yok"}</span>}<span className="dil-islem">
      {!acik && <Dugme onClick={() => { setAcik(true); setElle(Boolean(d.seviye) && !hazir); }} aria-label={`${d.dil}: seviyeyi değiştir`}>Değiştir</Dugme>}
      {yukari && <Dugme onClick={yukari} aria-label={`${d.dil}: yukarı taşı`}>Yukarı</Dugme>}<Dugme onClick={sil} aria-label={`${d.dil}: kaldır`}>Kaldır</Dugme></span></div>
    {acik && <div className="seviyeler" role="group" aria-label={`${d.dil} seviyesi`}>
      {SEVIYELER.map(([ad, alt]) => <Dugme key={ad} aria-pressed={d.seviye === ad} onClick={() => { yaz({ ...d, seviye: ad }); setAcik(false); setElle(false); }}><b>{ad}</b><small>{alt}</small></Dugme>)}
      {!elle && <Dugme className="duz" onClick={() => setElle(true)}>Seviyeyi kendim yazayım</Dugme>}
    </div>}
    {acik && elle && <div className="giris-satir"><input autoFocus aria-label={`${d.dil}: kendi seviye yazın`} placeholder="Ör. Konuşma iyi, yazma orta" value={d.seviye} onChange={e => yaz({ ...d, seviye: e.target.value })} onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); setAcik(false); } }} /><Dugme className="yapistir" onClick={() => setAcik(false)}>Tamam</Dugme></div>}
    {!acik && d.seviye && d.seviye !== "Ana dil" && <label className="dil-belge"><span>Belge ya da puan <small>varsa</small></span><input value={d.belge} placeholder="Ör. YDS 75" autoComplete="off" onChange={e => yaz({ ...d, belge: e.target.value })} /></label>}
  </li>;
}

// deger: [{ dil, seviye, belge }]
export function DilGirisi({ deger, yaz, id }) {
  const var_ = b => deger.some(x => kucuk(x.dil) === kucuk(b));
  const ekle = adlar => yaz([...deger, ...adlar.filter((a, i) => !var_(a) && adlar.indexOf(a) === i).map(dil => ({ dil: DILLER.find(x => kucuk(x) === kucuk(dil)) || dil[0].toLocaleUpperCase("tr") + dil.slice(1), seviye: "", belge: "" }))]);
  return <div className="dil-giris">
    {deger.length > 0 && <ul className="dil-liste">{deger.map((d, i) => <DilKarti key={d.dil + i} d={d} yaz={y => yaz(deger.map((x, j) => j === i ? y : x))} sil={() => yaz(deger.filter((_, j) => j !== i))}
      yukari={i > 0 && (() => { const y = [...deger]; [y[i - 1], y[i]] = [y[i], y[i - 1]]; yaz(y); })} />)}</ul>}
    <div className="cipler">{DILLER.filter(x => !var_(x)).slice(0, 7).map(x => <Dugme key={x} className="oneri" onClick={() => ekle([x])} aria-label={`${x}: ekle`}><Ikon ad="arti" />{x}</Dugme>)}</div>
    <YazEkle id={id} ekle={ekle} ara={y => DILLER.filter(x => !var_(x) && kucuk(x).startsWith(kucuk(y).trim()))} etiket="Dil yaz" ornek="Başka bir dil yaz" />
  </div>;
}
