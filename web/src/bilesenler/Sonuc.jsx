import { useState } from "react";
import { DURUMLAR, doluCv } from "../veri.js";
import { puanla } from "../puan.js";
import { amacSec, bendeVar, bolumeGit, cvSec, cvYaz, durumAdi, durumSec, ekMesaj, git } from "../durum.js";
import { Dugme, Ikon, Secenek } from "./Ortak.jsx";

const Kutu = ({ baslik, children, sinif = "", ...p }) => <div className={"kutu " + sinif} {...p}>{baslik && <h3>{baslik}</h3>}{children}</div>;
const Im = ({ sinif = "", ad }) => <span className={"im " + sinif}><Ikon ad={ad} /></span>;
const Satir = ({ sinif, bas, alt, son, children }) => <li className={sinif}>{bas}<span>{children}{alt && <small>{alt}</small>}</span>{son}</li>;

function Puan({ p }) {
  const zayif = p.eksik.filter(x => x.guc).length, sayi = [["", p.karsilanan.length, "karşılıyorsun"], ["zayif", zayif, "zayıf"], ["yok", p.eksik.length - zayif, "eksik"]].filter(x => x[1]);
  return <Kutu sinif="sonuc-ust" style={{ "--renk": `var(--${p.renk})`, "--zm": `var(--${p.renk}-zemin)` }}>
    <div className="puan"><div className="halka"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" /><circle cx="60" cy="60" r="52" strokeDasharray={`${2 * Math.PI * 52 * p.uyum / 100} 400`} /></svg><strong>%{p.uyum}</strong></div>
      <div><h2>{p.karar}</h2><p>İlana uyum tahmini. Şirketin puanı değildir.</p></div></div>
    <div className="dilim" aria-hidden="true">{sayi.map(([s, n]) => <i key={s} className={s} style={{ flex: n }} />)}</div>
    <div className="dilim-yazi">{sayi.map(([s, n, yazi]) => <span key={s} className={s}>{n} {yazi}</span>)}</div>
  </Kutu>;
}

function DevamEt({ c }) {
  const [ac, setAc] = useState(false), kopya = async tur => setAc(await ekMesaj(tur));
  return <Kutu baslik="Bu CV ile devam et"><div className="secenekler">
    <Secenek data-renk="ilan" simge="ilan" baslik={c.ilan ? "Başka ilana uyarla" : "İlana uyarla"} alt="Uyum puanını gör" onClick={() => amacSec("ilan")} />
    <Secenek data-renk="sifirdan" simge="yazi" baslik="Ön yazı" alt="Hazır mesajı kopyala" onClick={() => kopya("onyazi")} />
    <Secenek data-renk="guncelle" simge="mulakat" baslik="Mülakat hazırlığı" alt="Hazır mesajı kopyala" onClick={() => kopya("mulakat")} />
    <Secenek data-renk="degistir" simge="kalem" baslik="Bu CV'yi değiştir" alt="Kısalt, güçlendir, çevir" onClick={() => amacSec("degistir")} />
  </div>{ac && <div className="ac-satir">Mesaj kopyalandı, yapıştır:{[["ChatGPT", "https://chatgpt.com/"], ["Gemini", "https://gemini.google.com/app"], ["Claude", "https://claude.ai/new"]].map(([ad, href]) => <a key={ad} className="buton" href={href} target="_blank" rel="noopener noreferrer">{ad}</a>)}</div>}</Kutu>;
}

export function Sonuc({ d, c, p, kontroller }) {
  const uyari = <Ikon ad="uyari" />;
  if (!doluCv(c)) return <Kutu baslik="Henüz sonuç yok"><p className="not">CV'ni ekleyip yapay zekânın cevabını aktarınca puanın ve eksiklerin burada görünür.</p><div className="cv-dugmeler"><Dugme onClick={() => git("ana")}>Ana ekrana dön</Dugme></div></Kutu>;
  const ilanli = d.cvler.filter(x => x.ilan && doluCv(x)).map(x => [x, puanla(x.ilan)]).sort((a, b) => b[1].uyum - a[1].uyum);
  return <>
    {p && <Puan p={p} />}
    {!kontroller.length ? <Kutu sinif="iyi-haber"><Ikon ad="tik" /><span>Belirgin bir sorun bulunmadı. Yine de göndermeden önce her cümleyi oku.</span></Kutu>
      : <Kutu baslik="Göndermeden önce kontrol et"><ul className="kontrol">{kontroller.map(([agir, yazi, hedef]) => <Satir key={yazi} sinif={agir ? "agir" : "hafif"} bas={uyari} son={hedef && <Dugme onClick={() => bolumeGit(hedef)}>Düzelt</Dugme>}>{yazi}</Satir>)}</ul>
        {(c.temel || c.ek) && !c.ilan && <div className="cv-dugmeler"><Dugme onClick={() => cvYaz({ temel: "", ek: "" })}>Bilgiler doğru, karşılaştırmayı kapat</Dugme></div>}</Kutu>}
    {p && (p.eleme.length > 0 || p.belirsiz.length > 0) && <Kutu baslik="Başvuru şartları"><ul className="kontrol">{p.eleme.map(x => <Satir key={x} sinif="agir" bas={uyari}>{x}</Satir>)}{p.belirsiz.map(x => <Satir key={x} sinif="hafif" bas={uyari}>{x}: karşıladığından emin ol</Satir>)}</ul></Kutu>}
    {p && p.eksik.length > 0 && <Kutu baslik="Puanını en çok artıracak eksikler"><ul className="kontrol">{p.eksik.slice(0, 5).map((x, i) => <Satir key={i} bas={x.guc ? <Im sinif="zayif" ad="yarim" /> : <Im sinif="yok" ad="carpi" />}
      alt={[x.guc ? "Zayıf" : "Eksik", x.tur === "T" ? "tercih sebebi" : "zorunlu", x.kazanc ? `kapatırsan yaklaşık +${x.kazanc} puan` : ""].filter(Boolean).join(" · ")} son={<Dugme aria-label={`${x.ad}: bende var, ekle`} onClick={() => bendeVar(x)}>Bende var</Dugme>}>{x.ad}</Satir>)}</ul>
      <p className="not" style={{ marginTop: 10 }}>Gerçekten varsa "Bende var" ile ekle, ilana yeniden uyarla.</p></Kutu>}
    {p && p.karsilanan.length > 0 && <Kutu baslik="Karşıladıkların"><ul className="kontrol">{p.karsilanan.map((x, i) => <Satir key={i} bas={<Im ad="tik" />} alt={`“${x.kanit}”`}>{x.ad}</Satir>)}</ul></Kutu>}
    {(c.ilan || c.ilanMetni) && <Kutu baslik="Başvuru durumu"><div className="cipler">{Object.entries(DURUMLAR).map(([ad, yazi]) => <Dugme key={ad} aria-pressed={c.durum === ad} onClick={() => durumSec(ad)}>{yazi}</Dugme>)}</div>{c.durumTarih && <p className="not" style={{ marginTop: 8 }}>{durumAdi(c)} · {c.durumTarih}</p>}</Kutu>}
    <DevamEt key={c.id} c={c} />
    {ilanli.length > 1 && <Kutu baslik="İlanlarını karşılaştır"><div className="ilanlar">{ilanli.map(([x, q]) => <Dugme key={x.id} style={{ "--dol": q.uyum + "%" }} aria-current={x === c ? "true" : undefined} onClick={() => cvSec(x.id)}><span>{x.ad}</span><b>%{q.uyum}</b></Dugme>)}</div></Kutu>}
  </>;
}
