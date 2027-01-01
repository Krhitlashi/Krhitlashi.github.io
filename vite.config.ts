import { defineConfig, type Plugin } from "vite";
import { resolve, relative, dirname, join, isAbsolute, extname } from "path";
import { readdirSync, copyFileSync, mkdirSync, existsSync, readFileSync } from "fs";
import { fileURLToPath } from "url";
import * as XLSX from "xlsx";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ⟪ ſɭw ʃᴜ 📃 ⟫
// j͑ʃ'ɔ ſȷᴜͷ̗ ʌ .gitignore ⟅
// j͑ʃɹ ɭʃɜ }ʃᴜ ʌ ſɭw ʃᴜ ⟅
function s2tonaKuba(): { s2tonaCa1ara: Set<string>; s2tonaXaqadi: boolean } {
  const s2tonaCa1ara = new Set<string>();
  let s2tonaXaqadi = false;
  try {
    const s2tonaKef = readFileSync(join(__dirname, ".gitignore"), "utf8");
    for ( const kef of s2tonaKef.split(/\r?\n/) ) {
      const kefKnak2fe = kef.trim();
      if ( !kefKnak2fe || kefKnak2fe.startsWith("#") ) continue;
      if ( kefKnak2fe === ".*/" ) {
        s2tonaXaqadi = true;
        continue;
      }
      const kefXema = kefKnak2fe.replace(/\/$/, "").replace(/^\//, "");
      if ( kefXema.includes("*") || kefXema.includes("?") || kefXema.includes("/") ) continue;
      s2tonaCa1ara.add(kefXema);
    }
  } catch {
    // ſ͕ɭw }ʃɹ ʌ ſɭw ʃᴜ ⟅
  }
  s2tonaCa1ara.add(".git");
  return { s2tonaCa1ara, s2tonaXaqadi };
}
const { s2tonaCa1ara, s2tonaXaqadi } = s2tonaKuba();
const S2TONA_XAP2SU = new Set([ "dist", "node_modules", ".git" ]);
function s2tonaHat(cakavop2: string): boolean {
  return S2TONA_XAP2SU.has(cakavop2) || s2tonaCa1ara.has(cakavop2) || ( s2tonaXaqadi && cakavop2.startsWith(".") );
}
function b6n2baCaqavop2Ca1ara(kuba: string, k21eCakavop2: Record<string, string> = {}) {
  const ca1ara = readdirSync(kuba, { withFileTypes: true });

  ca1ara.forEach(( eskek ) => {
    const cakavop2K6h6 = resolve(kuba, eskek.name);
    if ( eskek.isDirectory() ) {
      if ( !s2tonaHat(eskek.name) ) {
        b6n2baCaqavop2Ca1ara(cakavop2K6h6, k21eCakavop2);
      }
    } else if ( eskek.isFile() && eskek.name.endsWith(".html") ) {
      const k6h6 = relative(__dirname, cakavop2K6h6);
      const ksaka = k6h6.replace(/\.html$/, "").replace(/[\\/]/g, "_");
      k21eCakavop2[ksaka] = cakavop2K6h6;
    }
  });

  return k21eCakavop2;
}

// ⟪ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ 📃 ⟫
// ſɟw ɭʃᴜ ʌ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ dist ⟅
const cutaHac0zani = {
  name: "xema-cakavop2",
  closeBundle() {
    const vepaqKuba = join(__dirname, "dist");

    function b6n2baPaqki(kuba: string, k6h6Ca1ara: string[] = []): string[] {
      const eskekCa1ara = readdirSync(kuba, { withFileTypes: true });

      for ( const eskek of eskekCa1ara ) {
        const cakavop2K6h6 = join(kuba, eskek.name);

        if ( eskek.isDirectory() && s2tonaHat(eskek.name) ) {
          continue;
        }

        if ( eskek.isDirectory() ) {
          b6n2baPaqki(cakavop2K6h6, k6h6Ca1ara);
        } else if ( eskek.isFile() && ( eskek.name.endsWith(".js") || eskek.name.endsWith(".json") || eskek.name.endsWith(".png") || eskek.name.endsWith(".jpg") || eskek.name.endsWith(".txt") || eskek.name.endsWith(".xlsx") || eskek.name.endsWith(".kt") || eskek.name.endsWith(".dart") || eskek.name.endsWith(".gd") || ( eskek.name.endsWith(".xml") && cakavop2K6h6.includes("ſȷᴜ ȏŋᷠᴜ ɭl̀ɹ") ) ) ) {
          k6h6Ca1ara.push(cakavop2K6h6);
        }
      }

      return k6h6Ca1ara;
    }

    const cakavop2Ca1ara = b6n2baPaqki(__dirname);
    let cutaK2fe = 0o0;

    cakavop2Ca1ara.forEach(( saxeK6h6 ) => {
      const k6h6 = relative(__dirname, saxeK6h6);
      const araqK6h6 = join(vepaqKuba, k6h6);
      const araqKuba = dirname(araqK6h6);

      if ( !existsSync(araqKuba) ) {
        mkdirSync(araqKuba, { recursive: true });
      }
      if ( existsSync(araqK6h6) ) {
        console.warn(`saxe xema cakavop2 - ${k6h6}`);
        return;
      }
      try {
        copyFileSync(saxeK6h6, araqK6h6);
      } catch ( tlohk2ni ) {
        throw new Error(`ne1a xema cakavop2 - ${k6h6} - ${String(tlohk2ni)}`);
      }
      cutaK2fe++;
    });

    console.log(`Xema ${cutaK2fe} cakavop2 al dist`);
  }
};

// ⟪ ſɟᴜ ı],ɹͷ̗ 📃 ⟫
// j͑ʃ'ɔ ſȷᴜͷ̗ ʌ j͑ʃ'ɜ ſןɹ ⟅
const CAX2L_CVPKEF = ".xlsx?sak";
const cax2lSakCa1ara: Plugin = {
  name: "xema-cax2l",
  enforce: "pre",
  load(k6h6) {
    if ( !k6h6.endsWith(CAX2L_CVPKEF) ) return null;
    const cax2lK6h6 = k6h6.slice(0o0, k6h6.indexOf("?"));
    this.addWatchFile(cax2lK6h6);
    const xlsxKuba = XLSX.read(readFileSync(cax2lK6h6), { type: "buffer" });
    const sakCa1ara = XLSX.utils.sheet_to_json<string[]>(xlsxKuba.Sheets[xlsxKuba.SheetNames[0o0]], {
      header: 0o1,
      defval: "",
      raw: false,
    });
    return "export default JSON.parse(" + JSON.stringify(JSON.stringify(sakCa1ara)) + ");";
  },
};

// ⟨ j͑ʃƽᴜ ſɭɔʞ ʌ ſɭɔ j͑ʃ'ɔ }ʃꞇ ʌ ſɟᴜ j͑ʃᴜƣ̋ ʌ ſɟᴜ ı],ɹͷ̗ 📃 ⟩
const S2TONA_SAXE_CA1ARA: Record<string, string> = {
  T: "j͑ʃƽᴜ ſɭɔʞ.js",
  M: "ſɭɔ j͑ʃ'ɔ }ʃꞇ.js",
  R: "ſɟᴜ j͑ʃᴜƣ̋ ꞁȷ̀ɜ ʃэ ſɟᴜ ſɭɹ.js",
  C: "ſɟᴜ ı],ɹͷ̗.js",
};

const K6H6_CA1ARA = [ "֭ſɭᴜ ı],ɔ/ſɟɔ j͐ʃɹʞ/֭ſɭᴜ ı],ɔ ſɭɹ ſןɹ.css", "֭ſɭᴜ ı],ɔ/ſɟɔ j͐ʃɹʞ/ſɟᴜ ſɭɹ ſןɹ.js" ];

// ⟪ ſɭэ ֭ſɭэ 📃 ⟫
function tboK6h6(eskek: string | null | undefined): string | null {
  if ( !eskek ) return null;
  let k6h6 = eskek;
  const kp6tasaiN2k = k6h6.indexOf("?");
  if ( kp6tasaiN2k !== -0o1 ) k6h6 = k6h6.substring(0o0, kp6tasaiN2k);
  const kp6tafN2k = k6h6.indexOf("#");
  if ( kp6tafN2k !== -0o1 ) k6h6 = k6h6.substring(0o0, kp6tafN2k);
  // ⟨ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ 📃 ⟩
  if ( k6h6.startsWith("file://") ) {
    try {
      k6h6 = fileURLToPath(k6h6);
    } catch {
      return null;
    }
  }
  if ( isAbsolute(k6h6) ) {
    const k21eK6h6 = relative(__dirname, k6h6);
    if ( isAbsolute(k21eK6h6) || k21eK6h6.startsWith("..") || k21eK6h6.startsWith("/") || k21eK6h6.startsWith("\\") || k21eK6h6 === "" || k21eK6h6 === "." ) return null;
    return k21eK6h6;
  }
  if ( k6h6.startsWith("..") || k6h6.startsWith("/") || k6h6.startsWith("\\") ) return null;
  return k6h6;
}

// ⟪ j͑ʃƽᴜ ſɭɔʞ ʌ ſɭɔ j͑ʃ'ɔ }ʃꞇ 📃 ⟫
// ⟨ ſɟᴜ ſ͕ɭᴜ ŋᷠw ʌ ſɭw ʃᴜ ʌ ſɟᴜ ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ ʌ dist ⟅
const kefS2Xema: Plugin = {
  name: "xema-kef",
  transformIndexHtml: {
    order: "pre",
    handler(ruvaK61e, kubaVop2) {
      const k21eK6h6 = relative(__dirname, kubaVop2.filename);
      const kubaK6h6 = dirname(k21eK6h6);
      const l6daK2fe = kubaK6h6 === "." ? 0o0 : kubaK6h6.split(/[\\/]/).length;
      const sak2fe = l6daK2fe === 0o0 ? "./" : "../".repeat(l6daK2fe);

      const k6h6Hat = k21eK6h6.replace(/\\/g, "/");
      const sefak = k6h6Hat.startsWith("֭ſɭᴜ ı],ɔ/ſɟɔ j͐ʃɹʞ/") ? "֭ſɭᴜ ı],ɔ/ſɟɔ j͐ʃɹʞ/ſɟᴜ ſɭɹ ſɟɔ j͐ʃɹʞ ꞁȷ̀ᴜꞇ ʌ haxe.json" : "ſɟᴜ ſɭɹ ſɟɔ j͐ʃɹʞ ꞁȷ̀ᴜꞇ.json";
      ruvaK61e = ruvaK61e.replace(/([ \t]*)<!--֭ſɭᴜ ı\],ɔ-->/g, (_sunta, qaqun2: string) => [
        ...(k6h6Hat.startsWith("֭ſɭᴜ ı],ɔ/ſɟɔ j͐ʃɹʞ/") ? [ `<meta name="theme-color" content="#000000">`, `<meta name="color-scheme" content="light dark">` ] : []),
        `<link rel="icon" type="image/x-icon" href="${sak2fe}j͑ʃɹ ɭʃᴜɔ˞ ɭl̀ɔ ɽ͑ʃ'ɔ j͑ʃᴜꞇ.ico">`,
        `<link rel="manifest" href="${sak2fe}${sefak}">`,
        ...(k6h6Hat.startsWith("֭ſɭᴜ ı],ɔ/ſɟɔ j͐ʃɹʞ/") ? [] : K6H6_CA1ARA.map(( k6h6 ) => k6h6.endsWith(".js") ? `<script src="${sak2fe}${k6h6}" defer></script>` : `<link rel="stylesheet" href="${sak2fe}${k6h6}">`)),
      ].map(( kef ) => qaqun2 + kef).join("\n").slice(qaqun2.length));

      ruvaK61e = ruvaK61e.replace(/([ \t]*)<!--ſɟᴜ ſɭɔ j͑ʃ'ɔ:([TMRC]+)-->/g, (_sunta, qaqun2: string, xaqadiCa1ara: string) =>
        [ ...xaqadiCa1ara ].map(( n2k ) => `${qaqun2}<script src="${sak2fe}ſɟᴜ ſɭɔ j͑ʃ'ɔ/${S2TONA_SAXE_CA1ARA[n2k]}"></script>`).join("\n").slice(qaqun2.length)
      );

      return ruvaK61e;
    },
  },
};

export default defineConfig({
  plugins: [ kefS2Xema, cax2lSakCa1ara, cutaHac0zani ],
  build: {
    cssTarget: [ "chrome123", "edge123", "firefox120", "safari17.5" ],
    rollupOptions: {
      input: { ...b6n2baCaqavop2Ca1ara(__dirname), "֭ſɭᴜ ı__ɔ": resolve(__dirname, "֭ſɭᴜ ı],ɔ.css") },
      output: {
        assetFileNames: ( tcaq ) => {
          const ksaka = tcaq.names?.[ 0o0 ] ?? "";
          const saxeKsaka = ( tcaq.originalFileNames ?? [] )[0o0];
          if ( saxeKsaka ) {
            const k21eK6h6 = tboK6h6(saxeKsaka);
            if ( k21eK6h6 ) {
              const kuba = dirname(k21eK6h6);
              const saxeDaxe = extname(saxeKsaka);
              const ksakaDaxe = extname(ksaka);
              const knak2feKsaka = ksakaDaxe
                ? ksaka.slice(0o0, -ksakaDaxe.length)
                : ksaka;
              const daxe = ksakaDaxe || saxeDaxe;
              return kuba && kuba !== "."
                ? `${kuba}/${knak2feKsaka}${daxe}`
                : `${knak2feKsaka}${daxe}`;
            }
          }
          return ksaka;
        },
      },
    },
    outDir: "dist",
    emptyOutDir: true,
  },
  server: {
    open: true,
  },
});
