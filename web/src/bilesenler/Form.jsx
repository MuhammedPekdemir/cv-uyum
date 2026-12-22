// Bilgilerim: CV'nin bütün alanları
import { memo, useEffect, useRef, useState } from "react";
import { KISI, LISTELER, bosKayit, doluKayit } from "../veri.js";
import { alanBul, beceriAyir, seviyeAyir, seviyeBirlestir } from "../beceri.js";
import { fotoKucult } from "../dosya.js";
import { bildir, bolumeGit, cv, cvYaz } from "../durum.js";
import { ozetKur, surer } from "../yazi.js";
import { MaddeOnerisi, TarihSec } from "./IsGirisi.jsx";
import { Alan, Dugme, Ikon, Kare } from "./Ortak.jsx";
import { BeceriGirisi } from "./BeceriGirisi.jsx";
import { DilGirisi } from "./DilGirisi.jsx";

const SIMGE = { kisi: "kisi", ozet: "yazi", deneyim: "is", egitim: "okul", projeler: "proje", yetenekler: "beceri", diller: "dil", sertifikalar: "kurs", baglantilar: "baglanti", diger: "liste" };
const LISTE = Object.fromEntries(LISTELER.map(l => [l.ad, l]));
const tamamMi = (c, ad) => Boolean(ad === "kisi" ? c.kisi.ad_soyad.trim() : ad === "ozet" ? c.ozet.trim() : c[ad].some(doluKayit));

function Bolum({ ad, baslik, basta, sayi, tamam, children }) {
  const [acik, setAcik] = useState(basta);
  return <details className="kutu" data-bolum={ad} open={acik} onToggle={e => setAcik(e.currentTarget.open)}><summary><Kare ad={SIMGE[ad]} sinif={tamam ? "tamam" : ""} />{baslik}{sayi > 0 && <span className="sayi">({sayi})</span>}<Ikon ad="asagi" sinif="ac" /></summary><div className="ic">{children}</div></details>;
}
const Girdi = ({ alan: [ad, etiket, ornek, s = {}], hedef, yaz, dil }) => s.tarih ? <TarihSec etiket={etiket} dil={dil} {...s.tarih} data-alan={ad} deger={hedef[ad]} yaz={v => yaz({ [ad]: v })} /> : <Alan etiket={etiket} ornek={ornek} cok={s.cok} type={s.cok ? undefined : s.tip || "text"} autoComplete={s.oto || "off"} list={s.liste} data-alan={ad} deger={hedef[ad]} yaz={v => yaz({ [ad]: v })} />;

// Sıralanabilen, silinip geri alınabilen kayıtlar. icerik(kayit, yaz): kaydın alanları
function Liste({ l, c, icerik }) {
  const dizi = c[l.ad], kap = useRef(null), [odak, setOdak] = useState(null), yaz = yeni => cvYaz({ [l.ad]: yeni }, c.id);
  useEffect(() => { if (odak) kap.current.children[odak.i]?.querySelector("input")?.focus(); }, [odak]);
  const tasi = (i, yon) => { const y = [...dizi]; [y[i], y[i + yon]] = [y[i + yon], y[i]]; yaz(y); setOdak({ i: i + yon }); };
  const sil = i => { const giden = dizi[i]; yaz(dizi.filter((_, j) => j !== i)); if (doluKayit(giden)) bildir(`${l.birim} silindi.`, "Geri al", () => cvYaz(x => ({ [l.ad]: x[l.ad].toSpliced(Math.min(i, x[l.ad].length), 0, giden) }), c.id)); };
  const degis = (i, p) => yaz(dizi.map((x, j) => j === i ? { ...x, ...p } : x));
  return <><div ref={kap}>{dizi.map((k, i) => { const ad = `${l.birim} ${i + 1}`; return <div className="kayit" key={i}>
    <div className="kayit-ust"><b>{ad}</b>{i > 0 && <Dugme aria-label={`${ad}: yukarı taşı`} onClick={() => tasi(i, -1)}>Yukarı</Dugme>}{i < dizi.length - 1 && <Dugme aria-label={`${ad}: aşağı taşı`} onClick={() => tasi(i, 1)}>Aşağı</Dugme>}<Dugme aria-label={`${ad}: sil`} onClick={() => sil(i)}>Sil</Dugme></div>
    {icerik ? icerik(k, p => degis(i, p)) : <div className="alanlar">{l.alanlar.map(a => <Girdi key={a[0]} alan={a} hedef={k} dil={c.dil} yaz={p => degis(i, p)} />)}</div>}
    {l.ad === "deneyim" && c.dil !== "en" && <MaddeOnerisi pozisyon={k.pozisyon} suren={surer(k.bit)} deger={k.maddeler} yaz={maddeler => degis(i, { maddeler })} />}
  </div>; })}</div><Dugme onClick={() => { yaz([...dizi, bosKayit(l)]); setOdak({ i: dizi.length }); }}>{l.birim} ekle</Dugme></>;
}
const ListeBolumu = ({ ad, c, children, basta }) => <Bolum ad={ad} baslik={LISTE[ad].baslik} basta={basta ?? Boolean(LISTE[ad].acik || c[ad].length)} sayi={c[ad].length} tamam={tamamMi(c, ad)}>{children || <Liste l={LISTE[ad]} c={c} />}</Bolum>;

function Yetenekler({ c }) {
  const alan = alanBul([c.kisi.unvan, ...c.deneyim.map(k => k.pozisyon), ...c.egitim.map(k => k.bolum)].join(" ")), birlestir = l => l.map(b => b.ad).join(", "), ayir = s => beceriAyir(s).map(ad => ({ ad, yer: "" })), hepsi = c.yetenekler.flatMap(k => beceriAyir(k.yetenekler));
  if (!c.yetenekler.length) return <BeceriGirisi alan={alan} deger={[]} yaz={l => cvYaz({ yetenekler: [{ grup: "", yetenekler: birlestir(l) }] }, c.id)} />;
  return <Liste l={LISTE.yetenekler} c={c} icerik={(k, yaz) => <><Alan etiket="Grup adı (istersen)" ornek="Ör. Programlar" data-alan="grup" deger={k.grup} yaz={grup => yaz({ grup })} /><div style={{ marginTop: 12 }}><BeceriGirisi alan={alan} haric={hepsi} deger={ayir(k.yetenekler)} yaz={l => yaz({ yetenekler: birlestir(l) })} /></div></>} />;
}

function Foto({ c }) {
  const girdi = useRef(null);
  const sec = async e => { const g = e.target, dosya = g.files[0]; if (!dosya) return; g.value = ""; try { cvYaz({ foto: await fotoKucult(dosya) }, c.id); } catch { bildir("Bu resim açılamadı. JPG veya PNG dene."); } };
  return <div className="foto-satir">{c.foto && <img src={c.foto} alt="Seçilen fotoğraf" />}<input ref={girdi} type="file" accept="image/*" hidden onChange={sec} /><Dugme onClick={() => girdi.current.click()}>{c.foto ? "Fotoğrafı değiştir" : "Fotoğraf ekle (isteğe bağlı)"}</Dugme>
    {c.foto && <Dugme onClick={() => cvYaz({ foto: "" }, c.id)}>Kaldır</Dugme>}<span className="not">Yalnızca Profesyonel ve Zarif şablonlarda görünür.</span></div>;
}

// Elle dolduranlar için: hangi bölüm tamam, hangisi eksik
function Ilerleme({ c }) {
  const bolumler = [["kisi", "İletişim", c.kisi.ad_soyad.trim() && (c.kisi.telefon.trim() || c.kisi.eposta.trim())], ["ozet", "Özet", c.ozet.trim()], ["deneyim", "Deneyim", tamamMi(c, "deneyim") || tamamMi(c, "projeler")], ["egitim", "Eğitim", tamamMi(c, "egitim")], ["yetenekler", "Yetenekler", tamamMi(c, "yetenekler")], ["diller", "Diller", tamamMi(c, "diller")]], n = bolumler.filter(x => x[2]).length;
  return <div className="kutu ilerleme" id="durum"><b>{n === bolumler.length ? "Temel bölümler tamam" : `Tamamlanan bölüm: ${n} / ${bolumler.length}`}</b><div className="ilerleme-cubuk"><i style={{ width: n / bolumler.length * 100 + "%" }} /></div>
    <div className="durum">{bolumler.map(([ad, yazi, var_]) => <Dugme key={ad} className={var_ ? "tamam" : ""} aria-label={`${yazi}: ${var_ ? "tamam" : "eksik"}`} onClick={() => bolumeGit(ad)}><Ikon ad={var_ ? "tik" : "arti"} />{yazi}</Dugme>)}</div></div>;
}

export const Form = memo(function Form({ c }) {
  const yaz = p => cvYaz(p, c.id);
  return <><Ilerleme c={c} /><div id="alanlar">
    <Bolum ad="kisi" baslik="Kişisel bilgiler" basta tamam={tamamMi(c, "kisi")}><div className="alanlar">{KISI.map(a => <Girdi key={a[0]} alan={a} hedef={c.kisi} yaz={p => yaz({ kisi: { ...cv().kisi, ...p } })} />)}</div><Foto c={c} /><p className="not">T.C. kimlik no, doğum tarihi ve açık adres CV'de gerekmez.</p></Bolum>
    <Bolum ad="ozet" baslik="Özet" basta tamam={tamamMi(c, "ozet")}><Girdi alan={["ozet", "Seni 2–4 cümlede anlatan kısa yazı", "Ör. 4 yıllık mağaza satış deneyimine sahip. Son iki yılda 3 kişilik ekibi yönetti.", { cok: true }]} hedef={c} yaz={yaz} />{!c.ozet.trim() && ozetKur(c) && <div className="cv-dugmeler"><Dugme id="ozet-yaz" className="yapistir" onClick={() => { yaz({ ozet: ozetKur(c) }); bildir("Özet bilgilerinden yazıldı.", "Geri al", () => cvYaz({ ozet: "" }, c.id)); }}><Ikon ad="yazi" />Bilgilerimden özet yaz</Dugme></div>}</Bolum>
    <ListeBolumu ad="deneyim" c={c} /><ListeBolumu ad="egitim" c={c} />
    <ListeBolumu ad="yetenekler" c={c}><Yetenekler c={c} /></ListeBolumu>
    <ListeBolumu ad="diller" c={c} basta><DilGirisi deger={c.diller.map(k => ({ dil: k.dil, ...seviyeAyir(k.seviye) }))} yaz={l => yaz({ diller: l.map(k => ({ dil: k.dil, seviye: seviyeBirlestir(k) })) })} /></ListeBolumu>
    <ListeBolumu ad="projeler" c={c} />
    <div className="kutu"><label className="onay" style={{ margin: 0 }}><input type="checkbox" checked={c.egitimOnce} onChange={e => yaz({ egitimOnce: e.target.checked })} /><span>Eğitim ve projeleri iş deneyiminden önce göster (yeni mezunlar için uygundur)</span></label></div>
    <ListeBolumu ad="sertifikalar" c={c} /><ListeBolumu ad="baglantilar" c={c} /><ListeBolumu ad="diger" c={c} />
  </div></>;
});
