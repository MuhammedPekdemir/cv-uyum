import { ILLER } from "../yazi.js";
import { useEffect, useLayoutEffect } from "react";
import { cvHtml } from "../sablon.js";
import { doluCv } from "../veri.js";
import { girisDolu } from "../mesaj.js";
import { ANAHTAR, bildir, cv, dosyaAl, geriTusu, git, hazirMi, kaydet, kayitOku, oku, pdfKaydet, temaYaz, useDurum, yaz } from "../durum.js";
import { Dugme, Ikon } from "./Ortak.jsx";
import { AnaEkran } from "./AnaEkran.jsx";
import { Akis } from "./Akis.jsx";
import { Calisma } from "./Calisma.jsx";

function ayriAc() {
  if (!hazirMi()) return;
  const adres = URL.createObjectURL(new Blob(["<!DOCTYPE html>\n" + cvHtml(cv()).documentElement.outerHTML], { type: "text/html;charset=utf-8" }));
  open(adres, "_blank", "noopener"); setTimeout(() => URL.revokeObjectURL(adres), 60000);
}
function UstCubuk({ koyu }) {
  const tema = koyu ? "Açık tema" : "Koyu tema";
  return <header className="ust-cubuk">
    <h1 className="marka"><svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#1f5fc4" /><path d="M9 17l5 5 10-12" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" /></svg>CV Uyum</h1>
    <span className="gizlilik"><Ikon ad="kilit" />CV'n bize gönderilmez, cihazında kalır.</span>
    <div className="ust-dugmeler">
      <Dugme id="tema" className="simge" aria-label={tema} title={tema} onClick={() => temaYaz(!koyu)}><Ikon ad={koyu ? "gunes" : "ay"} /></Dugme>
      <Dugme id="ana-git" aria-label="Ana ekran" onClick={() => git("ana")}><Ikon ad="ev" /><span className="uzun">Ana ekran</span></Dugme>
      <Dugme id="ayri-ac" onClick={ayriAc}>Ayrı sekmede aç</Dugme>
      <Dugme id="pdf" className="ana" onClick={pdfKaydet}><Ikon ad="indir" />PDF<span className="uzun"> olarak</span> kaydet</Dugme>
    </div>
  </header>;
}
function Bildirim({ b }) {
  useEffect(() => { if (!b) return; const z = setTimeout(() => bildir(), b.dugme ? 10000 : 5000); return () => clearTimeout(z); }, [b]);
  return <div className="bildirim" id="bildirim" role="status" hidden={!b}>{b && <><span>{b.yazi}</span>{b.dugme && <Dugme onClick={() => { bildir(); b.is(); }}>{b.dugme}</Dugme>}</>}</div>;
}

// Pencereye bağlı olaylar: geri tuşu, dosya bırakma, kapatma uyarısı, başka sekme, Ctrl+P
function usePencere() {
  useEffect(() => {
    const olaylar = {
      popstate: e => geriTusu(e.state),
      keydown: e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "p") { e.preventDefault(); pdfKaydet(); } }, // Ctrl+P sayfayı değil CV'yi yazdırır
      dragover: e => { if (e.dataTransfer?.types.includes("Files")) e.preventDefault(); }, // dosya yanlış yere bırakılırsa sayfa kapanmasın
      drop: e => { if (!e.dataTransfer?.types.includes("Files")) return; e.preventDefault(); const d = oku(), f = e.dataTransfer.files[0]; if (f && d.ekran === "hazirla" && d.adim === 1 && d.amac !== "sifirdan") dosyaAl(f); },
      beforeunload: e => { if (oku().hatirla && oku().kirli) kaydet(); const d = oku(); if ((d.kirli && d.cvler.some(doluCv)) || girisDolu(d.giris)) e.preventDefault(); },
      storage: e => { // aynı sayfa başka sekmede açıksa eski bilgiyle üstüne yazma
        if (e.key !== ANAHTAR || !oku().hatirla) return;
        if (e.newValue && kayitOku()) { yaz({ kirli: false }); bildir("Bilgilerin başka sekmedeki son haliyle güncellendi."); } else yaz({ hatirla: false, kirli: true });
      },
    };
    for (const [ad, is] of Object.entries(olaylar)) addEventListener(ad, is);
    return () => { for (const [ad, is] of Object.entries(olaylar)) removeEventListener(ad, is); };
  }, []);
}

export function Uygulama() {
  const d = useDurum(), koyu = d.tema === "koyu"; usePencere();
  useLayoutEffect(() => { document.body.dataset.sekme = d.ekran; }, [d.ekran]);
  useLayoutEffect(() => { document.documentElement.dataset.tema = d.tema; document.querySelector('meta[name="theme-color"]').content = koyu ? "#1e2942" : "#ffffff"; }, [d.tema, koyu]);
  return <><UstCubuk koyu={koyu} />{d.ekran === "ana" && <AnaEkran d={d} />}{d.ekran === "hazirla" && <Akis d={d} />}<Calisma d={d} /><Bildirim b={d.bildirim} /><datalist id="iller">{ILLER.map(x => <option key={x} value={x} />)}</datalist></>;
}
