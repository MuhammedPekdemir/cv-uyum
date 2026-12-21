// Beceri girişi: kendin yaz (Enter, virgül ya da Ekle), yazarken öneri al ya da hazır önerilere dokun
import { useEffect, useId, useRef, useState } from "react";
import { kucuk } from "../puan.js";
import { ALANLAR, YERLER, beceriAra, beceriAyir, beceriEkle, yazidaGecen } from "../beceri.js";
import { Dugme, Ikon } from "./Ortak.jsx";

// Yazı kutusu ve açılan öneri listesi. ekle(["Excel", "Word"]) çağrılır
export function YazEkle({ ekle, ara, ornek, etiket, id }) {
  const [yazi, setYazi] = useState(""), [no, setNo] = useState(-1), [acik, setAcik] = useState(false), kutu = useRef(null), liste = useId();
  const bulunan = acik && yazi.trim() ? ara(yazi) : [], tam = bulunan.some(b => kucuk(b) === kucuk(yazi.trim())), oneriler = bulunan.length && !tam ? [...bulunan, null] : bulunan; // null: yazdığını olduğu gibi ekle
  const bitir = (ham, odak = true) => { const y = beceriAyir(ham); if (y.length) ekle(y); setYazi(""); setNo(-1); setAcik(false); if (odak) kutu.current.focus(); };
  const tus = e => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { if (!oneriler.length) return; e.preventDefault(); const n = oneriler.length + 1; setNo((no + 1 + (e.key === "ArrowDown" ? 1 : n - 1)) % n - 1); }
    else if (e.key === "Enter") { e.preventDefault(); bitir(no >= 0 && oneriler[no] ? oneriler[no] : yazi); }
    else if (e.key === "Escape" && acik) { e.stopPropagation(); setAcik(false); setNo(-1); }
  };
  return <div className="yaz-ekle">
    <div className="giris-satir">
      <input ref={kutu} id={id} value={yazi} placeholder={ornek} aria-label={etiket} autoComplete="off" autoCapitalize="sentences" enterKeyHint="done"
        role="combobox" aria-expanded={oneriler.length > 0} aria-controls={liste} aria-autocomplete="list" aria-activedescendant={no >= 0 ? `${liste}-${no}` : undefined}
        onChange={e => { const y = e.target.value; if (/[,;\n]\s*$/.test(y) && !/\([^)]*$/.test(y)) bitir(y); else { setYazi(y); setNo(-1); setAcik(true); } }} onKeyDown={tus} onBlur={() => bitir(yazi, false)} />
      <Dugme className="yapistir" disabled={!yazi.trim()} onMouseDown={e => e.preventDefault()} onClick={() => bitir(yazi)}><Ikon ad="arti" />Ekle</Dugme>
    </div>
    <ul className="oneri-liste" id={liste} role="listbox" hidden={!oneriler.length}>
      {oneriler.map((b, i) => <li key={b ?? "\0"} id={`${liste}-${i}`} role="option" aria-selected={i === no} onMouseDown={e => e.preventDefault()} onClick={() => bitir(b ?? yazi)}>{b ?? <>“{yazi.trim()}” olarak ekle</>}</li>)}
    </ul>
  </div>;
}

export function YerSor({ beceri, yaz, kapat }) {
  return <div className="yer-sor" role="group" aria-label={`${beceri.ad}: nerede edindin?`}>
    <p><b>{beceri.ad}:</b> nerede kullandın ya da öğrendin?</p>
    <div className="cipler">{Object.entries(YERLER).map(([k, [ad]]) => <Dugme key={k} aria-pressed={beceri.yer === k} onClick={() => yaz(beceri.yer === k ? "" : k)}>{ad}</Dugme>)}<Dugme className="duz" onClick={kapat}>Geç</Dugme></div>
  </div>;
}

// deger: [{ ad, yer }]; yerSor: her beceri için nerede edinildiği sorulsun; alan: önerilecek meslek alanı; ilan: ilandaki beceriler öne gelsin; haric: önerilmeyecekler
export function BeceriGirisi({ deger, yaz, yerSor, alan = "", ilan = "", haric = [], id }) {
  const [sorulan, setSorulan] = useState(null), [secilen, setSecilen] = useState(""), [hepsi, setHepsi] = useState(false);
  const alanAdi = secilen || alan || ALANLAR[0].ad, secili = b => deger.some(x => kucuk(x.ad) === kucuk(b));
  const ekle = adlar => { const yeni = adlar.filter(a => !secili(a)); yaz(beceriEkle(deger, yeni.map(ad => ({ ad, yer: "" })))); if (yerSor && yeni.length) setSorulan(yeni.at(-1)); };
  const sil = b => { yaz(deger.filter(x => x !== b)); if (sorulan === b.ad) setSorulan(null); };
  const soru = yerSor && deger.find(x => x.ad === sorulan);
  useEffect(() => { setHepsi(false); }, [alanAdi]);
  const ilandan = ilan ? yazidaGecen(ilan).filter(b => !secili(b)).slice(0, 10) : [], uygun = ALANLAR.find(a => a.ad === alanAdi).liste.filter(b => !secili(b) && !ilandan.includes(b) && !haric.includes(b));
  const oneri = b => <Dugme key={b} className="oneri" onClick={() => ekle([b])} aria-label={`${b}: ekle`}><Ikon ad="arti" />{b}</Dugme>;
  return <div className="beceri-giris">
    <YazEkle id={id} ekle={ekle} ara={y => beceriAra(y, deger)} etiket="Beceri yaz" ornek="Beceri yaz, Enter'a bas" />
    {deger.length > 0 && <ul className="secili-cipler" aria-label="Eklenen beceriler">{deger.map(b => <li key={b.ad}>
      {yerSor ? <Dugme className="ad" aria-expanded={sorulan === b.ad} onClick={() => setSorulan(sorulan === b.ad ? null : b.ad)}>{b.ad}{b.yer && <small>{YERLER[b.yer][0].toLocaleLowerCase("tr")}</small>}</Dugme> : <span className="ad">{b.ad}</span>}
      <Dugme className="sil" aria-label={`${b.ad}: kaldır`} onClick={() => sil(b)}><Ikon ad="carpi" /></Dugme></li>)}</ul>}
    {soru && <YerSor beceri={soru} kapat={() => setSorulan(null)} yaz={yer => {
      yaz(deger.map(x => x === soru ? { ...x, yer } : x)); if (yer) setSorulan(deger.find(x => x !== soru && !x.yer)?.ad ?? null); // sıradaki cevaplanmamış beceriye geç
    }} />}
    {ilandan.length > 0 && <><div className="cip-baslik">İlanda geçenler, sende varsa dokun</div><div className="cipler">{ilandan.map(oneri)}</div></>}
    <div className="oneri-ust"><span>Öneriler</span><select aria-label="Önerilerin alanı" value={alanAdi} onChange={e => setSecilen(e.target.value)}>{ALANLAR.map(a => <option key={a.ad}>{a.ad}</option>)}</select></div>
    <div className="cipler">{(hepsi ? uygun : uygun.slice(0, 8)).map(oneri)}{uygun.length > 8 && !hepsi && <Dugme className="duz" onClick={() => setHepsi(true)}>{uygun.length - 8} öneri daha</Dugme>}</div>
  </div>;
}
