// Çalışma ekranı: CV seçici, Sonuç ve Bilgilerim sekmeleri, önizleme
import { useEffect, useMemo, useRef } from "react";
import { doluCv } from "../veri.js";
import { kontrol, puanla } from "../puan.js";
import { adYaz, cv, cvSec, cvSil, git, hepsiniSil, kopyaCv, yaz, yedekAl, yedekYukle, yeniCv } from "../durum.js";
import { Alan, Dugme } from "./Ortak.jsx";
import { Hatirla } from "./AnaEkran.jsx";
import { Form } from "./Form.jsx";
import { Sonuc } from "./Sonuc.jsx";
import { Onizleme } from "./Onizleme.jsx";

function Menu({ d, c }) {
  const kap = useRef(null), dosya = useRef(null);
  useEffect(() => {
    if (!d.menu) return;
    const tik = e => { if (!kap.current.contains(e.target)) yaz({ menu: false }); }, tus = e => { if (e.key === "Escape") { yaz({ menu: false }); kap.current.querySelector("summary").focus(); } };
    addEventListener("click", tik); addEventListener("keydown", tus); return () => { removeEventListener("click", tik); removeEventListener("keydown", tus); };
  }, [d.menu]);
  return <details className="menu" id="menu" ref={kap} open={d.menu}><summary onClick={e => { e.preventDefault(); yaz({ menu: !d.menu }); }}>CV işlemleri</summary><div className="menu-ic">
    <Alan etiket="Bu CV'nin adı (çıktıda görünmez)" id="cv-ad" maxLength={80} deger={c.ad} yaz={adYaz} />
    <div className="ikili"><Dugme id="cv-kopya" onClick={() => setTimeout(kopyaCv)}>Kopyala</Dugme><Dugme id="cv-yeni" onClick={yeniCv}>Boş CV ekle</Dugme></div>
    <Dugme id="cv-sil" className="tehlike" onClick={cvSil}>Bu CV'yi sil</Dugme><hr />
    <div className="ikili"><Dugme id="yedek-al" onClick={yedekAl}>Yedeğini indir</Dugme><Dugme id="yedek-yukle" onClick={() => dosya.current.click()}>Yedekten yükle</Dugme></div>
    <Dugme id="hepsini-sil" className="tehlike" onClick={hepsiniSil}>Bütün bilgilerimi sil</Dugme>
    <input ref={dosya} id="yedek-dosya" type="file" accept=".json,application/json" hidden onChange={async e => { const g = e.target, x = g.files[0]; if (x) await yedekYukle(x); g.value = ""; }} />
  </div></details>;
}

export function Calisma({ d }) {
  const c = cv(d), acik = ["form", "sonuc", "cv"].includes(d.ekran), dolu = doluCv(c);
  const p = useMemo(() => dolu && c.ilan ? puanla(c.ilan) : null, [dolu, c.ilan]), kontroller = useMemo(() => acik && dolu ? kontrol(c, d.cvler, d.boy).sort((a, b) => b[0] - a[0]) : [], [acik, dolu, c, d.cvler, d.boy]);
  const agir = kontroller.filter(x => x[0]).length;
  const sekme = (ad, icerik) => <Dugme data-git={ad} aria-pressed={d.ekran === ad} onClick={() => git(ad)}>{icerik}</Dugme>;
  return <div className="govde"><div className="sol">
    <div className="cv-bar"><select id="cv-sec" aria-label="CV'lerim" value={c.id} onChange={e => cvSec(e.target.value)}>{d.cvler.map(x => <option key={x.id} value={x.id}>{x.ad || "Adsız CV"}</option>)}</select><Menu d={d} c={c} /></div>
    <div id="is-hatirla">{acik && <Hatirla d={d} />}</div>
    <nav className="sekmeler" aria-label="Bölümler">{sekme("sonuc", <>Sonuç {(p || agir > 0) && <span className={"rozet" + (agir ? " agir" : "")} id="rozet">{agir ? agir + " uyarı" : "%" + p.uyum}</span>}</>)}{sekme("form", "Bilgilerim")}{sekme("cv", "CV'm")}</nav>
    <main className="form" id="kaydirma">
      <section className="panel" data-panel="form" aria-label="Bilgilerim"><Form key={c.id} c={c} /></section>
      <section className="panel" data-panel="sonuc" aria-label="Sonuç" id="sonuc">{d.ekran === "sonuc" && <Sonuc d={d} c={c} p={p} kontroller={kontroller} />}</section>
    </main>
  </div><Onizleme c={c} ekran={d.ekran} /></div>;
}
