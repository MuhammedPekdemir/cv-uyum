import { doluCv } from "../veri.js";
import { puanla } from "../puan.js";
import { amacSec, cvSec, durumAdi, git, hatirlaYaz, ornekAc } from "../durum.js";
import { Dugme, Ikon, Resim } from "./Ortak.jsx";

const SECIM = [["ilan", "İlana uyarla", "CV'n başvuracağın ilana uysun, uyum puanını gör"], ["sifirdan", "Sıfırdan CV yap", "Hiç CV'n yok ya da baştan başlamak istiyorsun"], ["guncelle", "CV'mi güncelle", "Yeni iş, okul, kurs ya da beceri ekle"], ["degistir", "CV'mi değiştir", "Güçlendir, kısalt, çevir, tasarımını yenile"]];

export function Hatirla({ d }) {
  const yazi = d.kayitHatasi ? "Tarayıcı kaydedemedi. Bilgilerini kaybetmemek için yedeğini indir." : d.hatirla ? `Kayıtlı${d.kayitSaati ? ` (${d.kayitSaati})` : ""}. Ortak bilgisayarda kapalı tut.` : "Kapalıyken sayfa kapanınca bilgilerin silinir.";
  return <label className="hatirla"><input id="hatirla" type="checkbox" className="anahtar" checked={d.hatirla} onChange={e => hatirlaYaz(e.target.checked)} /><span>Bu cihazda hatırla <small id="kayit-durumu">{yazi}</small></span></label>;
}

function CvKarti({ c }) {
  const p = c.ilan && puanla(c.ilan);
  return <Dugme onClick={() => { cvSec(c.id); git(c.ilan ? "sonuc" : "form"); }}><Resim sablon={c.sablon} /><span className="yazi"><b>{c.ad || "Adsız CV"}</b>
    <span className="etiketler"><span className={"etiket " + (p ? p.renk : "")}>{p ? `Uyum %${p.uyum}` : "Genel CV"}</span>{c.durum && <span className="etiket">{durumAdi(c)}</span>}</span></span><Ikon ad="ok" /></Dugme>;
}

export function AnaEkran({ d }) {
  const dolu = d.cvler.filter(doluCv);
  return <main className="ana-ekran" id="ana">
    <div className="ana-ust"><div className="ana-ic">
      <h2>CV'ni başvuracağın işe hazırla</h2>
      <p>Aşağıdan seç, başla. Yazıyı ChatGPT, Gemini ya da Claude hazırlar; bu sayfa puanlar, uydurma bilgi var mı diye bakar ve PDF yapar.</p>
    </div></div>
    <div className="ana-ic">
      <div className="secim">{SECIM.map(([amac, baslik, alt]) => <Dugme key={amac} data-amac={amac} onClick={() => amacSec(amac)}>
        <svg className="cizim" aria-hidden="true"><use href={"#c-" + amac} /></svg><span className="yazi"><b>{baslik}</b><span>{alt}</span></span><Ikon ad="ok" sinif="git-ok" /></Dugme>)}</div>
      {dolu.length > 0 && <section className="devam" id="devam" aria-label="Kayıtlı CV'lerin"><h3>CV'lerin</h3><div className="cv-listesi">{dolu.map(c => <CvKarti key={c.id} c={c} />)}</div></section>}
      <div className="ana-alt">
        <div id="ana-hatirla"><Hatirla d={d} /></div>
        <Dugme id="ana-yedek" onClick={() => document.getElementById("yedek-dosya").click()}>Yedekten yükle</Dugme>
        {!d.cvler.some(x => x.ad === "Örnek CV") && <Dugme id="cv-ornek" onClick={ornekAc}>Örnek CV'ye bak</Dugme>}
      </div>
    </div>
  </main>;
}
