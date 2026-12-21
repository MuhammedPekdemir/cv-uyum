// CV'nin canlı görünümü ve tasarım seçici
import { useCallback, useEffect, useRef, useState } from "react";
import { ORNEK, SABLON_ADLARI, cvYap, doluCv } from "../veri.js";
import { kagidaYaz } from "../sablon.js";
import { cv, cvYaz, kagit, oku, yaz } from "../durum.js";
import { Dugme, Resim } from "./Ortak.jsx";

const ORNEK_CV = cvYap(ORNEK);
export function Onizleme({ c, ekran }) {
  const f = useRef(null), cerceve = useRef(null), son = useRef(""), [sayfa, setSayfa] = useState(0), dolu = doluCv(c);
  const olcekle = useCallback(() => {
    const belge = f.current?.contentDocument, yer = cerceve.current?.parentElement.clientWidth; if (!belge?.body || !yer) return;
    const oran = Math.min(1, (yer - 24) / 874), o = belge.querySelector(".sayfa"), h = o ? o.getBoundingClientRect().height : 0, boy = o ? Math.ceil(h) + 76 : 1200;
    f.current.style.height = boy + "px"; f.current.style.transform = `scale(${oran})`; cerceve.current.style.width = 874 * oran + "px"; cerceve.current.style.height = boy * oran + "px";
    setSayfa(Math.max(1, Math.ceil((h - 40) / 1123))); const dogru = doluCv(cv()) ? Math.round(h) : 0; if (oku().boy !== dogru) yaz({ boy: dogru });
  }, []);
  const ciz = useCallback(() => {
    const belge = f.current?.contentDocument, c = cv(); if (!belge?.documentElement) return;
    kagidaYaz(belge, doluCv(c) ? c : { ...ORNEK_CV, sablon: c.sablon, dil: c.dil }); olcekle();
  }, [olcekle]);
  useEffect(() => {
    const o = f.current; kagit.ciz = ciz; kagit.belge = () => o.contentDocument; kagit.pencere = () => o.contentWindow;
    const hazir = () => { o.contentDocument.addEventListener("click", e => { if (e.target.closest("a")) e.preventDefault(); }); ciz(); }; // önizlemedeki bağlantı çerçeveyi değiştirmesin
    o.addEventListener("load", hazir); addEventListener("resize", olcekle); return () => { o.removeEventListener("load", hazir); removeEventListener("resize", olcekle); };
  }, [ciz, olcekle]);
  // Yazarken biraz bekler; CV, tasarım, dil ya da ekran değişince hemen çizer
  useEffect(() => {
    const kim = [c.id, c.sablon, c.dil, ekran].join(); if (kim !== son.current) { son.current = kim; return ciz(); }
    const z = setTimeout(ciz, 120); return () => clearTimeout(z);
  }, [c, ekran, ciz]);
  return <section className="onizleme" aria-label="CV önizlemesi">
    <div className="sablonlar" id="sablonlar" role="group" aria-label="Tasarım">
      {Object.entries(SABLON_ADLARI).map(([sablon, ad]) => <Dugme key={sablon} data-sablon={sablon} aria-pressed={c.sablon === sablon} onClick={() => cvYaz({ sablon })}><Resim sablon={sablon} />{ad}</Dugme>)}
      <select id="dil" aria-label="Başlıkların dili" value={c.dil} onChange={e => cvYaz({ dil: e.target.value })}><option value="tr">Türkçe başlık</option><option value="en">İngilizce başlık</option></select>
    </div>
    <p className="bilgi-satir">{dolu ? <span id="sayfa-sayisi">{sayfa ? `Yaklaşık ${sayfa} sayfa` : ""}</span> : <span id="bos">Örnek görünüm. Bilgilerin gelince burada senin CV'n olacak.</span>}</p>
    <div className="cerceve" id="cerceve" ref={cerceve}><iframe ref={f} id="kagit" title="CV önizlemesi" sandbox="allow-same-origin allow-modals" srcDoc="<!DOCTYPE html><html lang='tr'><head></head><body></body></html>" /></div>
  </section>;
}
