// Dört işin ortak akışı: 1 bilgiler, 2 yapay zekâ, 3 cevap
import { useEffect, useRef, useState } from "react";
import { SABLON_ADLARI, doluCv } from "../veri.js";
import { kagidaYaz } from "../sablon.js";
import { butunMetin, gecer } from "../puan.js";
import { beceriEkle, yazidaGecen } from "../beceri.js";
import { AMACLAR, BELGELER, DURUM_SECENEK, DUZEYLER, EHLIYETLER, EKLER, IS_ALANLARI, ISTEKLER, cevapOku, ilanBecerileri, kullanilir, meslekIpucu, yeniIs } from "../mesaj.js";
import { adimGit, aktar, bildir, bolumeGit, cv, cvSec, cvYaz, dosyaAl, ekKartEkle, elleBasla, girisYaz, git, mesajKopyala, oku, panodan, yaz } from "../durum.js";
import { Alan, Cipler, Dugme, Ikon, Kare, Kart, Kilit, Resim, Secenek } from "./Ortak.jsx";
import { surer } from "../yazi.js";
import { MaddeOnerisi, TarihSec } from "./IsGirisi.jsx";
import { BeceriGirisi, YazEkle, YerSor } from "./BeceriGirisi.jsx";
import { DilGirisi } from "./DilGirisi.jsx";

const Yapistir = ({ alan }) => <Dugme className="yapistir" data-yapistir={"yz-" + alan} onClick={() => panodan(alan)}><Ikon ad="yapistir" />Yapıştır</Dugme>;

/* ---------- 1. adım: bilgiler ---------- */
function Mini({ c }) { // CV'nin küçük resmi
  const f = useRef(null);
  useEffect(() => {
    const ciz = () => { const o = f.current, en = o?.parentElement.clientWidth; if (!en || !o.contentDocument?.body) return; kagidaYaz(o.contentDocument, c); o.style.transform = `scale(${en / 794}) translate(-40px, -38px)`; };
    ciz(); const o = f.current; o.addEventListener("load", ciz); addEventListener("resize", ciz); return () => { o.removeEventListener("load", ciz); removeEventListener("resize", ciz); };
  }, [c]);
  return <div className="mini"><iframe ref={f} id="mini" title="Kullanılacak CV" tabIndex={-1} aria-hidden="true" sandbox="allow-same-origin" srcDoc="<!DOCTYPE html><html lang='tr'><head></head><body></body></html>" /></div>;
}
function CvKarti({ d, c }) {
  const dolu = d.cvler.filter(doluCv), secici = useRef(null), [ustunde, setUstunde] = useState(false);
  if (kullanilir(d, c)) return <Kart simge="belge" baslik="CV'n"><div id="yz-kayitli">
    <Mini c={c} />
    {dolu.length < 2 ? <p className="mini-ad" id="mini-ad">{c.ad}</p> : <select id="yz-cv-sec" aria-label="Kullanılacak CV" value={c.id} onChange={e => cvSec(e.target.value)}>{dolu.map(x => <option key={x.id} value={x.id}>{x.ad || "Adsız CV"}</option>)}</select>}
    <Kilit>Adın, telefonun, e-postan, bağlantıların ve fotoğrafın yapay zekâya gitmez.</Kilit>
    <Dugme id="yz-baska" className="duz" onClick={() => yaz({ disaridan: true })}>Başka bir CV ekle</Dugme>
  </div></Kart>;
  return <Kart simge="belge" baslik="CV'n"><div id="yz-bilgi-alan">
    <div className={"birak" + (ustunde ? " ustunde" : "")} id="birak" onDragOver={() => setUstunde(true)} onDragLeave={() => setUstunde(false)} onDrop={() => setUstunde(false)}><Ikon ad="dosya" /><b>CV dosyanı buraya bırak</b><Dugme id="yz-dosya-sec" className="ana" onClick={() => secici.current.click()}>Dosya seç</Dugme><small>Word, PDF ya da metin dosyası</small></div>
    {d.pdfAdi && <div className="bilgi-kutu" id="yz-pdf"><Ikon ad="belge" /><span>{d.pdfAdi} seçildi. PDF burada okunmaz; bir sonraki adımda sohbete ekleyeceksin.</span></div>}
    <Alan id="yz-bilgi" cok etiket="ya da metnini yapıştır" ornek="CV metnin ya da kendini anlatan birkaç cümle" deger={d.giris.bilgi} yaz={bilgi => girisYaz({ bilgi })} />
    <input ref={secici} id="yz-dosya" type="file" accept=".docx,.txt,.pdf" hidden onChange={async e => { const g = e.target, x = g.files[0]; if (x) await dosyaAl(x); g.value = ""; }} />
    <Kilit>Kimlik numarası, cep telefonu ve e-posta mesajdan çıkarılır.</Kilit>
    {doluCv(c) && <Dugme id="yz-kayitli-don" className="duz" onClick={() => yaz({ disaridan: false })}>Kayıtlı CV'mi kullan</Dugme>}
  </div></Kart>;
}

// İlandaki beceriler: CV'de olanlar görünür, olmayanlar sende varsa tek dokunuşla eklenir
function Eslesme({ d, c }) {
  const g = d.giris, [sorulan, setSorulan] = useState(null), [bende, yok] = kullanilir(d, c) ? ilanBecerileri(g.ilan, c, gecer, butunMetin(c)) : [[], []], soru = g.ekBeceri.find(b => b.ad === sorulan);
  if (!bende.length && !yok.length) return null;
  const sec = ad => { const var_ = g.ekBeceri.some(b => b.ad === ad); girisYaz({ ekBeceri: var_ ? g.ekBeceri.filter(b => b.ad !== ad) : beceriEkle(g.ekBeceri, [{ ad, yer: "" }]) }); setSorulan(var_ ? null : ad); };
  return <div className="eslesme" id="eslesme">
    {bende.length > 0 && <><p>İlanda geçen ve CV'nde olanlar</p><div className="etiketler">{bende.slice(0, 12).map(x => <span key={x} className="etiket iyi">{x}</span>)}</div></>}
    {yok.length > 0 && <><p className="eksik-yazi">İlanda geçiyor, CV'nde yok. <b>Gerçekten sende varsa dokun:</b></p><div className="cipler" id="ilan-eksik">{yok.map(x => { const s = g.ekBeceri.some(b => b.ad === x); return <Dugme key={x} aria-pressed={s} onClick={() => sec(x)}><Ikon ad={s ? "tik" : "arti"} />{x}</Dugme>; })}</div></>}
    {soru && <YerSor beceri={soru} kapat={() => setSorulan(null)} yaz={yer => { girisYaz({ ekBeceri: g.ekBeceri.map(b => b === soru ? { ...b, yer } : b) }); if (yer) setSorulan(null); }} />}
  </div>;
}
function IlanKarti({ d, c }) {
  return <Kart simge="ilan" baslik="Başvuracağın iş ilanı" kucuk={d.amac === "sifirdan" && "istersen"} sag={<Yapistir alan="ilan" />} id="yz-ilan-alan">
    <textarea id="yz-ilan" aria-label="İş ilanı metni" placeholder="İlanı aç, metnin tamamını kopyala, buraya yapıştır" value={d.giris.ilan} onChange={e => girisYaz({ ilan: e.target.value })} />
    <Eslesme d={d} c={c} />
  </Kart>;
}

function EkKarti({ e, d, c }) {
  const alanlar = EKLER[e.tur][1], degis = p => girisYaz(g => ({ ekler: g.ekler.map(x => x.no === e.no ? { ...x, ...p } : x) }));
  return <div className="giris-karti" data-baslik={e.tur}>
    <div className="kart-ust"><b>{e.tur}</b><Dugme aria-label={`${e.tur}: kaldır`} onClick={() => girisYaz(g => ({ ekler: g.ekler.filter(x => x.no !== e.no) }))}>Kaldır</Dugme></div>
    {alanlar === "beceri" ? <BeceriGirisi yerSor haric={yazidaGecen(butunMetin(c))} alan={meslekIpucu(d.giris, c)} deger={e.beceri} yaz={beceri => degis({ beceri })} />
      : alanlar === "dil" ? <DilGirisi deger={e.diller} yaz={diller => degis({ diller })} />
      : <div className="alanlar">{alanlar.map(([ad, ornek, cok]) => { const p = { etiket: ad, deger: e.alan[ad], yaz: v => degis({ alan: { ...e.alan, [ad]: v } }) }; return ["Başlangıç", "Bitiş", "Tarih", "Yıl"].includes(ad) ? <TarihSec key={ad} yalnizYil={ad === "Yıl"} {...p} /> : <Alan key={ad} ornek={ornek} cok={cok} {...p} />; })}</div>}
    {alanlar.some?.(x => x[0] === "Neler yapıyorum") && <MaddeOnerisi suren pozisyon={e.alan.Pozisyon || e.alan["Yeni görevim"]} deger={e.alan["Neler yapıyorum"]} yaz={v => degis({ alan: { ...e.alan, "Neler yapıyorum": v } })} />}
  </div>;
}
function EkAlani({ d, c }) {
  const g = d.giris, guncel = d.amac === "guncelle";
  return <details className="kart ek" id="yz-ek-alan" open={g.ekAcik} onToggle={e => { const ekAcik = e.currentTarget.open; if (ekAcik !== oku().giris.ekAcik) girisYaz({ ekAcik }); }}>
    <summary><Ikon ad="arti" /><span>{guncel ? "Başka bir şey yaz" : "CV'nde olmayan beceri ya da bilgi ekle"}</span><Ikon ad="asagi" sinif="ac" /></summary>
    <div className="ic">{!guncel && <BeceriGirisi yerSor haric={yazidaGecen(butunMetin(c))} alan={meslekIpucu(g, c)} deger={g.ekBeceri} yaz={ekBeceri => girisYaz({ ekBeceri })} />}
      <Alan id="yz-ek" cok etiket={guncel ? "Yeni bilgi" : "Başka bir bilgi"} ornek="Ör. Mart 2026'da hijyen eğitimi aldım" deger={g.ek} yaz={ek => girisYaz({ ek })} /></div>
  </details>;
}

function Sorular({ d }) {
  const g = d.giris, kisi = p => girisYaz({ kisi: { ...g.kisi, ...p } }), is = (no, p) => girisYaz({ isler: g.isler.map(x => x.no === no ? { ...x, ...p } : x) });
  const isEkle = () => { girisYaz({ isler: [...g.isler, yeniIs()] }); setTimeout(() => document.querySelector("#is-kartlar .giris-karti:last-child input")?.focus()); };
  return <div className="sorular" id="sorular">
    <Kart simge="kisi" baslik="Sen">
      <div className="alanlar">
        <Alan etiket="Ad soyad" ornek="Ör. Elif Yılmaz" autoComplete="name" data-soru="ad_soyad" deger={g.kisi.ad_soyad} yaz={ad_soyad => kisi({ ad_soyad })} />
        <Alan etiket="Şehir" ornek="Ör. İzmir" list="iller" data-soru="konum" deger={g.kisi.konum} yaz={konum => kisi({ konum })} />
        <Alan etiket="Telefon" type="tel" autoComplete="tel" data-soru="telefon" deger={g.kisi.telefon} yaz={telefon => kisi({ telefon })} />
        <Alan etiket="E-posta" type="email" autoComplete="email" data-soru="eposta" deger={g.kisi.eposta} yaz={eposta => kisi({ eposta })} />
      </div>
      <Kilit>Telefon ve e-posta yapay zekâya gitmez, CV'ne bu sayfada yazılır.</Kilit>
      <Cipler tek baslik="Durumum" liste={DURUM_SECENEK} deger={g.durumum} yaz={durumum => girisYaz({ durumum })} />
    </Kart>
    <Kart simge="okul" baslik="Eğitim">
      <Cipler tek baslik="Eğitim düzeyim" liste={DUZEYLER} deger={g.duzey} yaz={duzey => girisYaz({ duzey })} />
      <div className="alanlar" style={{ marginTop: 14 }}>
        <Alan genis etiket="Okul" ornek="Ör. Örnek Üniversitesi" data-soru="okul" deger={g.okul} yaz={okul => girisYaz({ okul })} />
        <Alan etiket="Bölüm" ornek="Ör. İşletme" data-soru="bolum" deger={g.bolum} yaz={bolum => girisYaz({ bolum })} />
        <TarihSec yalnizYil ileri={7} etiket="Mezuniyet yılı" data-soru="yil" deger={g.yil} yaz={yil => girisYaz({ yil })} />
      </div>
    </Kart>
    <Kart simge="is" baslik="İş ve staj" kucuk="varsa">
      <div id="is-kartlar">{g.isler.map(i => <div key={i.no} className="giris-karti">
        <div className="kart-ust"><b>{i.pozisyon || "İş"}</b><Dugme aria-label="İş: kaldır" onClick={() => girisYaz({ isler: g.isler.filter(x => x.no !== i.no) })}>Kaldır</Dugme></div>
        <div className="alanlar">{IS_ALANLARI.map(([ad, ornek, cok, k]) => k === "bas" || k === "bit" ? <TarihSec key={k} etiket={ad} devam={k === "bit"} data-anahtar={k} deger={i[k]} yaz={v => is(i.no, { [k]: v })} /> : <Alan key={k} etiket={ad} ornek={ornek} cok={cok} data-anahtar={k} deger={i[k]} yaz={v => is(i.no, { [k]: v })} />)}</div>
        <MaddeOnerisi pozisyon={i.pozisyon} suren={surer(i.bit)} deger={i.maddeler} yaz={maddeler => is(i.no, { maddeler })} />
      </div>)}</div>
      <div className="cv-dugmeler"><Dugme className="yapistir" id="is-ekle" onClick={isEkle}><Ikon ad="arti" />İş ya da staj ekle</Dugme></div>
    </Kart>
    <Kart simge="beceri" baslik="Becerilerin" kucuk="kendin yaz ya da seç" id="beceri-kart">
      <BeceriGirisi yerSor alan={meslekIpucu(g)} ilan={g.ilan} deger={g.beceri} yaz={beceri => girisYaz({ beceri })} />
    </Kart>
    <Kart simge="dil" baslik="Bildiğin diller" id="dil-kart"><DilGirisi deger={g.diller} yaz={diller => girisYaz({ diller })} /></Kart>
    <Kart simge="kurs" baslik="Ehliyet, kurs ve belgeler" id="belge-kart">
      <Cipler baslik="Ehliyetim" liste={EHLIYETLER} deger={g.ehliyet} yaz={ehliyet => girisYaz({ ehliyet })} />
      <div className="cip-baslik">Kurs ve belgelerim</div>
      <YazEkle etiket="Kurs ya da belge yaz" ornek="Ör. Bilgisayar kursu 2023" ara={y => BELGELER.filter(b => !g.belge.includes(b) && gecer(y, b))} ekle={y => girisYaz({ belge: [...new Set([...g.belge, ...y])] })} />
      {g.belge.length > 0 && <ul className="secili-cipler" aria-label="Eklenen belgeler">{g.belge.map(b => <li key={b}><span className="ad">{b}</span><Dugme className="sil" aria-label={`${b}: kaldır`} onClick={() => girisYaz({ belge: g.belge.filter(x => x !== b) })}><Ikon ad="carpi" /></Dugme></li>)}</ul>}
      <div className="cipler" style={{ marginTop: 10 }}>{BELGELER.filter(b => !g.belge.includes(b)).slice(0, 5).map(b => <Dugme key={b} className="oneri" onClick={() => girisYaz({ belge: [...g.belge, b] })}><Ikon ad="arti" />{b}</Dugme>)}</div>
      <div style={{ marginTop: 14 }}><Alan cok etiket="Eklemek istediğin başka bir şey" ornek="Ör. okul projesi, gönüllü çalışma, ödül" data-soru="diger" deger={g.diger} yaz={diger => girisYaz({ diger })} /></div>
    </Kart>
  </div>;
}

function Bilgiler({ d, c }) {
  const { amac, giris: g } = d, kullan = kullanilir(d, c);
  if (amac === "sifirdan") return <><Sorular d={d} /><IlanKarti d={d} c={c} /></>;
  return <div className="iki" id="iki"><CvKarti d={d} c={c} /><div className="sag">
    {amac === "ilan" && <IlanKarti d={d} c={c} />}
    {amac === "guncelle" && <Kart simge="arti" baslik="Ne eklenecek">
      <div className="secenekler" role="group" aria-label="Eklenecekler" id="ek-cipler">{Object.entries(EKLER).map(([ad, [simge]]) => <Secenek key={ad} simge={simge} baslik={ad} onClick={() => ekKartEkle(ad)} />)}<Secenek simge="kisi" baslik="Telefon ya da şehir" onClick={() => bolumeGit("kisi")} /></div>
      <div id="ek-kartlar">{g.ekler.map(e => <EkKarti key={e.no} e={e} d={d} c={c} />)}</div></Kart>}
    {amac === "degistir" && <Kart simge="kalem" baslik="Neler yapılacak" kucuk="birden çok seçebilirsin" id="degisim"><div className="secenekler" role="group" aria-label="Yapılacaklar">
      {ISTEKLER.map(([ad, alt, simge]) => { const s = g.degisim.includes(ad); return <Secenek key={ad} simge={simge} baslik={ad} alt={alt} secili={s} onClick={() => girisYaz({ degisim: ISTEKLER.map(x => x[0]).filter(x => x === ad ? !s : g.degisim.includes(x)) })} />; })}</div></Kart>}
    {amac === "degistir" && kullan && <Kart baslik="Yalnızca tasarımı değiştir" kucuk="yapay zekâ gerekmez" id="tasarim-kart"><div className="tasarim-serit" id="tasarim-serit" role="group" aria-label="Tasarım seç">
      {Object.entries(SABLON_ADLARI).map(([sablon, ad]) => <Dugme key={sablon} onClick={() => { cvYaz({ sablon }); git(innerWidth > 860 ? "form" : "cv"); bildir(`${ad} tasarımı seçildi.`); }}><Resim sablon={sablon} />{ad}</Dugme>)}</div></Kart>}
    {(amac === "guncelle" || (amac === "ilan" && kullan)) && <EkAlani d={d} c={c} />}
  </div></div>;
}

/* ---------- 2. adım: yapay zekâ ---------- */
const ARACLAR = [["ChatGPT", "https://chatgpt.com/", "#0f7560"], ["Gemini", "https://gemini.google.com/app", "#2f62cf"], ["Claude", "https://claude.ai/new", "#b0502f"]];
const Sirayla = ({ liste }) => <ol className="sirayla">{liste.map(([simge, yazi], i) => <li key={i}><Kare ad={simge} /><span>{yazi}</span></li>)}</ol>;
function YapayZeka({ d, c }) {
  const { amac, giris: g } = d, kullan = kullanilir(d, c);
  const giden = [kullan && `CV'n (${c.ad})`, !kullan && (amac === "sifirdan" || g.bilgi.trim()) && "Yazdığın bilgiler", ["ilan", "sifirdan"].includes(amac) && g.ilan.trim() && "İş ilanı", amac === "guncelle" && "Yeni bilgiler",
    amac === "ilan" && kullan && g.ekBeceri.length > 0 && `${g.ekBeceri.length} ek beceri`, amac === "ilan" && kullan && g.ek.trim() && "Eklediğin bilgi", amac === "degistir" && `${g.degisim.length} değişiklik`, "Uydurma bilgi yazmama kuralı"].filter(Boolean);
  const gitmeyen = ["Telefon", "E-posta", ...(kullan ? ["Ad soyad", "Fotoğraf", "Bağlantılar"] : [])];
  return <>
    <div className="araclar">{ARACLAR.map(([ad, href, renk]) => <a key={ad} className="buton" data-yz={ad} href={href} target="_blank" rel="noopener noreferrer" style={{ "--b": renk }} onClick={mesajKopyala}><Ikon ad="mesaj" /><b>{ad}</b><span>Mesajı kopyala ve aç <Ikon ad="ok" /></span></a>)}</div>
    {d.pdfAdi && !kullan && amac !== "sifirdan" && <div className="bilgi-kutu" id="pdf-hatirlat"><Ikon ad="belge" /><span>"{d.pdfAdi}" dosyasını da sohbete ekle ve mesajla birlikte gönder.</span></div>}
    <section className="kart"><Sirayla liste={[["yapistir", <>Açılan sohbete yapıştır <kbd className="uzun">Ctrl+V</kbd> ve gönder</>], ["belge", "Gelen cevabın tamamını kopyala"], ["geri", "Bu sayfaya dön, cevabı yapıştır"]]} /></section>
    <Kart baslik="Mesajında neler var" sag={<Dugme id="yz-kopyala" onClick={mesajKopyala}>Yalnızca kopyala</Dugme>}>
      <ul className="durgun" id="mesaj-ozet">{giden.map(x => <li key={x}><Ikon ad="tik" />{x}</li>)}{gitmeyen.map(x => <li key={x} className="yok"><Ikon ad="carpi" />{x} yok</li>)}</ul>
      {g.elle && <label className="alan" id="yz-elle" style={{ marginTop: 14 }}><span>Otomatik kopyalanamadı. Metnin tamamını seçip kopyala:</span><textarea id="yz-metin" readOnly value={g.elle} /></label>}
    </Kart>
  </>;
}

/* ---------- 3. adım: cevap ---------- */
function Cevap({ d }) {
  return <>
    <section className="kart cevap">
      <div><Dugme className="ana buyuk" data-yapistir="yz-cevap" onClick={() => panodan("cevap")}><Ikon ad="yapistir" />Cevabı yapıştır</Dugme>
        <p className="not" style={{ marginTop: 12 }}>Yapay zekânın cevabını kopyaladıysan bu düğme yeter. CV'n kendiliğinden dolar.</p></div>
      <textarea id="yz-cevap" aria-label="Yapay zekânın cevabı" placeholder="Cevabın tamamını buraya da yapıştırabilirsin" value={d.giris.cevap} onChange={e => girisYaz({ cevap: e.target.value })}
        onPaste={() => setTimeout(() => { if (cevapOku(oku().giris.cevap).gelen) aktar(); })} />
    </section>
    <section className="kart" style={{ marginTop: 14 }}><Sirayla liste={[["belge", "Kopyala düğmesi çoğunlukla cevabın altındadır"], ["mesaj", "Cevap yarım kaldıysa sohbete \"tamamını yeniden ver\" yaz"], ["geri", "Beğenmezsen aktardıktan sonra geri alabilirsin"]]} /></section>
  </>;
}

export function Akis({ d }) {
  const { amac, adim } = d, c = cv(d), [baslik, adim1, yazi] = AMACLAR[amac], Icerik = [Bilgiler, YapayZeka, Cevap][adim - 1];
  return <main className="akis" id="akis" data-renk={amac}>
    <div className="akis-ust"><div className="akis-ic">
      <div><h2 id="giris-baslik">{baslik}</h2><p>{yazi}</p></div>
      <svg className="cizim" aria-hidden="true"><use href={"#c-" + amac} /></svg>
      <ol className="yol" id="yol">{[adim1, "Yapay zekâ", "Cevap"].map((ad, i) => <li key={i}><Dugme data-adim={i + 1} className={i + 1 < adim ? "bitti" : ""} aria-current={i + 1 === adim ? "step" : undefined} onClick={() => adimGit(i + 1)}><i>{i + 1}</i>{ad}</Dugme></li>)}</ol>
    </div></div>
    <div className="akis-ic akis-govde"><section key={amac + adim} className="adim simdi" data-no={adim} aria-label={[adim1, "Yapay zekâ", "Cevap"][adim - 1]}><Icerik d={d} c={c} /></section></div>
    <div className="alt-cubuk"><div className="akis-ic">
      {adim === 1 ? <Dugme id="elle-basla" onClick={elleBasla}><Ikon ad="kalem" /><span>Elle doldur<span className="uzun-yazi">, yapay zekâsız</span></span></Dugme> : <Dugme id="adim-geri" onClick={() => adimGit(adim - 1)}><Ikon ad="geri" />Geri</Dugme>}
      {adim < 3 ? <Dugme id="adim-ileri" className="ana" onClick={() => adimGit(adim + 1)}>{adim === 1 ? "Devam et" : "Cevap hazır"}<Ikon ad="ok" /></Dugme> : <Dugme id="yz-aktar" className="ana" onClick={aktar}>CV'me aktar</Dugme>}
    </div></div>
  </main>;
}
