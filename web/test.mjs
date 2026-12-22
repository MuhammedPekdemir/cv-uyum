// Web sayfası testi: node web/test.mjs [çıktı klasörü] [tasarim|kullanim]   (Chrome ya da Edge gerekir)
// Parça verilmezse ikisi yan yana, ayrı tarayıcılarda çalışır
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";
import { writeFileSync, readFileSync, existsSync, mkdtempSync, readdirSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
const html = new URL("../cv-uyum.html", import.meta.url), out = path.resolve(process.argv[2] || mkdtempSync(path.join(tmpdir(), "cv-uyum-")));
const parca = process.argv[3];
if (!parca) {
  const kos = p => new Promise(r => { const c = spawn(process.execPath, [fileURLToPath(import.meta.url), out, p]); let y = ""; for (const k of [c.stdout, c.stderr]) k.on("data", d => y += d); c.on("close", kod => { console.log(`== ${p}\n${y.trim()}`); r(kod); }); });
  process.exit((await Promise.all(["tasarim", "kullanim"].map(kos))).some(Boolean) ? 1 : 0);
}
const exe = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find(existsSync);
const prof = mkdtempSync(path.join(out, "p-"));
const ch = spawn(exe, ["--headless=new", "--disable-gpu", "--remote-debugging-port=0", `--user-data-dir=${prof}`, "--window-size=1300,900", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const wsu = await new Promise((r, j) => { let b = ""; ch.stderr.on("data", d => { b += d; const m = b.match(/ws:\/\/\S+/); if (m) r(m[0]); }); setTimeout(() => j("chrome acilmadi"), 20000); });
const ws = new WebSocket(wsu); await new Promise(r => ws.onopen = r);
let n = 0; const bek = new Map(), olay = []; let diyalog = true;
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { const [a, b] = bek.get(m.id); m.error ? b(new Error(m.error.message)) : a(m.result); return; }
  olay.push(m); if (m.method === "Page.javascriptDialogOpening") yolla("Page.handleJavaScriptDialog", { accept: diyalog }, m.sessionId); };
const yolla = (method, params = {}, sessionId) => new Promise((a, b) => { const id = ++n; bek.set(id, [a, b]); ws.send(JSON.stringify({ id, method, params, sessionId })); });
const bekle = ms => new Promise(r => setTimeout(r, ms));
let gecti = 0, kaldi = 0;
const test = (ad, ok, ek = "") => { ok ? gecti++ : kaldi++; if (!ok) console.log("KALDI:", ad, typeof ek === "string" ? ek : JSON.stringify(ek)); };
// Sayfanın içindeki test yardımcıları: durum doğrudan okunur, tıklama ve yazma gerçek olaylarla yapılır
const HAZIRLIK = `(()=>{const U=cvUyum,F=U.flushSync,W=window;Object.assign(W,U);W.$=id=>document.getElementById(id);
  W.yaz=p=>F(()=>U.yaz(p));W.giris=p=>F(()=>U.girisYaz(p));W.kontrol=c=>U.kontrol(c,U.oku().cvler,U.oku().boy);W.ciz=()=>U.kagit.ciz();W.amacSec=a=>F(()=>U.amacSec(a));W.aktar=()=>F(()=>U.aktar());
  Object.defineProperty(W,"cvler",{get:()=>U.oku().cvler,set:v=>W.yaz({cvler:v,aktif:v[0].id})});Object.defineProperty(W,"aktif",{get:()=>U.oku().aktif,set:v=>W.yaz({aktif:v})});
  if(!W.TIK){W.TIK=HTMLElement.prototype.click;HTMLElement.prototype.click=function(){F(()=>W.TIK.call(this))}}
  W.gir=(o,v)=>{o=typeof o==="string"?$(o):o;const P={TEXTAREA:HTMLTextAreaElement,SELECT:HTMLSelectElement}[o.tagName]||HTMLInputElement;F(()=>{Object.getOwnPropertyDescriptor(P.prototype,"value").set.call(o,v);o.dispatchEvent(new Event(o.tagName==="SELECT"?"change":"input",{bubbles:true}))})};
  W.tus=(o,key)=>F(()=>o.dispatchEvent(new KeyboardEvent("keydown",{key,bubbles:true,cancelable:true})));
  W.bas=(kap,yazi)=>{const b=[...(typeof kap==="string"?document.querySelector(kap):kap).querySelectorAll("button")].find(b=>b.textContent.trim()===yazi||b.getAttribute("aria-label")===yazi);if(!b)throw new Error("dugme yok: "+yazi);b.click()};return 0})()`;
async function sayfa(url) {
  const { targetId } = await yolla("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await yolla("Target.attachToTarget", { targetId, flatten: true });
  const s = (m, p) => yolla(m, p, sessionId);
  await s("Page.enable"); await s("Runtime.enable"); await s("Log.enable"); await s("DOM.enable");
  const o = { s, id: targetId, git: async (u, ms = 900) => { await s("Page.navigate", { url: u }); await bekle(ms); if (u === html.href) await o.js(HAZIRLIK); },
    js: async k => { const r = await s("Runtime.evaluate", { expression: k, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception?.description || "js") + "\n  kod: " + k.slice(0, 300)); return r.result.value; },
    foto: async ad => writeFileSync(path.join(out, ad), Buffer.from((await s("Page.captureScreenshot")).data, "base64")) };
  if (url) await o.git(url); return o;
}
const url = html.href;
const a = await sayfa(url), b = await sayfa();
try {
  await a.s("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }] }); await a.foto("1-bos.png");
  test("bos iken ornek gorunur, kayda girmez", await a.js(`$("bos") && $("kagit").contentDocument.querySelector("h1").textContent==="Elif Yılmaz" && !doluCv(cv()) && document.body.dataset.sekme==="ana" && !$("devam") && getComputedStyle(document.querySelector(".govde")).display==="none"`));
  await a.js(`$("pdf").click()`); test("adsiz pdf engeli", await a.js(`document.activeElement.dataset.alan==="ad_soyad" && !$("bildirim").hidden`));

  const CVLER = `({
    ornek: cvYap(ORNEK),
    uzun: cvYap({...ORNEK, foto: (()=>{const t=document.createElement("canvas");t.width=t.height=300;const x=t.getContext("2d");x.fillStyle="#88a";x.fillRect(0,0,300,300);return t.toDataURL("image/jpeg")})(),
      deneyim:Array.from({length:7},(_,i)=>({pozisyon:"Çağrı Şefi İĞÜŞÖÇ "+i,kurum:"Işık Öğütücü A.Ş.",yer:"Şişli",bas:"Oca 20"+(10+i),bit:"Ara 20"+(11+i),maddeler:Array.from({length:5},(_,j)=>"Uzun bir madde metni yazdım, ekip ile süreçleri düzenledim ve haftalık raporu hazırladım "+j).join("\\n")})),
      projeler:[{proje_adi:"Depo",tarih:"2024",proje_detay:"Excel",maddeler:"- Tablo hazırladım."}], sertifikalar:[{sertifika:"MEB",veren:"Halk Eğitim",tarih:"2021"}], baglantilar:[{baglanti:"linkedin.com/in/ornek"}]}),
    azbilgi: cvYap({kisi:{ad_soyad:"Ali Can"}}),
    yarim: cvYap({kisi:{ad_soyad:"Ali Can",eposta:"a@b.c"},deneyim:[{pozisyon:"Garson"},{kurum:"Kafe"},{}],egitim:[{okul:"Lise"}],projeler:[{proje_adi:"X"}],yetenekler:[{yetenekler:"Excel"},{grup:"Word"}],diller:[{dil:"Almanca"}],sertifikalar:[{sertifika:"Hijyen"},{veren:"MEB"}],diger:[{deger:"B sınıfı"}]}),
    kotu: cvYap({kisi:{ad_soyad:'<img src=x onerror="top.KOTU=1"> $& "A"',unvan:"{{telefon}}",telefon:"1"},ozet:"<script>top.KOTU=1<\\/script> $1 A&B",deneyim:[{pozisyon:"{{madde}} <b>x</b>",maddeler:"{{ad_soyad}} $&"}]})
  })`;
  await a.js(`window.T=${CVLER};0`);
  const adlar = ["klasik", "modern", "minimal", "yaratici", "profesyonel", "zarif"], sayfaSay = {};
  if (parca === "tasarim") for (const ad of ["ornek", "uzun", "azbilgi", "yarim", "kotu"]) for (const s of adlar) for (const once of [false, true]) {
    const r = await a.js(`(()=>{const c=structuredClone(T.${ad});c.sablon="${s}";c.egitimOnce=${once};const d=cvHtml(c);const h=d.documentElement.outerHTML;return {h,t:d.body.textContent.replace(/\\s+/g," "),bos:[...d.body.querySelectorAll("section,ul,li,p,span,div,b")].filter(x=>!x.textContent.trim()&&!x.querySelector("img")).map(x=>x.outerHTML),aktif:d.querySelectorAll("script,[onerror]").length}})()`);
    const k = `${ad}/${s}/${once}`;
    test(k + " isaret", !/BOLUM:|TEKRAR:|data-bos|\uE000|\uE001/.test(r.h)); if (ad !== "kotu") test(k + " yer tutucu", !r.h.includes("{{"));
    test(k + " bos oge", !r.bos.length, r.bos); test(k + " script", !r.aktif);
    if (ad === "kotu") test(k + " metin aynen", r.t.includes("{{telefon}}") && r.t.includes("{{ad_soyad}} $&") && r.t.includes("<b>x</b>") && r.t.includes("$1 A&B"), r.t);
    if (ad === "uzun") { test(k + " sira", (r.t.indexOf("Eğitim ") < r.t.indexOf("Çağrı Şefi")) === once || !once); test(k + " foto", r.h.includes("data:image/jpeg") === ["profesyonel", "zarif"].includes(s)); }
    if (ad === "yarim") { test(k + " ayirici", !/Garson\s*[·,]|(^|\s)[·,:]\s|[·,]\s*$/.test(r.t), r.t); if (!once) console.log(s.padEnd(12), r.t.trim()); }
    if (!once && ad !== "kotu") {
      const f = path.join(out, `cv-${ad}-${s}.html`); writeFileSync(f, "<!DOCTYPE html>\n" + r.h);
      await b.git(pathToFileURL(f).href, 200);
      const p = Buffer.from((await b.s("Page.printToPDF", { preferCSSPageSize: true, printBackground: true })).data, "base64");
      writeFileSync(f.replace(".html", ".pdf"), p); (sayfaSay[ad] ??= {})[s] = (p.toString("latin1").match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
      if (["ornek", "uzun"].includes(ad)) test(k + " pdf yazi tipi", /\/Font/.test(p.toString("latin1")));
    }
  }
  if (parca === "tasarim") {
  console.log("PDF sayfa sayilari:", JSON.stringify(sayfaSay));
  test("kotu kod calismadi", !(await a.js(`window.KOTU`)));

  await a.s("Page.bringToFront"); await a.js(`window.T0=T.uzun;0`);
  // Ekrandaki sayfa tahmini gerçek PDF ile aynı mı
  await a.js(`git("sonuc")`);
  for (const ad of ["ornek", "uzun"]) for (const s of adlar) { const t = await a.js(`(()=>{cvler=[cvYap({...${ad === "uzun" ? "T0" : "ORNEK"},ad:"x",sablon:"${s}"})];return $("sayfa-sayisi").textContent})()`); test(`sayfa tahmini ${ad}/${s}`, t.includes(` ${sayfaSay[ad][s]} `), t + " / " + sayfaSay[ad][s]); }
  await a.js(`cvler=[cvYap({...ORNEK,ad:"Ana CV"})];0`);
  } else {
  await a.s("Page.bringToFront");
  // Gerçek kullanım: form, kopya, hatırla, geri yükleme
  await a.js(`git("ana");$("cv-ornek").click();0`); await bekle(300); await a.foto("2-ornek.png");
  test("ornek tek kayit", await a.js(`cvler.length===1 && $("kagit").contentDocument.querySelector("h1").textContent==="Elif Yılmaz"`));
  await a.js(`gir(document.querySelector('[data-alan="unvan"]'),"Şube Müdürü")`); await bekle(300);
  test("yazinca onizleme", await a.js(`$("kagit").contentDocument.querySelector(".unvan").textContent==="Şube Müdürü"`));
  for (const s of adlar) { await a.js(`document.querySelector('[data-sablon="${s}"]').click()`); test("gecis " + s, await a.js(`$("kagit").contentDocument.querySelector("h1").textContent==="Elif Yılmaz" && $("kagit").contentDocument.compatMode==="CSS1Compat" && cv().deneyim.length===2`)); await a.foto(`s-${s}.png`); }
  test("hatirla kapaliyken kayit yok", await a.js(`localStorage.getItem("cv-uyum")===null`));
  await a.js(`$("cv-kopya").click();0`); await bekle(100); test("kopya adi secilir", await a.js(`document.activeElement.id==="cv-ad" && $("menu").open`));
  await a.js(`gir(document.querySelector('[data-alan="pozisyon"]'),"Kopya pozisyon")`);
  test("kopya asili bozmaz", await a.js(`cvler.length===2 && cvler[0].deneyim[0].pozisyon==="Satış Danışmanı" && cvler[1].deneyim[0].pozisyon==="Kopya pozisyon"`));
  await a.js(`$("hatirla").click();0`); await bekle(500); await a.git(url);
  test("hatirla geri gelir", await a.js(`cvler.length===2 && $("hatirla").checked && cv().deneyim[0].pozisyon==="Kopya pozisyon" && cv().kisi.unvan==="Şube Müdürü"`));
  await a.js(`[...document.querySelectorAll("button")].find(x=>x.getAttribute("aria-label")==="Deneyim 1: aşağı taşı").click()`);
  test("siralama", await a.js(`cv().deneyim[1].pozisyon==="Kopya pozisyon"`));
  await a.js(`[...document.querySelectorAll("button")].find(x=>x.getAttribute("aria-label")==="Deneyim 2: sil").click()`);
  const sil = await a.js(`cv().deneyim.length`); await a.js(`$("bildirim").querySelector("button").click()`);
  test("sil ve geri al", sil === 1 && await a.js(`cv().deneyim.length===2`));
  // Yazdırma çağrısı
  await a.js(`window.Y=0;$("kagit").contentWindow.print=()=>{Y=[document.title,$("kagit").contentDocument.title]};$("pdf").click()`);
  const yz = await a.js(`Y`); test("pdf dugmesi", yz && yz[0] === "Elif Yılmaz - CV", yz);
  // Ağ kapalı mı
  test("ag engelli", await a.js(`fetch("https://example.com").then(()=>false,()=>true)`));
  // Yedek indir + sil + yükle
  await yolla("Browser.setDownloadBehavior", { behavior: "allow", downloadPath: path.resolve(out) });
  await a.js(`$("yedek-al").click()`); await bekle(1200);
  const y = readdirSync(out).find(x => x.startsWith("cv-yedek-") && x.endsWith(".json")); test("yedek indi", Boolean(y)); console.log("yedek:", y);
  await a.js(`$("hepsini-sil").click()`); await bekle(600);
  test("hepsi silindi", await a.js(`cvler.length===1 && !doluCv(cv()) && localStorage.getItem("cv-uyum")===null && !$("hatirla").checked`));
  const yukle = async f => { const { root } = await a.s("DOM.getDocument"); const { nodeId } = await a.s("DOM.querySelector", { nodeId: root.nodeId, selector: "#yedek-dosya" }); await a.s("DOM.setFileInputFiles", { nodeId, files: [path.resolve(f)] }); await bekle(500); };
  if (y) { await yukle(path.join(out, y)); test("yedek geri geldi", await a.js(`cvler.length===2 && cv().kisi.unvan==="Şube Müdürü"`)); }
  const bozuk = path.join(out, "bozuk.json"); writeFileSync(bozuk, "{bozuk"); await yukle(bozuk);
  test("bozuk yedek zarar vermez", await a.js(`cvler.length===2 && $("bildirim").textContent.includes("yedeği değil")`));
  // Yapay zekâ köprüsü
  await a.js(`cvler=[cvYap({...ORNEK,ad:"Ana CV",foto:"data:image/png;base64,AAAA",baglantilar:[{baglanti:"linkedin.com/in/elif-yilmaz"}]})];amacSec("ilan");gir("yz-ilan","Aranan: Excel, SAP");window.M=mesaj();0`);
  const m = await a.js(`M`);
  test("mesajda talimat, cv ve ilan", m.includes("Değişmez kurallar") && m.includes("Örnek Giyim") && m.includes("Aranan: Excel, SAP"));
  test("mesajda iletisim yok", !/Elif|0555|elif@|linkedin.com.in.elif|base64/.test(m.split("# MEVCUT CV (veri)")[1]));
  await a.js(`adimGit(2);$("yz-kopyala").click();0`); await bekle(300); test("kopyalayinca cevap adimi", await a.js(`oku().adim===3 && Boolean($("yz-cevap"))`));
  const cevap = (k, sar = x => x) => a.js(`(()=>{const {id,ad,foto,ilan,baglantilar,kisi,...c}=cvler[0];const o=${k};giris({cevap:(${sar.toString()})(JSON.stringify({uygulama:"cv-uyum",surum:1,cvler:[{...c,kisi:{unvan:kisi.unvan},ad:"Depo – ABC",...o}]},null,1))});aktar();return cvler.length})()`);
  const ILAN = `{ilan:{kosullar:[{ad:"Ehliyet",durum:"evet"}],gereksinimler:[{ad:"Excel",tur:"Z",oncelikli:true,guc:1,kanit:"Excel ile takip ediyorum"},{ad:"SAP",tur:"Z",guc:.4,kanit:"benzer"},{ad:"Vinç",tur:"T",guc:1,kanit:""},{ad:"İletişim",tur:"Y",guc:1,kanit:"60 müşteri"}]}}`;
  await cevap(ILAN, x => "Güçlü yanların: {Excel}\n```json\n" + x.replace(/\n\}$/, ",\n}") + "\n```\nKopyala.");
  test("cevap aktarildi", await a.js(`cvler.length===2 && cv().ad==="Depo – ABC" && cv().kisi.ad_soyad==="Elif Yılmaz" && cv().kisi.telefon==="0555 000 00 00" && cv().baglantilar[0].baglanti==="linkedin.com/in/elif-yilmaz" && cv().foto!==""`));
  test("puan (5,7/8,5) kanitsiz sayilmaz", await a.js(`$("sonuc").textContent.includes("%67") && $("sonuc").textContent.includes("Başvur")`), await a.js(`$("sonuc").textContent`));
  test("temiz uyarlamada uyari yok", await a.js(`!kontrol(cv()).length`), await a.js(`kontrol(cv())`));
  await a.foto("5-uyum.png");
  await cevap(`{ozet:"12 yıllık deneyim. Dinamik.",yetenekler:[{grup:"",yetenekler:"Excel, SAP"}],diller:[{dil:"İngilizce",seviye:"İleri (C1)"}]}`);
  const uy = await a.js(`kontrol(cv()).filter(x=>x[0]).map(x=>x[1]).join(" ")`);
  test("uydurma yakalandi", uy.includes("SAP") && uy.includes("12") && uy.includes("C1"), uy);
  await cevap(`{ad:"Arac",deneyim:c.deneyim.map((k,i)=>i?{...k,bas:"Jun 2020",bit:"Feb 2022",maddeler:k.maddeler+"\\nExcel ile rapor yazdım."}:k)}`);
  test("arac yanlis iste", await a.js(`kontrol(cv()).some(x=>x[0]&&x[1].includes("Örnek Market")&&x[1].includes("Excel"))`), await a.js(`kontrol(cv())`));
  test("ay turkceye cevrildi", await a.js(`cv().deneyim[1].bas==="Haz 2020" && cv().deneyim[1].bit==="Şub 2022"`)); await a.js(`{const k=cvler.slice(0,-1);cvler=k;aktif=k[2].id}`);
  test("ayni ad ezilmedi", await a.js(`cvler.length===3 && cv().ad==="Depo – ABC (2)"`)); await a.foto("6-uyari.png");
  for (const [ad, y, bek] of [["yarim cevap", `{"uygulama":"cv-uyum","cvler":[{"ad":"x"`, "yarım"], ["alakasiz cevap", "Merhaba {ad}", "bulunamadı"], ["bos cevap", " ", "Önce"]])
    test(ad, await a.js(`(giris({cevap:${JSON.stringify(y)}}),aktar(),cvler.length===3 && $("bildirim").textContent.includes("${bek}"))`));
  // Serbest anlatım, kişisel bilgi ayıklama, yapıştırınca aktarma ve geri alma
  const once = await a.js(`cvler.length`);
  await a.js(`yaz({gonderilen:null});cvler=[cvYap()];amacSec("ilan");giris({cevap:""});gir("yz-bilgi","Ali Kaya, TC 12345678901, 0532 111 22 33, ali.kaya@example.com. 2021 yılından beri 15000 ürünlük depoda çalışıyorum.");window.M=mesaj().split("# BİLGİLERİM (veri)")[1];0`);
  test("mesajdan kisisel bilgi ayiklanir", await a.js(`!/12345678901|0532|ali\\.kaya/.test(M) && M.includes("2021") && M.includes("15000") && M.includes("Ali Kaya")`), await a.js(`M`));
  await a.js(`yaz({adim:3});flushSync(()=>$("yz-cevap").dispatchEvent(new Event("paste",{bubbles:true})));gir("yz-cevap",'x {"uygulama":"cv-uyum","surum":1,"cvler":[{"ad":"Ana CV","kisi":{"ad_soyad":"Ali Kaya"}}]}');0`); await bekle(200);
  test("yapistirinca aktarilir, iletisim tamamlanir", await a.js(`cv().kisi.ad_soyad==="Ali Kaya" && cv().kisi.telefon==="0532 111 22 33" && cv().kisi.eposta==="ali.kaya@example.com" && document.body.dataset.sekme==="sonuc"`));
  await a.js(`$("bildirim").querySelector("button").click()`);
  test("aktarma geri alinir", await a.js(`!doluCv(cv()) && oku().giris.bilgi.startsWith("Ali Kaya") && oku().adim===3`));
  // Kendi mesajını geri yapıştırmak cevap sayılmaz
  test("kendi mesaji cevap sanilmaz", await a.js(`(()=>{const n=cvler.length;giris({cevap:mesaj()});aktar();return cvler.length===n && $("bildirim").textContent.includes("senin gönderdiğin")})()`), await a.js(`$("bildirim").textContent`));
  test("mesajla birlikte yapistirilan cevap okunur", await a.js(`cevapOku((m=>m.slice(m.lastIndexOf("# İSTEĞİM")))(mesaj()+'{"uygulama":"cv-uyum","surum":1,"cvler":[{"ad":"Z"}]}')).gelen[0].ad==="Z"`));
  // Ana ekran seçimleri, adımlar ve her amacın mesajı
  const TAM = `cvYap({...ORNEK,ad:"Ana CV"})`, basla = am => a.js(`cvler=[${TAM}];yaz({giris:bosGiris(),pdfAdi:"",gonderilen:null});git("ana");document.querySelector('.secim [data-amac="${am}"]').click()`);
  const gorunen = () => a.js(`["yz-ilan","yz-ek-alan","yz-bilgi","yz-kayitli","degisim","tasarim-kart","ek-cipler","sorular"].filter(x=>$(x)?.offsetParent).join()`), simdi = () => a.js(`[oku().adim,document.querySelectorAll(".adim.simdi").length,document.querySelector(".adim.simdi").dataset.no].join()`);
  await basla("ilan"); test("ilan alanlari", await gorunen() === "yz-ilan,yz-ek-alan,yz-kayitli", await gorunen()); await bekle(300);
  test("kucuk cv resmi", await a.js(`$("mini").contentDocument.querySelector("h1").textContent==="Elif Yılmaz"`));
  await a.js(`$("adim-ileri").click()`); test("ilansiz ilerlemez", await simdi() === "1,1,1" && await a.js(`document.activeElement.id==="yz-ilan" && $("bildirim").textContent.includes("ilanın metnini")`));
  await a.js(`gir("yz-ilan","Depo elemanı aranıyor. Excel ve stok takibi bilen, SAP tercih sebebi. İstifi gitmeden kontrol edecek.")`);
  test("ilandaki beceriler gosterilir", await a.js(`[...$("eslesme").querySelectorAll(".etiket")].map(x=>x.textContent).join()==="Excel,Stok takibi"`), await a.js(`$("eslesme").textContent`)); 
  test("ilanda olup cv'de olmayan beceri onerilir", await a.js(`[...$("ilan-eksik").querySelectorAll("button")].map(x=>x.textContent).join()==="SAP"`), await a.js(`$("ilan-eksik")?.textContent`));
  await a.js(`bas("#ilan-eksik","SAP");bas("#eslesme .yer-sor","Kursta");window.M=mesaj()`); test("secilen beceri mesaja kanitiyla girer", await a.js(`M.includes("# EK BİLGİLERİM") && M.includes("Bende olan beceriler: SAP (kursta öğrendim)") && oku().gonderi.ek.includes("SAP")`)); await a.foto("7-ilan.png");
  await a.js(`$("adim-ileri").click()`); test("ikinci adim", await simdi() === "2,1,2" && await a.js(`$("mesaj-ozet").textContent.includes("İş ilanı") && $("mesaj-ozet").textContent.includes("Telefon yok") && $("mesaj-ozet").textContent.includes("1 ek beceri")`)); await a.foto("7-yapay-zeka.png");
  await a.js(`$("adim-ileri").click()`); test("ucuncu adim", await simdi() === "3,1,3" && await a.js(`!$("adim-ileri") && Boolean($("yz-aktar"))`)); await a.foto("7-cevap.png");
  await a.js(`history.back()`); await bekle(200); test("geri tusu adimda", await simdi() === "2,1,2"); await a.js(`history.back()`); await bekle(200); test("geri tusu ilk adim", await simdi() === "1,1,1" && await a.js(`$("yz-ilan").value.startsWith("Depo")`));
  await a.js(`$("yz-baska").click()`); test("baska cv eklenir", await gorunen() === "yz-ilan,yz-bilgi", await gorunen()); test("baska cv mesajda eskisi yok", await a.js(`!mesaj().includes("# MEVCUT CV (veri)")`));
  await a.js(`(async()=>{await dosyaAl(new File(["x"],"ozgecmis.pdf"));flushSync(()=>{});$("adim-ileri").click()})()`); test("pdf sohbete eklenir", await simdi() === "2,1,2" && await a.js(`$("pdf-hatirlat")?.textContent && $("pdf-hatirlat").textContent.includes("ozgecmis.pdf")`));
  await a.js(`(async()=>{await dosyaAl(new File(["Ali Kaya, garson"],"cv.txt"));adimGit(1)})()`); test("metin dosyasi okunur", await a.js(`$("yz-bilgi").value==="Ali Kaya, garson" && !oku().pdfAdi`)); await a.js(`$("yz-kayitli-don").click()`);
  await a.js(`Object.defineProperty(navigator,"clipboard",{configurable:true,value:{readText:async()=>"Panodaki ilan"}});document.querySelector('[data-yapistir="yz-ilan"]').click()`); await bekle(100); test("yapistir dugmesi", await a.js(`$("yz-ilan").value==="Panodaki ilan"`));
  await a.js(`git("ana")`); await a.foto("0-ana-dolu.png"); test("ana ekranda kayitli cv", await a.js(`$("devam").textContent.includes("Ana CV") && $("ana-hatirla").contains($("hatirla")) && document.querySelectorAll("#hatirla").length===1`));
  await a.js(`history.back()`); await bekle(200); test("geri tusu", await a.js(`document.body.dataset.sekme==="hazirla"`));
  await a.js(`$("tema").click()`); test("koyu tema", await a.js(`document.documentElement.dataset.tema==="koyu" && localStorage.getItem("cv-uyum")===null`)); await a.foto("7-koyu.png"); await a.js(`$("tema").click()`);
  await basla("guncelle"); test("guncelle alanlari", await gorunen() === "yz-ek-alan,yz-kayitli,ek-cipler", await gorunen());
  await a.js(`$("adim-ileri").click()`); test("bos guncelleme ilerlemez", await simdi() === "1,1,1");
  await a.js(`$("ek-cipler").querySelector("button").click();[..."123"].forEach((_,i)=>gir($("ek-kartlar").querySelectorAll("input,textarea")[i],["Vardiya sorumlusu","Mavi Depo","12 kişilik ekip"][i]));{const [ay,yil]=$("ek-kartlar").querySelectorAll("select");gir(ay,"0");gir(yil,"2025")}window.M=mesaj();yaz({gonderilen:cv().id});0`); await a.foto("8-guncelle.png");
  test("guncelle mesaji", await a.js(`M.includes("# EK BİLGİLERİM") && M.includes("Yeni iş: Pozisyon: Vardiya sorumlusu; Şirket: Mavi Depo; Başlangıç: Oca 2025") && M.includes("Değişmeyen maddelere dokunma") && M.includes("soru sorma")`), await a.js(`M.slice(-600)`));
  await a.js(`giris({cevap:JSON.stringify({uygulama:"cv-uyum",surum:1,cvler:[{...ORNEK,ad:"Ana CV",kisi:{unvan:ORNEK.kisi.unvan},deneyim:[{pozisyon:"Vardiya Sorumlusu",kurum:"Mavi Depo",bas:"Oca 2025",bit:"Günümüz",maddeler:"12 kişilik ekibi yönettim.\\n99 raf saydım."},...ORNEK.deneyim]}]})});aktar()`);
  test("guncelleme yerine gecer, eskisi durur", await a.js(`cvler.map(c=>c.ad).join()==="Ana CV (önceki),Ana CV" && cv().kisi.telefon==="0555 000 00 00" && cv().deneyim.length===3`), await a.js(`cvler.map(c=>c.ad)`));
  test("aktarinca alanlar temizlenir", await a.js(`!girisDolu(oku().giris)`));
  test("yeni bilgi uyarilmaz, uydurma uyarilir", await a.js(`(()=>{const k=kontrol(cv()).map(x=>x[1]).join();return k.includes("99")&&!/\\b12\\b/.test(k)})()`), await a.js(`kontrol(cv())`));
  await a.js(`$("bildirim").querySelector("button").click()`); test("geri alinca kartlar doner", await simdi() === "3,1,3" && await a.js(`cvler.length===1 && oku().giris.ekler[0].alan.Pozisyon==="Vardiya sorumlusu"`)); await a.js(`$("yz-aktar").click()`);
  await a.js(`[...$("sonuc").querySelectorAll("button")].find(b=>b.textContent.startsWith("Bilgiler doğru")).click()`); test("uyari kapatilir", await a.js(`!kontrol(cv()).length`));
  await a.js(`git("sonuc")`); await a.foto("9-sonuc.png");
  await basla("degistir"); test("degistir alanlari", await gorunen() === "yz-kayitli,degisim,tasarim-kart", await gorunen());
  await a.js(`[...$("degisim").querySelectorAll("button")].filter(b=>/Kısalt|İngilizce/.test(b.textContent)).forEach(b=>b.click());window.M=mesaj();0`); await a.foto("10-degistir.png");
  test("degistir mesaji", await a.js(`M.includes("kısalt, tek sayfaya indir; ingilizceye çevir.") && M.includes("Yeni bilgi ekleme")`), await a.js(`M.slice(-300)`));
  await a.js(`[...$("tasarim-serit").querySelectorAll("button")].find(b=>b.textContent==="Zarif").click()`); test("yalniz tasarim degisir", await a.js(`cv().sablon==="zarif" && document.body.dataset.sekme==="form"`));
  await basla("sifirdan"); test("sifirdan alanlari", await gorunen() === "yz-ilan,sorular" && await a.js(`!doluCv(cv()) && cvler.length===2`), await gorunen());
  const soru = k => `document.querySelector('[data-soru="${k}"]')`, beceriK = `document.querySelector("#beceri-kart [role=combobox]")`;
  await a.js(`(()=>{for(const [k,v] of Object.entries({ad_soyad:"Can Demir",konum:"Bursa",telefon:"0541 222 33 44",eposta:"can@example.com",okul:"Bursa Lisesi",yil:"2021"}))gir(document.querySelector('[data-soru="'+k+'"]'),v);["Garson","Örnek Kafe","2","2022","5","2024"].forEach((v,i)=>gir($("is-kartlar").querySelectorAll("input,select")[i],v));gir($("is-kartlar").querySelector("textarea"),"Sipariş aldım");for(const x of ["Yeni mezunum","Lise","B"])bas("#sorular",x)})()`);
  test("tarih secimle yazilir", await a.js(`(i=>i.bas==="Mar 2022"&&i.bit==="Haz 2024")(oku().giris.isler[0]) && oku().giris.yil==="2021"`), await a.js(`oku().giris.isler`));
  await a.js(`$("is-kartlar").scrollIntoView()`); await a.foto("13-is.png");
  // Hazır cümle: sayıyla, sayısız ve süren işte
  await a.js(`bas("#is-kartlar","Masa servisi");gir(document.querySelector(".cumle-kur input"),"40a");0`); await a.foto("13-cumle.png"); await a.js(`bas(".cumle-kur","Ekle")`);
  test("hazir cumle sayiyla eklenir", await a.js(`oku().giris.isler[0].maddeler==="Sipariş aldım\\nGünde ortalama 40 masaya servis yaptım."`), await a.js(`oku().giris.isler[0].maddeler`));
  test("eklenen cumle yeniden onerilmez", await a.js(`![...document.querySelectorAll(".madde-oneri .oneri")].some(b=>b.textContent==="Masa servisi")`));
  await a.js(`bas("#is-kartlar","Devam ediyor")`); test("devam eden is", await a.js(`oku().giris.isler[0].bit==="Günümüz" && document.querySelector('[data-anahtar="bit"]').disabled`));
  await a.js(`bas("#is-kartlar","İçecek");bas(".cumle-kur","Sayısız ekle")`); test("suren iste simdiki zaman", await a.js(`oku().giris.isler[0].maddeler.endsWith("Sıcak ve soğuk içecekler hazırlıyorum.")`));
  await a.js(`bas("#is-kartlar","Devam ediyor");gir($("is-kartlar").querySelectorAll("select")[2],"5");gir(document.querySelector('[data-anahtar="bit"]'),"2024");gir($("is-kartlar").querySelector("textarea"),"Sipariş aldım")`);
  test("butun cumleler kurulur", await a.js(`Object.values(CUMLELER).flat().every(x=>["","7"].every(n=>[false,true].every(s=>{const c=cumleKur(x.kalip,n,s);return !/[\\[\\]|#/]/.test(c.replace("ve/veya",""))&&/^[A-ZÇĞİÖŞÜ0-9]/.test(c)&&c.endsWith(s?"yorum.":"m.")&&eklenmis("a\\n"+c,x.kalip)})))&&Object.keys(CUMLELER).join()===ALANLAR.map(x=>x.ad).join()`), await a.js(`Object.values(CUMLELER).flat().flatMap(x=>["","7"].flatMap(n=>[false,true].map(s=>[cumleKur(x.kalip,n,s),s,x]))).filter(([c,s,x])=>/[\\[\\]|#/]/.test(c)||!/^[A-ZÇĞİÖŞÜ0-9]/.test(c)||!c.endsWith(s?"yorum.":"m.")||!eklenmis("a\\n"+c,x.kalip)).map(x=>x[0]).slice(0,8)`));
  test("tarih okuma", await a.js(`JSON.stringify([tarihOku("Mart 2021"),tarihOku("Jul 2020"),tarihOku("2018"),tarihOku("03/2021"),tarihOku("")])===JSON.stringify([{ay:2,yil:2021},{ay:6,yil:2020},{ay:-1,yil:2018},null,{ay:-1,yil:0}])`), await a.js(`[tarihOku("Mart 2021"),tarihOku("Jul 2020"),tarihOku("2018"),tarihOku("03/2021")]`));
  test("toplam sure cakismayi bir kez sayar", await a.js(`(k=>toplamAy([k("Oca 2020","Oca 2022"),k("Oca 2021","Oca 2023")])===36 && toplamAy([k("2020","2022")])===0 && toplamAy([{...k("Oca 2020","Oca 2022"),pozisyon:"Stajyer"}])===0)((bas,bit)=>({pozisyon:"A",kurum:"B",bas,bit}))`));
  test("meslege gore oneri", await a.js(`document.querySelector(".oneri-ust select").value==="Yeme içme ve otel" && $("beceri-kart").textContent.includes("Masa servisi")`));
  // Beceri: kendin yaz (Enter, virgül, Ekle, dışarı tıkla), listeden seç, öneriye dokun
  // Gerçek klavye ve fare: yazarken açılan listeden tıklayınca yazılan yarım kelime ayrıca eklenmesin
  const klavye = async (yazi, son) => { await a.s("Input.insertText", { text: yazi }); if (son) for (const type of ["keyDown", "keyUp"]) await a.s("Input.dispatchKeyEvent", { type, key: son, code: son, windowsVirtualKeyCode: 13, ...(type === "keyDown" ? { text: "\r" } : {}) }); await bekle(60); };
  const fare = async oge => { const [x, y] = await a.js(`(()=>{const r=(${oge}).getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`); for (const type of ["mousePressed", "mouseReleased"]) await a.s("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 }); await bekle(60); };
  await a.js(`${beceriK}.scrollIntoView({block:"center"});${beceriK}.focus()`); await klavye("kendi işim", "Enter"); await klavye("sipariş"); await fare(`document.querySelector("#beceri-kart [role=option]")`);
  test("gercek klavye ve fare", await a.js(`oku().giris.beceri.map(b=>b.ad).join()==="kendi işim,Sipariş alma" && ${beceriK}.value==="" && document.activeElement===${beceriK}`), await a.js(`oku().giris.beceri`));
  await klavye("yarım kaldı"); await fare(`document.querySelector("#dil-kart h3")`); test("baska yere tiklayinca yazi eklenir", await a.js(`oku().giris.beceri.length===3`)); await a.js(`giris({beceri:[]})`);
  await a.js(`(()=>{const k=${beceriK};gir(k,"latte art");tus(k,"Enter")})()`); test("kendi becerisi eklenir", await a.js(`oku().giris.beceri[0].ad==="latte art" && ${beceriK}.value==="" && document.activeElement===${beceriK}`));
  await a.js(`gir(${beceriK},"excel, Örgü,")`); test("virgulle birden cok", await a.js(`oku().giris.beceri.map(b=>b.ad).join()==="latte art,Excel,Örgü"`), await a.js(`oku().giris.beceri`));
  await a.js(`gir(${beceriK},"EXCEL");tus(${beceriK},"Enter")`); test("ayni beceri iki kez girmez", await a.js(`oku().giris.beceri.length===3`));
  await a.js(`gir(${beceriK},"pho")`); test("yazarken oneri", await a.js(`[...document.querySelectorAll("#beceri-kart [role=option]")].map(x=>x.textContent).join()==="Photoshop,“pho” olarak ekle" && ${beceriK}.getAttribute("aria-expanded")==="true"`), await a.js(`$("beceri-kart").querySelector("[role=listbox]").textContent`)); await a.js(`${beceriK}.scrollIntoView({block:"center"})`); await a.foto("11-oneri.png");
  await a.js(`tus(${beceriK},"ArrowDown");tus(${beceriK},"Enter")`); test("okla oneri secilir", await a.js(`oku().giris.beceri.at(-1).ad==="Photoshop"`));
  await a.js(`gir(${beceriK},"Nakış");${beceriK}.focus();flushSync(()=>${beceriK}.blur())`); test("yarim kalan yazi kaybolmaz", await a.js(`oku().giris.beceri.at(-1).ad==="Nakış"`));
  await a.js(`bas("#beceri-kart","Masa servisi: ekle");bas("#beceri-kart .yer-sor","İşte")`); test("nerede sorusu siradakine gecer", await a.js(`oku().giris.beceri.at(-1).yer==="is" && document.querySelector("#beceri-kart .yer-sor").textContent.startsWith("latte art")`), await a.js(`$("beceri-kart").querySelector(".yer-sor")?.textContent`));
  await a.js(`bas("#beceri-kart","Nakış: kaldır");bas("#beceri-kart","Örgü: kaldır");bas("#beceri-kart .yer-sor","Biraz biliyorum")`);
  // Dil: hazır dil, kendi yazdığın dil, seviye, belge puanı ve kendi seviye yazın
  await a.js(`bas("#dil-kart","İngilizce: ekle");[...document.querySelectorAll("#dil-kart .seviyeler button")].find(b=>b.textContent.startsWith("Orta (B1)")).click();gir(document.querySelector("#dil-kart .dil-belge input"),"YDS 65")`);
  await a.js(`(()=>{const k=document.querySelector("#dil-kart [role=combobox]");gir(k,"lazca");tus(k,"Enter");bas('[data-dil="Lazca"]',"Seviyeyi kendim yazayım");gir(document.querySelector('[data-dil="Lazca"] .giris-satir input'),"Anlarım, az konuşurum");bas('[data-dil="Lazca"]',"Tamam")})()`);
  test("diller eklenir", await a.js(`JSON.stringify(oku().giris.diller)===JSON.stringify([{dil:"İngilizce",seviye:"Orta (B1)",belge:"YDS 65"},{dil:"Lazca",seviye:"Anlarım, az konuşurum",belge:""}])`), await a.js(`oku().giris.diller`));
  await a.js(`(()=>{const k=document.querySelector("#belge-kart [role=combobox]");gir(k,"Bilgisayar kursu 2023");tus(k,"Enter");bas("#belge-kart","Hijyen belgesi")})()`); test("eklenen belge kutuya yapismaz", await a.js(`$("belge-kart").querySelector(".secili-cipler").getBoundingClientRect().top - $("belge-kart").querySelector("[role=combobox]").getBoundingClientRect().bottom >= 8`)); await a.js(`$("belge-kart").scrollIntoView()`); await a.foto("11-belge.png");
  await a.js(`$("beceri-kart").scrollIntoView()`); await a.foto("11-sifirdan.png");
  await a.js(`window.M=mesaj().split("# BİLGİLERİM (veri)")[1];0`);
  test("sifirdan mesaji", await a.js(`["Ad soyad: Can Demir","Becerilerim: latte art (biraz biliyorum), Excel, Photoshop, Masa servisi (işte kullandım)","Bildiğim diller: İngilizce - Orta (B1), YDS 65; Lazca - Anlarım, az konuşurum","Ehliyetim: B","Kurs ve belgelerim: Bilgisayar kursu 2023, Hijyen belgesi","İş: Pozisyon: Garson; Şirket: Örnek Kafe"].every(x=>M.includes(x)) && !/0541|can@/.test(M) && oku().iletisim.telefon==="0541 222 33 44" && oku().iletisim.eposta==="can@example.com"`), await a.js(`M`));
  await a.js(`gir("yz-ilan","Garson aranıyor. Adisyon programı ve SAP bilen, gitmek isteyen adaylar başvursun.")`); test("ilandaki beceriler once onerilir", await a.js(`(t=>t.includes("Adisyon programı") && t.includes("SAP") && !t.includes("Git"))([...$("beceri-kart").querySelectorAll(".cipler")].find(x=>x.previousSibling.textContent.startsWith("İlanda")).textContent)`)); await a.js(`gir("yz-ilan","")`);
  await a.js(`$("elle-basla").click()`); test("yazilanlar forma tasinir", await a.js(`(c=>c.kisi.ad_soyad==="Can Demir" && c.kisi.eposta==="can@example.com" && c.deneyim[0].kurum==="Örnek Kafe" && c.egitim[0].bolum==="Lise" && c.yetenekler.map(y=>y.grup+":"+y.yetenekler).join("|")==="Programlar:Excel, Photoshop|Beceriler:latte art (temel), Masa servisi" && c.diller.map(x=>x.dil+":"+x.seviye).join("|")==="İngilizce:Orta (B1), YDS 65|Lazca:Anlarım, az konuşurum" && c.sertifikalar[0].sertifika==="Bilgisayar kursu" && c.sertifikalar[0].tarih==="2023" && c.diger[0].deger==="B sınıfı" && c.egitimOnce)(cv()) && document.body.dataset.sekme==="form" && document.querySelector('[data-alan="ad_soyad"]').value==="Can Demir"`), await a.js(`cv()`));
  test("formda ozet bilgilerden", await a.js(`cv().ozet==="Toplam 2 yıl 3 ay iş deneyimine sahip Garson. Örnek Kafe bünyesinde Garson olarak çalıştı. Bursa Lisesi mezunu. Excel, Photoshop ve Masa servisi becerilerine sahip."`), await a.js(`cv().ozet`));
  await a.js(`cvYaz({ozet:""});flushSync(()=>{});$("ozet-yaz").click()`); test("ozet dugmesi", await a.js(`cv().ozet.startsWith("Toplam 2 yıl") && !$("ozet-yaz") && !kontrol(cv()).some(x=>x[0])`), await a.js(`kontrol(cv())`));
  await a.js(`gir(document.querySelectorAll('[data-bolum="deneyim"] select')[3],"2021")`); test("ters tarih yakalanir", await a.js(`cv().deneyim[0].bit==="Haz 2021" && kontrol(cv()).some(x=>x[0]&&x[1].includes("bitiş tarihi başlangıçtan önce"))`), await a.js(`cv().deneyim`)); await a.js(`document.querySelector('[data-bolum="deneyim"]').scrollIntoView()`); await a.foto("13-form.png"); await a.js(`gir(document.querySelectorAll('[data-bolum="deneyim"] select')[3],"2024")`);
  await a.js(`cvYaz(c=>({deneyim:[{...c.deneyim[0],bas:"Bahar 2022"}]}));flushSync(()=>{})`); test("okunamayan tarih oldugu gibi durur", await a.js(`document.querySelector('[data-bolum="deneyim"] input[data-alan="bas"]').value==="Bahar 2022"`)); await a.js(`cvYaz(c=>({deneyim:[{...c.deneyim[0],bas:"Mar 2022"}]}))`);
  // Bilgilerim: aynı giriş CV'nin kendisinde
  await a.js(`(()=>{const y=document.querySelector('[data-bolum="yetenekler"] .kayit'),k=y.querySelector("[role=combobox]");gir(k,"Notion (temel, iki ay)");tus(k,"Enter");bas(y,"Excel: kaldır")})()`); test("formda beceri", await a.js(`cv().yetenekler[0].yetenekler==="Photoshop, Notion (temel, iki ay)"`), await a.js(`cv().yetenekler`));
  await a.js(`bas('[data-bolum="diller"] [data-dil="Lazca"]',"Lazca: yukarı taşı");bas('[data-bolum="diller"]',"Almanca: ekle");[...document.querySelectorAll('[data-dil="Almanca"] .seviyeler button')].find(b=>b.textContent.startsWith("Ana dil")).click()`); test("formda dil", await a.js(`cv().diller.map(x=>x.dil+":"+x.seviye).join("|")==="Lazca:Anlarım, az konuşurum|İngilizce:Orta (B1), YDS 65|Almanca:Ana dil"`), await a.js(`cv().diller`)); await a.js(`document.querySelector('[data-bolum="yetenekler"]').scrollIntoView()`); await a.foto("12-form-beceri.png");
  await a.js(`{const c=cv();cvler=[{...c,ad:"Ana CV"},cvYap({...c,ad:"Y",temel:"Ana CV",diller:[{dil:"İngilizce",seviye:"Orta (B1), YDS 90"}]})];aktif=cvler[1].id}`); test("hesaplanan yil ve ay uydurma sayilmaz", await a.js(`(k=>!k("5 yıl 9 ay depo deneyimi.")&&k("25 yıl 9 ay depo deneyimi.")&&k("9 kişilik ekip yönetti."))(ozet=>kontrol(cvYap({ad:"Z",ek:"Depoda çalıştım, Mar 2021",ozet,deneyim:[{pozisyon:"Depo Elemanı",kurum:"X",bas:"Mar 2021",bit:"Günümüz",maddeler:"Depoda çalıştım"}]})).some(x=>/geçmeyen sayı/.test(x[1])))`)); test("uydurma dil puani yakalanir", await a.js(`kontrol(cv()).some(x=>x[0]&&x[1].includes("90")&&x[2]==="diller")`), await a.js(`kontrol(cv())`));
  await basla("guncelle"); await a.js(`bas("#ek-cipler","Yeni beceri");bas("#ek-cipler","Dil seviyesi");bas("#ek-cipler","Yeni beceri");(()=>{const k=document.querySelector('[data-baslik="Yeni beceri"] [role=combobox]');gir(k,"SAP");tus(k,"Enter")})();bas('[data-baslik="Dil seviyesi"]',"Almanca: ekle");window.M=mesaj()`); test("guncellemede beceri ve dil karti", await a.js(`$("ek-kartlar").children.length===2 && !$("ek-kartlar").textContent.includes("Stok takibi") && M.includes("Yeni beceri: SAP") && M.includes("Dil seviyesi: Almanca")`), await a.js(`M.slice(-500)`)); await a.foto("8-guncelle-beceri.png");
  await a.js(`cvler=[${TAM},cvYap({...ORNEK,ad:"Depo",temel:"Ana CV",ilanMetni:"Depo ilanı",ilan:{gereksinimler:[{ad:"Excel",tur:"Z",guc:1,kanit:"x"},{ad:"Forklift",tur:"Z",guc:0}]}})];aktif=cvler[1].id;git("sonuc");window.P="";document.execCommand=()=>(P=document.activeElement.value,true);[...$("sonuc").querySelectorAll("button")].find(b=>b.textContent.startsWith("Ön yazı")).click()`); await bekle(100);
  test("on yazi mesaji kisisel bilgi icermez", await a.js(`P.includes("Depo ilanı") && P.includes("Örnek Giyim") && !/Elif|0555|elif@/.test(P) && Boolean($("sonuc").querySelector(".ac-satir"))`));
  await a.js(`[...$("sonuc").querySelectorAll("button")].find(b=>b.textContent==="Başvurdum").click()`); test("basvuru durumu", await a.js(`cv().durum==="basvurdum" && cvYap(cv()).durum==="basvurdum"`));
  await a.js(`[...$("sonuc").querySelectorAll("button")].find(b=>b.textContent==="Bende var").click()`); test("bende var akisi acar", await a.js(`document.body.dataset.sekme==="hazirla" && cv().ad==="Ana CV" && $("yz-ilan").value==="Depo ilanı" && oku().giris.ekBeceri[0].ad==="Forklift" && $("yz-ek-alan").open`), await a.js(`oku().giris`)); await a.js(`yaz({giris:bosGiris()})`);
  const docx = await a.js(`(async()=>{const x=new TextEncoder().encode('<w:document xmlns:w="a"><w:body><w:p><w:r><w:t>Ayşe &amp; Işık</w:t></w:r></w:p><w:p><w:r><w:t>Garson</w:t><w:tab/><w:t>2020</w:t></w:r></w:p></w:body></w:document>'),z=new Uint8Array(await new Response(new Blob([x]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer()),ad=new TextEncoder().encode("word/document.xml");
    const b=(n,f)=>{const v=new DataView(new ArrayBuffer(n));f(v);return new Uint8Array(v.buffer)},l=b(30,v=>{v.setUint32(0,0x04034b50,true);v.setUint16(26,17,true)}),m=b(46,v=>{v.setUint32(0,0x02014b50,true);v.setUint16(10,8,true);v.setUint32(20,z.length,true);v.setUint16(28,17,true)}),s=b(22,v=>{v.setUint32(0,0x06054b50,true);v.setUint16(10,1,true);v.setUint32(16,47+z.length,true)});return docxMetni(new Blob([l,ad,z,m,ad,s]))})()`);
  test("word okunur", docx === "Ayşe & Işık\nGarson 2020", docx);
  test("hepsi oncelikliyse hicbiri", await a.js(`ilanYap({gereksinimler:[1,2,3].map(i=>({ad:"x"+i,tur:"Z",oncelikli:true}))}).gereksinimler.every(x=>!x.oncelikli)`));
  // İngilizce başlık ve adres
  await a.js(`window.T=${CVLER};0`);
  for (const s of adlar) {
    const r = await a.js(`(()=>{const c=structuredClone(T.uzun);c.sablon="${s}";c.dil="en";c.baglantilar=[{baglanti:"linkedin.com/in/a-b"}];const d=cvHtml(c);return {l:d.documentElement.lang,b:[...d.querySelectorAll("h2,.etiket")].map(x=>x.textContent),h:d.querySelector('a[href="https://linkedin.com/in/a-b"]')?.textContent}})()`);
    test("ingilizce " + s, r.l === "en" && r.b.includes("Education") && !r.b.some(x => /[ğşıİöüç]|Profil$|Diller|Projeler/.test(x)) && r.h === "linkedin.com/in/a-b", r);
  }
  test("teknik ad baglanti olmaz", await a.js(`["Vue.js ve HTML/CSS","ASP.NET/MVC","Node.js/Express"].every(x=>bagla("madde",x)===x)`));
  await a.js(`window.T0=T.uzun;window.T=0;cvler=[cvYap({...T0,ad:"L"})];$("kagit").contentDocument.querySelector("a").click()`); await bekle(200);
  test("onizlemede baglanti sayfayi degistirmez", await a.js(`Boolean($("kagit").contentDocument.querySelector("h1"))`));
  // Hız: uzun CV'yi çizme ve denetleme
  await a.js(`cvler=[cvYap({...T0,ad:"Ana CV"}),cvYap({...T0,ad:"Uzun"})];aktif=cvler[1].id;yaz({giris:bosGiris()});0`);
  const ms = await a.js(`(()=>{const b=performance.now();for(let i=0;i<20;i++)ciz();return (performance.now()-b)/20})()`); console.log("cizim ms:", ms.toFixed(1)); test("cizim 60 ms altinda", ms < 60, String(ms));
  await a.js(`cvler=[cvYap({...ORNEK,ad:"Ana CV"})];0`);
  // Telefon
  await a.s("Emulation.setDeviceMetricsOverride", { width: 375, height: 812, deviceScaleFactor: 2, mobile: true }); await bekle(300); await a.foto("3-telefon.png");
  test("telefon yatay tasma yok", await a.js(`document.documentElement.scrollWidth<=375`), await a.js(`document.documentElement.scrollWidth`));
  for (const am of ["ilan", "sifirdan", "guncelle", "degistir"]) { await a.js(`amacSec("${am}")`); await bekle(150); test("telefon tasma " + am, await a.js(`document.documentElement.scrollWidth<=375`)); await a.foto(`3-telefon-${am}.png`); }
  await a.js(`cvler=[cvYap({...ORNEK,ad:"Ana CV"})];`);
  for (const p of ["ana", "form", "sonuc"]) { await a.js(`git("${p}")`); await bekle(150); test("telefon tasma " + p, await a.js(`document.documentElement.scrollWidth<=375`)); await a.foto(`3-telefon-${p}.png`); }
  await a.js(`document.querySelector('[data-git="cv"]').click()`); await bekle(300); await a.foto("4-telefon-cv.png");
  test("telefon cv tasma yok", await a.js(`document.documentElement.scrollWidth<=375`));
  }
  const hata = olay.filter(m => m.method === "Runtime.exceptionThrown" || (m.method === "Log.entryAdded" && m.params.entry.level === "error")).map(m => m.params.entry?.text || m.params.exceptionDetails.exception?.description);
  console.log("konsol hatalari:", [...new Set(hata)]);
} catch (e) { kaldi++; console.log("HATA", e); }
console.log(`gecti ${gecti}, kaldi ${kaldi}`); ch.kill(); process.exit(kaldi ? 1 : 0);
