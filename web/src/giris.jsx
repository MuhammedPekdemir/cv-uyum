import * as yaziA from "./yazi.js";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { ANAHTAR, kayitOku, yaz } from "./durum.js";
import { Uygulama } from "./bilesenler/Uygulama.jsx";
import * as durum from "./durum.js";
import * as veri from "./veri.js";
import * as puan from "./puan.js";
import * as sablon from "./sablon.js";
import * as mesaj from "./mesaj.js";
import * as beceri from "./beceri.js";
import * as dosya from "./dosya.js";

let tema = ""; try { tema = localStorage.getItem(ANAHTAR + "-tema"); } catch {}
yaz({ tema: tema === "koyu" ? "koyu" : "acik", hatirla: kayitOku() });
const kok = createRoot(document.getElementById("kok"));
flushSync(() => kok.render(<Uygulama />));
globalThis.cvUyum = { ...veri, ...puan, ...sablon, ...mesaj, ...beceri, ...yaziA, ...dosya, ...durum, flushSync }; // yalnızca web/test.mjs kullanır
