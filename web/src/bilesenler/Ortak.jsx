// Her ekranda kullanılan küçük parçalar
import { kucukResim } from "../sablon.js";

export const Ikon = ({ ad, sinif = "" }) => <svg className={"ikon " + sinif} aria-hidden="true"><use href={"#i-" + ad} /></svg>;
export const Kare = ({ ad, sinif = "" }) => <span className={"kare " + sinif}><Ikon ad={ad} /></span>;
export const Dugme = ({ children, ...p }) => <button type="button" {...p}>{children}</button>;
export const Resim = ({ sablon }) => <span className="resim" dangerouslySetInnerHTML={{ __html: kucukResim(sablon) }} />; // yalnızca sabit çizimler

export function Secenek({ simge, baslik, alt, secili, ...p }) {
  return <Dugme className="secenek" aria-pressed={secili} {...p}><Kare ad={simge} /><span className="yazi"><b>{baslik}</b>{alt && <small>{alt}</small>}</span></Dugme>;
}
export function Alan({ etiket, deger, yaz, ornek, cok, genis, ...p }) {
  const G = cok ? "textarea" : "input";
  return <label className={"alan" + (cok || genis ? " genis" : "")}><span>{etiket}</span><G autoComplete="off" {...p} value={deger ?? ""} placeholder={ornek || undefined} onChange={e => yaz(e.target.value)} /></label>;
}
export function Kart({ simge, baslik, kucuk, sag, children, sinif = "", ...p }) {
  return <section className={"kart " + sinif} {...p}><div className="kart-ust">{simge && <Kare ad={simge} />}<h3>{baslik}{kucuk && <> <small>{kucuk}</small></>}</h3>{sag}</div>{children}</section>;
}
export const Kilit = ({ children }) => <p className="kilit"><Ikon ad="kilit" /><span>{children}</span></p>;
// Düğmelerden seçim; tek: yalnızca biri seçilir (yeniden basınca kalkar)
export function Cipler({ baslik, liste, deger, yaz, tek }) {
  const secili = y => tek ? deger === y : deger.includes(y);
  return <div>{baslik && <div className="cip-baslik">{baslik}</div>}<div className="cipler" role="group" aria-label={baslik}>
    {liste.map(y => <Dugme key={y} aria-pressed={secili(y)} onClick={() => yaz(tek ? (secili(y) ? "" : y) : secili(y) ? deger.filter(x => x !== y) : [...deger, y])}>{y}</Dugme>)}
  </div></div>;
}
