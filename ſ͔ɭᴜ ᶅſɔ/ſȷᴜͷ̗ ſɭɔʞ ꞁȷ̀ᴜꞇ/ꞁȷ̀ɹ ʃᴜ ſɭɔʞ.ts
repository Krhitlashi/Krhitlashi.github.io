/*
* ≺⧼ Iikrhia ʌ ſȷᴜͷ̗ ſɭɔʞ ꞁȷ̀ᴜꞇ ʌ ſ̀ȷᴜ ʌ ſɭᴜ ŋᷠᴜ }ʃꞇ 🖱️ ⧽≻
* j͑ʃ'ɔ ſȷᴜͷ̗ ʌ j͑ʃ'ɜ ſןɹ ⟅
* ſɟɔ ŋᷠɔ ʌ j͑ʃᴜƽ ⟅
* ꞁȷ̀ɹ ʃᴜ ſɭᴜ }ʃɜ ʌ ſɭɔʞ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅ ( ?i=N )
*
* j͑ʃƽᴜ ſɭɔʞ ʌ ſɭɔʞ ʌ ⺓ ʌ ſɭᴜc̗ ɭʃᴜ ⟅ ( xlsx_html_etym.py )
*/

import { b6n2baHaxe, kubaK61eSwes } from "../../ſɟᴜ ſɭɔ j͑ʃ'ɔ/ı],ɔ ֭ſɭᴜ ɭʃɔ.js";
import sakCa1ara from "./ſ͔ɭᴜ ᶅſɔ ꞁȷ̀ɔ ꞁȷ̀ɹ ſɭˬɔ.xlsx?sak";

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

declare const skakefani: Record<string, Record<string, string>>;

const SAK_K2FE = 0o200;
const NE1AKEF = "ſ͕ȷɜ ſɟɔ ŋᷠɔ";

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

const haxeCa1ara = new Map<string, string>();

function quqHaxe(haxe: string, psazHaxe: string): string {
    const ksaka = haxe + "\n" + psazHaxe;
    let k61e = haxeCa1ara.get(ksaka);
    if ( k61e === undefined ) {
        k61e = b6n2baHaxe(haxe, psazHaxe);
        haxeCa1ara.set(ksaka, k61e);
    }
    return k61e;
}

// ⟨ j͑ʃ'ɔ ſȷᴜͷ̗ ʌ j͑ʃ'ɜ ſןɹ ⟅ 📃 ⟩
function quqSak(k2fe: number): KefSak | null {
    const sak = sakCa1ara[k2fe + 0o1];
    if ( !sak || k2fe < 0o0 ) return null;
    const [ haxe, psazHaxe, kef, kp6k2p2, s2tas, kumu, saxeKef, saxeKp6k2p2, inakKef, inakKp6k2p2 ] = sak.map(kubaKp6k2p2);
    return { k2fe, kef, kp6k2p2, haxe: quqHaxe(haxe, psazHaxe), s2tas, kumu, saxeKef, saxeKp6k2p2, inakKef, inakKp6k2p2 };
}

function quqKefK6h6(k2fe: number): string {
    const gaweEskek = new URLSearchParams(window.location.search).get("lang");
    return "./ſɭɔʞ.html?i=" + k2fe + ( gaweEskek ? "&lang=" + encodeURIComponent(gaweEskek) : "" );
}

// ⟪ ſɟɔ ŋᷠɔ ʌ j͑ʃᴜƽ ⟅ 📋 ⟫
function sakK61e(sak: KefSak): string {
    const s2tas = s2tasKp6k2p2(sak.s2tas);
    return "<tr data-k2fe=\"" + sak.k2fe + "\" tabindex=\"0\">" +
        "<td colspan=\"3\">" + kubaEskek(sak.kef) + "</td>" +
        "<td colspan=\"4\">" + kubaEskek(sak.kp6k2p2) + "</td>" +
        "<td colspan=\"3\">" + kubaEskek(s2tas ? sak.haxe + " ｡ " + s2tas : sak.haxe) + "</td></tr>";
}

function k2fCa1ara(): void {
    const cax2l = document.getElementById("falkefu") as ( HTMLTableElement & { iiba?: ( tani: string ) => void } ) | null;
    const cax2lKuba = cax2l?.tBodies[0o0];
    if ( !cax2l || !cax2lKuba ) return;

    const ne1aKef = document.getElementById("ne1aKef");
    const kefSakCa1ara = sakCa1ara.slice(0o1).map(( _sak, k2fe ) => quqSak(k2fe)!);
    const s2Ca1ara = kefSakCa1ara.map(( sak ) => [ sak.kef, sak.kp6k2p2, sak.haxe, s2tasKp6k2p2(sak.s2tas) ]);
    const banaCa1ara = s2Ca1ara.map(( s2 ) => s2.join("\n").toLowerCase());

    let sukf2quCa1ara = kefSakCa1ara;
    let saxeN2k = 0o0;

    // ⟨ ſ̀ȷw }ʃᴜƽ ʌ j͑ʃᴜƽ ⟅ 📃 ⟩
    const vaku3aSak = (): void => {
        const kal = saxeN2k;
        saxeN2k = Math.max(0o0, kal - SAK_K2FE);
        cax2lKuba.insertAdjacentHTML("afterbegin", sukf2quCa1ara.slice(saxeN2k, kal).map(sakK61e).join(""));
        qucal.disconnect();
        if ( saxeN2k > 0o0 ) qucal.observe(cax2lKuba.rows[0o0]);
    };
    const qucal = new IntersectionObserver(( sab2Ca1ara ) => {
        if ( sab2Ca1ara.some(( sab2 ) => sab2.isIntersecting) ) vaku3aSak();
    }, { root: document.body, rootMargin: "100% 0px" });

    const k2fSak = (): void => {
        saxeN2k = sukf2quCa1ara.length;
        cax2lKuba.replaceChildren();
        vaku3aSak();
        ne1aKef?.classList.toggle("kobe", sukf2quCa1ara.length > 0o0);
    };

    // ⟨ ɭʃɹ ʃᴜ ſɭᴜ }ʃɜ ʌ ſɭɔʞ ⟅ 📃 ⟩
    cax2l.iiba = ( bana2bakano ) => {
        const tani = bana2bakano.trim();
        const kefCa1ara = tani.split(/\s+/);
        if ( tani === "" ) {
            sukf2quCa1ara = kefSakCa1ara;
        } else {
            const hatebal2 = [ [], [], [] ] as KefSak[][];
            for ( const sak of kefSakCa1ara ) {
                if ( !kefCa1ara.every(( kef ) => banaCa1ara[sak.k2fe].includes(kef)) ) continue;
                hatebal2[b6n2baSak(s2Ca1ara[sak.k2fe], tani)]?.push(sak);
            }
            sukf2quCa1ara = hatebal2.flat().reverse();
        }
        k2fSak();
        document.body.scrollTop = 0o0;
    };

    // ⟨ ſɟɔ ſ̀ȷɔ ʌ ſɭɔʞ ⟅ 📃 ⟩
    const ceme3a = ( cal: MouseEvent | KeyboardEvent ): void => {
        const sakEskek = ( cal.target as Element ).closest<HTMLElement>("tr[data-k2fe]");
        if ( !sakEskek ) return;
        const k6h6 = quqKefK6h6(Number(sakEskek.dataset.k2fe));
        cal.preventDefault();
        if ( cal.ctrlKey || cal.metaKey || ( cal as MouseEvent ).button === 0o1 ) {
            window.open(k6h6, "_blank", "noopener");
        } else {
            window.location.href = k6h6;
        }
    };
    cax2lKuba.addEventListener("click", ceme3a);
    cax2lKuba.addEventListener("auxclick", ( cal ) => {
        if ( cal.button === 0o1 ) ceme3a(cal);
    });
    cax2lKuba.addEventListener("keydown", ( cal ) => {
        if ( cal.key === "Enter" || cal.key === " " ) ceme3a(cal);
    });

    k2fSak();
}

// ⟪ ſ̀ȷᴜ ʌ j͑ʃ'ɜ ſןɹ 🔍 ⟫
function q2qK2fe(): number {
    const eskek = new URLSearchParams(window.location.search).get("i");
    if ( eskek === null ) return -0o1;
    const k2fe = parseInt(eskek, 0o12);
    return Number.isSafeInteger(k2fe) ? k2fe : -0o1;
}

// ⟨ ſɟɔ ŋᷠɔ ʌ j͑ʃ'ɜ ſןɹ ⟅ 📃 ⟩
function k2fKek(eskekKsaka: string, k61e: string): void {
    const eskek = document.getElementById(eskekKsaka);
    document.getElementById(eskekKsaka + "-araq")?.classList.toggle("kobe", !k61e);
    if ( !eskek || !k61e ) return;
    k61e.split("｡").map(( kek ) => kek.trim()).filter(Boolean).forEach(( kek, n2k ) => {
        const xez = n2k === 0o0 ? eskek : document.createElement("p");
        xez.textContent = kek;
        if ( /[ſɭʃꞁ]/.test(kek) ) xez.lang = "aih";
        if ( n2k > 0o0 ) eskek.parentElement?.appendChild(xez);
    });
}

function k2fCel2f(eskekKsaka: string, k2fe: number): void {
    const cel2f = document.getElementById(eskekKsaka) as HTMLAnchorElement | null;
    const sak = quqSak(k2fe);
    if ( !cel2f ) return;
    if ( !sak ) {
        document.getElementById(eskekKsaka + "-araq")?.remove();
        return;
    }
    cel2f.textContent = sak.kef;
    cel2f.href = quqKefK6h6(k2fe);
}

// ⟨ ſɟɔ ŋᷠɔ ʌ ſɭɔʞ ⟅ 📃 ⟩
function cemeEskek(): void {
    const k2fe = q2qK2fe();
    const kefEskek = document.getElementById("kef");
    const haxeEskek = document.getElementById("haxesekef");
    if ( !kefEskek || !haxeEskek ) return;

    const sak = quqSak(k2fe);
    if ( !sak ) {
        const gaweEskek = document.documentElement.lang;
        kefEskek.classList.toggle("aih", gaweEskek === "aih");
        haxeEskek.remove();
        kefEskek.textContent = skakefani[gaweEskek]?.[NE1AKEF] ?? NE1AKEF;
        for ( const eskekKsaka of [ "kz2suKef", "ksozuKef" ] ) document.getElementById(eskekKsaka + "-araq")?.remove();
        return;
    }

    document.title = sak.kef;
    kefEskek.textContent = sak.kef;
    haxeEskek.textContent = sak.haxe;
    k2fKek("skakefani", sak.kp6k2p2);
    k2fKek("xaqadisuswegawekef", sak.kumu);
    k2fKek("l6kefani", sak.saxeKef);
    k2fKek("kefkox2qu", sak.saxeKp6k2p2);
    k2fKek("kefcutasu", sak.inakKef);
    k2fKek("kefskakefu", sak.inakKp6k2p2);
    k2fKek("xehate", s2tasKp6k2p2(sak.s2tas));
    k2fCel2f("kz2suKef", k2fe - 0o1);
    k2fCel2f("ksozuKef", k2fe + 0o1);
}

// ⟪ j͑ʃᴜ ı],ɔ ʌ }ʃɹƽ 🔌 ⟫
function saxe(): void {
    if ( document.getElementById("2bakano") ) {
        k2fCa1ara();
    } else if ( document.getElementById("kef") ) {
        cemeEskek();
    }
}

if ( typeof window !== "undefined" ) {
    if ( document.readyState === "loading" ) {
        document.addEventListener("DOMContentLoaded", saxe);
    } else {
        saxe();
    }
}
