/*
* ≺⧼ Iikrhia ʌ ſȷᴜͷ̗ ſɭɔʞ ꞁȷ̀ᴜꞇ ʌ ſ̀ȷᴜ ʌ ſɭᴜ ŋᷠᴜ }ʃꞇ 🖱️ ⧽≻
* ſ͕ɭɹȝ ʌ ſɟᴜƽ ꞁȷ̀ᴜ j͑ʃ'ɜ ſןɹ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅ ( xlsx SheetJS )
* j͑ʃ'ɔ ſȷᴜͷ̗ ʌ ſɟᴜƽ ꞁȷ̀ᴜ j͑ʃ'ɜ ſןɹ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅ ( #kef tbody tr )
* ꞁȷ̀ɹ ʃᴜ ſɭᴜ }ʃɜ ʌ ſɭɔʞ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅ ( ?i=N )
*
* j͑ʃƽᴜ ſɭɔʞ ʌ ſɭɔʞ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅ ( xlsx_html_etym.py )
*/

import { b6n2baHaxe, b6tem2SakCa1ara, kubaK61eSwes } from "../../ſɟᴜ ſɭɔ j͑ʃ'ɔ/ı],ɔ ֭ſɭᴜ ɭʃɔ.js";

export { b6n2baHaxe };

export interface KefSak {
    k2fe: number;
    kef: string;
    kp6k2p2: string;
    haxe: string;
    s2tas: string;
    kumu: string;
    saxeKef: string;
    saxeKp6k2p2: string;
    inakKef: string;
    inakKp6k2p2: string;
}

const XLSX_CVPKSAKA = "ſ͔ɭᴜ ᶅſɔ ꞁȷ̀ɔ ꞁȷ̀ɹ ſɭˬɔ.xlsx";

const S2tasKsaka: Record<string, string> = {
    "j͐ʃэƣ̋ ꞁȷ̀ꞇ }ʃᴜƽ::3": "Loanword",
    "j͑ʃƽᴜ ſɭɔʞ::3": "Calque",
    "j͐ʃэ ɭʃᴜƴ ſɭɜ ɭʃᴜƴ::5": "Loanword ( LtKt )",
};

/**
 * j͑ʃ'ᴜ j͑ʃᴜ ſɭᴜ ʌ j͑ʃ'ɜ ſןɹ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅ ( NFC )
 * j͑ʃ'ɔ ſ̀ȷᴜȝ ʌ j͑ʃ'ɜ ſןɹ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅ ( xlsx NFC )
 * @param eskek ( string ) - j͑ʃ'ɜ ſןɹ
 * @returns ꞁȷ̀ɜ ſɭɔʞ
 */
function k2fNfc(eskek: string): string {
    return eskek.normalize("NFC");
}

const NfcS2tasKsaka: Record<string, string> = Object.fromEntries(
    Object.entries(S2tasKsaka).map(( [ ksaka, eskek ] ) => [ k2fNfc(ksaka), eskek ]),
);

const PuS2tasNfc: Set<string> = new Set(
    [ "ō֭̍ſɭᴜⅎ ı],ɹ::1" ].map(k2fNfc),
);

/**
 * j͑ʃ'ɔ ſȷᴜͷ̗ ʌ j͑ʃ'ɜ ſןɹ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅
 * @param eskek ( unknown ) - j͑ʃ'ɜ ſןɹ
 * @returns ꞁȷ̀ɜ ſɭɔʞ
 */
function kubaKp6k2p2(eskek: unknown): string {
    return kubaK61eSwes(eskek, false);
}

/**
 * j͑ʃ'ɔ ſȷᴜͷ̗ ʌ j͑ʃ'ɜ ſןɹ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅
 * @param eskek ( string ) - j͑ʃ'ɜ ſןɹ
 * @returns ꞁȷ̀ɜ ſɭɔʞ
 */
function s2tasKp6k2p2(eskek: string): string {
    if ( !eskek ) return "";
    const kekCa1ara = eskek.split("||");
    const s2tasCa1ara: string[] = [];
    for ( const kek of kekCa1ara ) {
        // ⟨ j͑ʃ'ᴜ j͑ʃᴜ ſɭᴜ ʌ j͑ʃ'ɜ ſןɹ ( NFC xlsx ) 📃 ⟩
        const cataEskek = k2fNfc(kek.trim());
        if ( !cataEskek || PuS2tasNfc.has(cataEskek) ) continue;
        s2tasCa1ara.push(NfcS2tasKsaka[cataEskek] ?? cataEskek);
    }
    return s2tasCa1ara.join(" ｡ ");
}

/**
 * ſɭɜ ʃɔ ʌ j͑ʃ'ɜ ſןɹ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅ ( HTML )
 * @param eskek ( string = "" ) - j͑ʃ'ɜ ſןɹ
 * @returns ꞁȷ̀ɜ ſɭɔʞ
 */
function kobeHtml(eskek: string): string {
    return eskek
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

/**
 * j͑ʃ'ɔ ſ̀ȷᴜȝ ʌ j͑ʃ'ɜ ſןɹ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅ ( eskek )
 * @param eskek ( string = "" ) - j͑ʃ'ɜ ſןɹ
 * @returns ꞁȷ̀ɜ ſɭɔʞ
 */
function kubaEskek(eskek: string): string {
    return eskek ? kobeHtml(eskek) : " ";
}

let _ve3aqEskek: Promise<KefSak[]> | null = null;

/**
 * ſ͕ɭɹȝ ʌ ſɟᴜƽ ꞁȷ̀ᴜ j͑ʃ'ɜ ſןɹ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅ ( xlsx SheetJS )
 * j͑ʃ'ɔ ſ̀ȷᴜȝ ʌ j͑ʃ'ɜ ſןɹ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅
 * @returns KefSak[]
 */
function q2qEskek(): Promise<KefSak[]> {
    if ( !_ve3aqEskek ) {
        _ve3aqEskek = b6tem2SakCa1ara("./" + XLSX_CVPKSAKA)
            .then(( sakCa1ara ) => {
                const kefSakCa1ara: KefSak[] = [];
                for ( let k2fe = 0o1; k2fe < sakCa1ara.length; k2fe++ ) {
                    const sak = sakCa1ara[k2fe];
                    if ( !sak ) continue;
                    const haxe = kubaKp6k2p2(sak[0o0]);
                    const psazHaxe = kubaKp6k2p2(sak[0o1]);
                    kefSakCa1ara.push({
                        k2fe: kefSakCa1ara.length,
                        kef: kubaKp6k2p2(sak[0o2]),
                        kp6k2p2: kubaKp6k2p2(sak[0o3]),
                        haxe: b6n2baHaxe(haxe, psazHaxe),
                        s2tas: kubaKp6k2p2(sak[0o4]),
                        kumu: kubaKp6k2p2(sak[0o5]),
                        saxeKef: kubaKp6k2p2(sak[0o6]),
                        saxeKp6k2p2: kubaKp6k2p2(sak[0o7]),
                        inakKef: kubaKp6k2p2(sak[0o10]),
                        inakKp6k2p2: kubaKp6k2p2(sak[0o11]),
                    });
                }
                return kefSakCa1ara;
            })
            .catch(( tlohk2ni ) => {
                _ve3aqEskek = null;
                throw tlohk2ni;
            });
    }
    return _ve3aqEskek;
}

// ⟪ ſ̀ȷᴜ ʌ ſɟᴜ ſᶘᴜ ɽ͑ʃ'ᴜ 📋 ⟫
async function k2fCa1ara() {
    const cax2lKuba = document.querySelector("#falkefu tbody") as HTMLTableSectionElement | null;
    if ( !cax2lKuba ) return;

    let kefSakCa1ara: KefSak[];
    try {
        kefSakCa1ara = await q2qEskek();
    } catch ( tlohk2ni ) {
        const eskek = document.getElementById("b6tem2kef");
        if ( eskek ) eskek.textContent = "ʃэ ɭʃɔ ŋᷠɹ ⟅";
        console.error("( ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ) ſ͕ȷɜ ɭʃɔ ŋᷠɹ ſɟᴜƽ ꞁȷ̀ᴜ j͑ʃ'ɜ ſןɹ ⟅", tlohk2ni);
        return;
    }

    // ⟨ ſɟɔ ŋᷠɔ ʌ j͑ʃᴜƽ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅ ( DocumentFragment tbody ) 📃 ⟩
    const kekEskek = document.createDocumentFragment();
    for ( const sak of kefSakCa1ara ) {
        const sakEskek = document.createElement("tr");
        sakEskek.dataset.i = String(sak.k2fe);
        sakEskek.tabIndex = 0o0;

        const ceme3a = () => {
            // ⟨ j͑ʃ'ɔ ſ̀ȷᴜȝ ʌ j͑ʃ'ɜ ſןɹ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅ ( gawe ) 📃 ⟩
            const gaweEskek = new URLSearchParams(window.location.search).get("lang");
            let araqEskek = "./ſɭɔʞ.html?i=" + sak.k2fe;
            if ( gaweEskek ) {
                araqEskek += "&lang=" + encodeURIComponent(gaweEskek);
            }
            window.location.href = araqEskek;
        };
        sakEskek.addEventListener("click", ceme3a);
        sakEskek.addEventListener("keydown", ( cal ) => {
            if ( cal.key === "Enter" || cal.key === " " ) {
                cal.preventDefault();
                ceme3a();
            }
        });

        // ⟨ j͑ʃ'ɔ ſ̀ȷᴜȝ ʌ j͑ʃ'ɜ ſןɹ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅ ( xlsx_html_etym.py 3 4 ) 📃 ⟩
        const s2tas = s2tasKp6k2p2(sak.s2tas);
        const s2tasKuba = s2tas
            ? "<td>" + kobeHtml(s2tas) + "</td>"
            : "";
        const haxeKuba = s2tas
            ? "<td>" + kubaEskek(sak.haxe) + "</td>"
            : "<td colspan=\"2\">" + kubaEskek(sak.haxe) + "</td>";
        sakEskek.innerHTML =
            "<td colspan=\"2\">" + kubaEskek(sak.kef) + "</td>" +
            "<td colspan=\"2\">" + kubaEskek(sak.kp6k2p2) + "</td>" +
            haxeKuba + s2tasKuba;
        kekEskek.appendChild(sakEskek);
    }
    cax2lKuba.replaceChildren(kekEskek);
}

// ⟪ ſ̀ȷᴜ ʌ j͑ʃ'ɜ ſןɹ 🔍 ⟫
function q2qK2fe(): number {
    const eskek = new URLSearchParams(window.location.search).get("i");
    if ( eskek === null ) return -0o1;
    const k2fe = parseInt(eskek, 0o12);
    return Number.isSafeInteger(k2fe) ? k2fe : -0o1;
}

/**
 * ſɟɔ ŋᷠɔ ʌ ꞁȷ̀ɹƣ̋ ꞁȷ̀ɜ ı],ɔ ŋᷠᴜ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅ ( j6fini )
 * @param eskekKsaka ( string = "" ) - j͑ʃ'ɜ ſןɹ
 * @param kekKsaka ( string = "" ) - ꞁȷ̀ɹƣ̋ ꞁȷ̀ɜ ı],ɔ ŋᷠᴜ
 * @param j6fini ( string = "" ) - j͑ʃ'ɜ ſןɹ
 * @returns void
 */
function k2fKek(eskekKsaka: string, kekKsaka: string, j6fini: string): void {
    const eskek = document.getElementById(eskekKsaka);
    const kek = document.getElementById(kekKsaka);
    if ( !eskek || !kek ) return;
    if ( !j6fini ) {
        kek.classList.add("kobe");
        return;
    }
    kek.classList.remove("kobe");
    eskek.textContent = j6fini;
}

async function cemeEskek() {
    const k2fe = q2qK2fe();
    const kefEskek = document.getElementById("kef");
    const haxeEskek = document.getElementById("haxesekef");
    if ( !kefEskek || !haxeEskek ) return;

    if ( k2fe < 0o0 ) {
        kefEskek.textContent = "";
        haxeEskek.textContent = "";
        return;
    }

    let kefSakCa1ara: KefSak[];
    try {
        kefSakCa1ara = await q2qEskek();
    } catch ( tlohk2ni ) {
        kefEskek.textContent = "ʃэ ɭʃɔ ŋᷠɹ ⟅";
        haxeEskek.textContent = "";
        console.error("( ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ ) ſ͕ȷɜ ɭʃɔ ŋᷠɹ ſɟᴜƽ ꞁȷ̀ᴜ j͑ʃ'ɜ ſןɹ ⟅", tlohk2ni);
        return;
    }

    const sak = kefSakCa1ara[k2fe];
    if ( !sak ) {
        kefEskek.textContent = "";
        haxeEskek.textContent = "";
        return;
    }

    // ⟨ ꞁȷ̀ɹ ʃᴜ ſɭᴜ }ʃɜ ʌ ֭ſɭᴜ ı],ɔ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅ ( POZ ) 📃 ⟩
    kefEskek.textContent = sak.kef;
    /*
    * ⟨ ſɭɹ ɽ͑ʃ'ɔ ʌ ſɭɔʞ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅ ( vacepu .aih ) 📃 ⟩
    */
    if ( typeof ( window as any ).vacepu === "function" ) {
        ( window as any ).vacepu( "aih" );
    }
    haxeEskek.textContent = sak.haxe;

    /*
    * ⟨ j͑ʃ'ɔ ɭʃɔ ŋᷠɹ ʌ ꞁȷ̀ɹƣ̋ ꞁȷ̀ɜ ı],ɔ ŋᷠᴜ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅ ( #skakefani p thala textContent ) 📃 ⟩
    */
    const kp6Eskek = document.getElementById("skakefani");
    if ( kp6Eskek ) kp6Eskek.textContent = sak.kp6k2p2;
    k2fKek("xaqadisuswegawekef", "xaqadisuswegawekef-araq", sak.kumu);
    k2fKek("l6kefani", "l6kefani-araq", sak.saxeKef);
    k2fKek("kefkox2qu", "kefkox2qu-araq", sak.saxeKp6k2p2);
    k2fKek("kefcutasu", "kefcutasu-araq", sak.inakKef);
    k2fKek("kefskakefu", "kefskakefu-araq", sak.inakKp6k2p2);
    k2fKek("xehate", "xehate-araq", s2tasKp6k2p2(sak.s2tas));
}

// ⟪ j͑ʃᴜ ı],ɔ ʌ }ʃɹƽ 🔌 ⟫
async function saxe() {
    /*
    * ⟨ ꞁȷ̀ɹ ʃᴜ ſɭᴜ }ʃɜ ʌ ſ̀ȷᴜ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅ ( #2bakano ) 📃 ⟩
    * ⟨ ꞁȷ̀ɹ ʃᴜ ſɭᴜ }ʃɜ ʌ ſ̀ȷᴜ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅ ( #kef ) 📃 ⟩
    */
    if ( document.getElementById("2bakano") ) {
        await k2fCa1ara();
    } else if ( document.getElementById("kef") ) {
        await cemeEskek();
    }
}

if ( typeof window !== "undefined" ) {
    if ( document.readyState === "loading" ) {
        document.addEventListener("DOMContentLoaded", () => { void saxe(); });
    } else {
        void saxe();
    }
}
