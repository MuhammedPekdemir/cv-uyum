// Dosya, fotoğraf ve pano işleri
// Word dosyası bir zip'tir; içindeki word/document.xml tarayıcının kendi açıcısıyla okunur
export async function docxMetni(dosya) {
  const b = new Uint8Array(await dosya.arrayBuffer()), v = new DataView(b.buffer);
  let e = b.length - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
  for (let i = v.getUint16(e + 10, true), o = v.getUint32(e + 16, true); i--; o += 46 + v.getUint16(o + 28, true) + v.getUint16(o + 30, true) + v.getUint16(o + 32, true)) {
    if (new TextDecoder().decode(b.subarray(o + 46, o + 46 + v.getUint16(o + 28, true))) !== "word/document.xml") continue;
    const y = v.getUint32(o + 42, true), bas = y + 30 + v.getUint16(y + 26, true) + v.getUint16(y + 28, true), veri = new Blob([b.subarray(bas, bas + v.getUint32(o + 20, true))]);
    const xml = await new Response(v.getUint16(o + 10, true) === 8 ? veri.stream().pipeThrough(new DecompressionStream("deflate-raw")) : veri).text();
    const d = new DOMParser().parseFromString(xml.replace(/<mc:Fallback[\s\S]*?<\/mc:Fallback>/g, "").replace(/<w:(tab|br|cr)\b[^>]*\/>/g, (_, t) => `<w:t>${t === "tab" ? " " : "\n"}</w:t>`), "text/xml");
    return [...d.getElementsByTagName("w:p")].filter(p => !p.getElementsByTagName("w:p").length).map(p => [...p.getElementsByTagName("w:t")].map(t => t.textContent).join("")).join("\n");
  }
  throw new Error("belge yok");
}

export function fotoKucult(dosya) {
  return new Promise((tamam, hata) => {
    const adres = URL.createObjectURL(dosya), r = new Image();
    r.onerror = () => { URL.revokeObjectURL(adres); hata(); };
    r.onload = () => {
      const o = Math.min(1, 600 / Math.max(r.width, r.height)), t = document.createElement("canvas");
      t.width = Math.max(1, Math.round(r.width * o)); t.height = Math.max(1, Math.round(r.height * o));
      const b = t.getContext("2d"); b.fillStyle = "#fff"; b.fillRect(0, 0, t.width, t.height); b.drawImage(r, 0, 0, t.width, t.height);
      URL.revokeObjectURL(adres); tamam(t.toDataURL("image/jpeg", .88));
    };
    r.src = adres;
  });
}

export async function kopyala(yazi) {
  const t = Object.assign(document.createElement("textarea"), { value: yazi, readOnly: true }); t.style.cssText = "position:fixed;opacity:0"; document.body.append(t); t.select();
  let oldu = false; try { oldu = document.execCommand("copy"); } catch {}
  t.remove(); if (oldu) return true;
  try { await navigator.clipboard.writeText(yazi); return true; } catch { return false; }
}

export const dosyaAdi = s => s.trim().replace(/[\\/:*?"<>|\s]+/g, "-").slice(0, 60);
