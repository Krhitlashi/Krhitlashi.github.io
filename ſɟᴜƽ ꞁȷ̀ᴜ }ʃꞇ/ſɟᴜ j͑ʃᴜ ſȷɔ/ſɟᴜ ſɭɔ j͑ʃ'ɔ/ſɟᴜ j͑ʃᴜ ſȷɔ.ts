// ≺⧼ ſɟᴜ j͑ʃᴜ ſȷɔ 🗣️ ⧽≻

import { KEF_K2P2, KETU_M2M2, KETU_IPA, KETU_WUK2, K2FE_K2P2, K2FE_SAXE, K2FE_SEFINI, K2FE_TETE, KP6TE_K2P2, QUN2_KETU, TETE_M2M2, TETE_IPA, TETE_WUK2, WAJA_IPA, WAJA_K2P2, gek2fK2p2, gek2fX2pa, ipaX2pa, kekIpa, x2paGek2f, x2paIpa, type Kef } from "./ʃɜ j͐ʃɔ.ts";
import { WAJA_SLAL, stih2Kf2 } from "./j͑ʃƨꞇ ֭ſɭɹ.ts";
import { BAL_CSARA, BAL_TLAKAK, HASE_STIH2, QOXA_VEM2, W6QA_KEK, balKf2, w6qaKf2, type Bal, type Tahaq, type X6mi } from "./ʃᴜͷ̗.ts";

declare function quqalK61e(kek: Node): string;
declare function sakaHaxez(kek: Node): void;
declare function skakefK2fe(k61e: string): string;
declare function tbo(k61e: string): string;
declare function tboP2sa(k61e: string): string;

function kekQuq<Haxe>(ksaka: string): Haxe {
    return document.getElementById(ksaka) as unknown as Haxe;
}

const gek2fKek = kekQuq<HTMLElement>("gek2f-p2d2");
const ipaKek = kekQuq<HTMLTextAreaElement>("ipa-p2d2");
const safeKek = kekQuq<HTMLButtonElement>("safe");
const kol2Kek = kekQuq<HTMLButtonElement>("kol2");
const qumk2Kek = kekQuq<HTMLButtonElement>("qumk2");
const ve3aqCsaraKek = kekQuq<HTMLElement>("ve3aq-csara");
const ve3aqKsakaKek = kekQuq<HTMLInputElement>("ve3aq-ksaka");
const vaweKek = kekQuq<HTMLButtonElement>("vawe");
const HAGA = "ʃɜ j͐ʃɔ ɭʃᴜ }ʃɔƽ ꞁȷ̀ᴜꞇ";

// ⟪ ſןɹ ɭ(ɹ }ʃꞇ ✍️ ⟫

let x2pa: Kef[] = [];
let gek2fN2k = -0o1;
let ipaSe = false;

/* j͑ʃ'ɔ ſȷᴜͷ̗ ʌ }ʃɹƽ ⟅
@returns }ʃɹƽ */
function n2kVefal(): number {
    const sukf2q = window.getSelection();
    if ( !sukf2q?.rangeCount || !gek2fKek.contains(sukf2q.anchorNode) ) return -0o1;
    const qacepu = document.createRange();
    qacepu.selectNodeContents(gek2fKek);
    qacepu.setEnd(sukf2q.anchorNode!, sukf2q.anchorOffset);
    return tboP2sa(quqalK61e(qacepu.cloneContents())).length;
}

/* ſɭɹʞ ʌ }ʃɹƽ ⟅
    @param n2k ( number ) - }ʃɹƽ. */
function n2kK2f(n2k: number): void {
    const qacepu = document.createRange();
    qacepu.selectNodeContents(gek2fKek);
    qacepu.collapse(false);
    const csara = document.createTreeWalker(gek2fKek, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let kufu = n2k;
    for ( let kek = csara.nextNode(); kek; kek = csara.nextNode() ) {
        const vem2 = kek.nodeType === Node.TEXT_NODE ? kek.textContent!.length : kek.nodeName === "BR" ? 0o1 : 0o0;
        if ( vem2 && kufu <= vem2 ) {
            if ( kek.nodeType === Node.TEXT_NODE ) qacepu.setStart(kek, kufu);
            else if ( kufu ) qacepu.setStartAfter(kek);
            else qacepu.setStartBefore(kek);
            qacepu.collapse(true);
            break;
        }
        kufu -= vem2;
    }
    const sukf2q = window.getSelection();
    sukf2q?.removeAllRanges();
    sukf2q?.addRange(qacepu);
}

function gek2fVefal(): string {
    return gek2fKek.querySelector(".kz2subanani") ? "" : tboP2sa(quqalK61e(gek2fKek));
}

/* ſɭɹʞ ʌ ſ͔ɭɔ ſɭɹʞ ⟅
    @param k61e ( string ) - ſ͔ɭɔ ſɭɹʞ.
    @param n2k ( number = -0o1 , optional ) - }ʃɹƽ. */
function gek2fK2f(k61e: string, n2k = -0o1): void {
    const [ , saxe, l2ha, tlakak ] = /^(\s*)([^]*?)(\s*)$/.exec(k61e)!;
    const xez = document.createTextNode(l2ha);
    gek2fKek.replaceChildren(saxe, xez, tlakak);
    if ( l2ha ) sakaHaxez(xez);
    if ( n2k >= 0o0 ) n2kK2f(tbo(k61e.slice(0o0, n2k)).length);
}

function gek2fXafa(): void {
    x2pa = gek2fX2pa(gek2fVefal());
    ipaKek.value = x2paIpa(x2pa);
}

function ipaXafa(): void {
    x2pa = ipaX2pa(ipaKek.value);
    gek2fK2f(x2paGek2f(x2pa));
}

function gek2fSaka(): void {
    const k61e = gek2fVefal();
    const n2k = n2kVefal();
    if ( !/^\s|\s$/.test(k61e) ) gek2fK2f(k61e, n2k);
    gek2fXafa();
}

gek2fKek.addEventListener("input", ( c2x ) => {
    if ( !( c2x as InputEvent ).isComposing ) gek2fSaka();
});
gek2fKek.addEventListener("compositionend", gek2fSaka);
gek2fKek.addEventListener("focus", () => { ipaSe = false; });
ipaKek.addEventListener("focus", () => { ipaSe = true; });
ipaKek.addEventListener("input", ipaXafa);
document.addEventListener("selectionchange", () => {
    const n2k = n2kVefal();
    if ( n2k >= 0o0 ) gek2fN2k = n2k;
});

// ⟪ ſɭɘэ ɭʃɔ 🔣 ⟫

interface Caxef2 {
    k2p2Csara: number[];
    ipa: string;
    vaku3a: ( saxe: number[] ) => number[];
}

const KP6TE_CSARA = [ [ 0xE606, 0xE607 ], [ 0xE610, 0xE617 ], [ 0xE620, 0xE624 ], [ 0xE626, 0xE62A ], [ 0xE686, 0xE687 ], [ 0xE690, 0xE690 ], [ 0xE694, 0xE696 ], [ 0xE6A0, 0xE6A0 ], [ 0xE6A2, 0xE6A2 ], [ 0xE6A8, 0xE6AA ] ];
const K2FE_CSARA = [ [ 0xE021, 0xE030 ], [ 0xE700, 0xE722 ], [ 0xE725, 0xE725 ], [ 0xE741, 0xE747 ], [ 0xE750, 0xE75F ], [ 0xE770, 0xE773 ] ];
const J2WA_VEM2 = 0o10;
const J2WA_TETE = 0x3A;
const BAJ2WA_TETE = 0x42;
const TLAKAK_VEM2 = 0o6;
const KETU_TETE = KETU_WUK2 + 0x71;
const QACEPU_K2P2 = 0o40;

const qacepuKf2 = ( saxe: number, tlakak: number ): number[] => Array.from({ length: tlakak - saxe + 0o1 }, ( _kek, n2k ) => saxe + n2k);
const haxeKf2 = ( k2p2: number | undefined ): number => ( k2p2 ?? 0o0 ) & 0xFF00;
const j2waK2p2 = ( k2p2: number | undefined ): boolean => k2p2 !== undefined && k2p2 >= K2FE_TETE && k2p2 < K2FE_TETE + K2FE_SEFINI;
const xezK2p2 = ( k2p2: number | undefined ): boolean => j2waK2p2(k2p2) || [ KETU_WUK2, KETU_M2M2, WAJA_K2P2, TETE_WUK2, TETE_M2M2 ].includes(haxeKf2(k2p2));
const xezSaxe = ( saxe: number[] ): number[] => saxe.length && !/\s/.test(String.fromCodePoint(saxe[saxe.length - 0o1])) ? [ ...saxe, QACEPU_K2P2 ] : saxe;
const ipaKf2 = ( ...k2p2Csara: number[] ): string => x2paIpa(gek2fX2pa(String.fromCodePoint(...k2p2Csara)));

function ketuVaku3a(k2p2: number): Caxef2["vaku3a"] {
    return ( saxe ) => xezK2p2(saxe[saxe.length - 0o1]) ? [ ...saxe, KETU_M2M2 + k2p2 ] : [ ...xezSaxe(saxe), KETU_WUK2 + k2p2 ];
}

function wajaVaku3a(k2p2: number): Caxef2["vaku3a"] {
    return ( saxe ) => xezK2p2(saxe[saxe.length - 0o1]) ? [ ...saxe, WAJA_K2P2 + k2p2 ] : [ ...xezSaxe(saxe), KETU_WUK2 + QUN2_KETU, WAJA_K2P2 + k2p2 ];
}

function teteVaku3a(tete: number): Caxef2["vaku3a"] {
    return ( saxe ) => {
        const tlakakK2p2 = saxe[saxe.length - 0o1];
        if ( !xezK2p2(tlakakK2p2) ) return saxe;
        return [ ...saxe, ( j2waK2p2(tlakakK2p2) || [ KETU_WUK2, TETE_WUK2 ].includes(haxeKf2(tlakakK2p2)) ? TETE_WUK2 : TETE_M2M2 ) + tete ];
    };
}

function j2waVaku3a(k2p2: number): Caxef2["vaku3a"] {
    return ( saxe ) => {
        let n2k = saxe.map(haxeKf2).lastIndexOf(KETU_WUK2) + 0o1;
        if ( !n2k || !xezK2p2(saxe[saxe.length - 0o1]) ) return saxe;
        while ( j2waK2p2(saxe[n2k]) || haxeKf2(saxe[n2k]) === TETE_WUK2 ) n2k++;
        return [ ...saxe.slice(0o0, n2k), k2p2, ...saxe.slice(n2k) ];
    };
}

function k2feVaku3a(k2p2: number): Caxef2["vaku3a"] {
    return ( saxe ) => {
        const tlakakK2p2 = saxe[saxe.length - 0o1];
        const k2feSe = tlakakK2p2 >= K2FE_K2P2 && tlakakK2p2 <= K2FE_SAXE;
        return k2feSe ? [ ...saxe, k2p2 ] : [ ...xezSaxe(saxe), K2FE_SAXE, k2p2 ];
    };
}

const kp6teVaku3a = ( k2p2: number ): Caxef2["vaku3a"] => ( saxe ) => [ ...xezSaxe(saxe), k2p2 ];

/* j͑ʃ'ᴜ ſɭw ſ̀ȷᴜ ʌ ſɭɘэ ɭʃɔ ⟅
    @param caxef2 ( Caxef2 ) - ſɭɘэ ɭʃɔ. */
function caxef2Vaku3a(caxef2: Caxef2): void {
    if ( ipaSe ) {
        ipaKek.setRangeText(caxef2.ipa, ipaKek.selectionStart, ipaKek.selectionEnd, "end");
        ipaXafa();
        return;
    }
    const k61e = gek2fVefal();
    const n2k = gek2fN2k >= 0o0 && gek2fN2k <= k61e.length ? gek2fN2k : k61e.length;
    const saxe = String.fromCodePoint(...caxef2.vaku3a(gek2fK2p2(k61e.slice(0o0, n2k))));
    gek2fKek.focus();
    gek2fK2f(saxe + k61e.slice(n2k), saxe.length);
    gek2fN2k = saxe.length;
    gek2fXafa();
}

/* ſɭʞɹ ʌ ſɟᴜ ſᶘɹ }ʃᴜ ⟅
    @param kuba ( Element ) - ſɟᴜ ſᶘɹ }ʃᴜ j͑ʃᴜꞇ ʌ ɭʃᴜ̩ᴜ j͐ʃᴜ.
    @param caxef2Csara ( Caxef2[] ) - ſɭɘэ ɭʃɔ. */
function ca12naKf2(kuba: Element, caxef2Csara: Caxef2[]): void {
    kuba.append(...caxef2Csara.map(( caxef2 ) => {
        const ca12na = document.createElement("button");
        const gek2f = document.createElement("span");
        const xez = document.createElement("span");
        ca12na.type = "button";
        gek2f.setAttribute("vop2-haga", HAGA);
        xez.className = "cepufalxez";
        xez.textContent = String.fromCodePoint(...caxef2.k2p2Csara);
        gek2f.append(xez);
        ca12na.append(gek2f);
        if ( caxef2.ipa.trim() ) {
            const ipa = document.createElement("span");
            ipa.className = "kogawee25e";
            ipa.textContent = caxef2.ipa.trim();
            ca12na.append(ipa);
            ca12na.title = caxef2.ipa.trim();
        }
        ca12na.addEventListener("pointerdown", ( c2x ) => c2x.preventDefault());
        ca12na.addEventListener("click", () => caxef2Vaku3a(caxef2));
        return ca12na;
    }));
}

for ( const kuba of document.querySelectorAll<HTMLElement>("[data-ketu]") ) {
    const ketuCsara = Object.keys(KETU_IPA).map(Number).filter(( k2p2 ) => k2p2 !== QUN2_KETU && kuba.dataset.ketu!.includes(( k2p2 & 0xF ).toString()));
    ca12naKf2(kuba, ketuCsara.map(( k2p2 ) => ({ k2p2Csara: [ KETU_WUK2 + k2p2 ], ipa: KETU_IPA[k2p2][0o0], vaku3a: ketuVaku3a(k2p2) })));
}
ca12naKf2(kekQuq("waja-csara"), Object.keys(WAJA_IPA).map(Number).map(( k2p2 ) => ({ k2p2Csara: [ KETU_WUK2 + QUN2_KETU, WAJA_K2P2 + k2p2 ], ipa: WAJA_IPA[k2p2], vaku3a: wajaVaku3a(k2p2) })));
ca12naKf2(kekQuq("tete-csara"), Object.keys(TETE_IPA).map(Number).map(( tete ) => ({ k2p2Csara: [ KETU_TETE, TETE_WUK2 + tete ], ipa: TETE_IPA[tete], vaku3a: teteVaku3a(tete) })));
ca12naKf2(kekQuq("j2wa-csara"), [ ...qacepuKf2(K2FE_TETE, K2FE_TETE + J2WA_VEM2 - 0o1), ...qacepuKf2(TETE_WUK2 + 0x30, TETE_WUK2 + J2WA_TETE - 0o1), TETE_WUK2 + BAJ2WA_TETE ].map(( k2p2 ) => ({
    k2p2Csara: [ KETU_WUK2 + QUN2_KETU, k2p2 ],
    ipa: ipaKf2(KETU_WUK2 + QUN2_KETU, k2p2, WAJA_K2P2).replace(WAJA_IPA[0x00], ""),
    vaku3a: j2waVaku3a(k2p2)
})));
ca12naKf2(kekQuq("tlakak-csara"), [ KEF_K2P2, ...qacepuKf2(KP6TE_K2P2, KP6TE_K2P2 + TLAKAK_VEM2 - 0o1), ...KP6TE_CSARA.flatMap(( [ saxe, tlakak ] ) => qacepuKf2(saxe, tlakak)) ].map(( k2p2 ) => ({
    k2p2Csara: [ k2p2 ],
    ipa: k2p2 === KEF_K2P2 ? " " : ipaKf2(KETU_WUK2 + QUN2_KETU, WAJA_K2P2, k2p2).replace(WAJA_IPA[0x00], ""),
    vaku3a: kp6teVaku3a(k2p2)
})));
ca12naKf2(kekQuq("k2fe-csara"), [
    ...qacepuKf2(K2FE_K2P2, K2FE_K2P2 + K2FE_SEFINI - 0o1).map(( k2p2 ) => ({ k2p2Csara: [ k2p2 ], ipa: " " + ipaKf2(k2p2), vaku3a: k2feVaku3a(k2p2) })),
    ...K2FE_CSARA.flatMap(( [ saxe, tlakak ] ) => qacepuKf2(saxe, tlakak)).map(( k2p2 ) => ({ k2p2Csara: [ k2p2 ], ipa: "", vaku3a: ( saxeCsara: number[] ) => [ ...saxeCsara, k2p2 ] }))
]);

kekQuq<HTMLElement>("xez").addEventListener("pointerdown", ( c2x ) => c2x.preventDefault());
kekQuq<HTMLElement>("xez").addEventListener("click", () => caxef2Vaku3a({ k2p2Csara: [], ipa: ".", vaku3a: xezSaxe }));

// ⟪ ʃᴜͷ̗ 🎚️ ⟫

type K6taniKsaka = Exclude<keyof Bal, "qoxa">;

const VE3AQ_KSAKA = "ca-safe";
const K6TANI_CSARA = Object.keys(BAL_CSARA.g2mo0).filter(( ksaka ) => ksaka !== "qoxa") as K6taniKsaka[];
const SOST2_VEM2 = BAL_TLAKAK / 0o2;
const bal: Bal = balTbo(BAL_CSARA.g2mo0);
const ve3aqCsara: Record<string, Bal> = {};

/* ɭʃɀɜ ʌ ʃᴜͷ̗ ⟅
    @param saxe ( Partial<Bal> ) - ʃᴜͷ̗.
@returns ʃᴜͷ̗ */
function balTbo(saxe: Partial<Bal>): Bal {
    const plosteq = ( kek: unknown, taj2: number ) => Number.isFinite(kek) ? Math.max(0o0, Math.min(BAL_TLAKAK, Math.round(kek as number))) : taj2;
    const pu1e0ni = { ...BAL_CSARA.g2mo0, qoxa: Array.from({ length: QOXA_VEM2 }, ( _kek, n2k ) => plosteq(saxe.qoxa?.[n2k], SOST2_VEM2)) };
    for ( const ksaka of K6TANI_CSARA ) pu1e0ni[ksaka] = plosteq(saxe[ksaka], pu1e0ni[ksaka]);
    return pu1e0ni;
}

function balManus(saxe: Bal, ksoz: Bal): boolean {
    return K6TANI_CSARA.every(( ksaka ) => saxe[ksaka] === ksoz[ksaka]) && saxe.qoxa.every(( kek, n2k ) => kek === ksoz.qoxa[n2k]);
}

function k61eK2f(kek: Element, k61e: string): void {
    const xez = document.createTextNode(k61e);
    kek.replaceChildren(xez);
    if ( document.body.classList.contains("cepufal") ) sakaHaxez(xez);
}

const K2FE_GEK2F = [ "ɔ", "ı", "ɿ", "ц", "э", "ꞟ", "ɩ", "ƨ" ];
const k2feK61e = ( vem2: number ): string => skakefK2fe([ ...vem2.toString(0o10) ].map(( k2fe ) => K2FE_GEK2F[Number(k2fe)]).join(""));

/* ſɭɹʞ ʌ ʃᴜͷ̗ ⟅ */
function balK2f(): void {
    for ( const ksaka of K6TANI_CSARA ) {
        kekQuq<HTMLInputElement>(ksaka).value = String(bal[ksaka]);
        k61eK2f(document.querySelector(`output[for="${ksaka}"]`)!, k2feK61e(bal[ksaka]));
    }
    for ( const ca12na of document.querySelectorAll<HTMLElement>("[data-bal]") ) ca12na.setAttribute("aria-pressed", String(balManus(bal, balTbo(BAL_CSARA[ca12na.dataset.bal!]))));
    for ( const ca12na of ve3aqCsaraKek.children ) ca12na.setAttribute("aria-pressed", String(balManus(bal, ve3aqCsara[( ca12na as HTMLElement ).title])));
    vaweKek.disabled = !ve3aqCsaraKek.querySelector("[aria-pressed=\"true\"]");
    qoxaK2f();
}

function balVe3aq(): void {
    try {
        localStorage.setItem(VE3AQ_KSAKA, JSON.stringify({ bal, ve3aqCsara }));
    } catch {
        return;
    }
}

function balSaka(ksoz: Bal): void {
    Object.assign(bal, ksoz, { qoxa: [ ...ksoz.qoxa ] });
    balK2f();
    balVe3aq();
}

function ve3aqK2f(): void {
    ve3aqCsaraKek.replaceChildren(...Object.keys(ve3aqCsara).map(( ksaka ) => {
        const ca12na = document.createElement("button");
        ca12na.type = "button";
        ca12na.title = ksaka;
        k61eK2f(ca12na, ksaka);
        ca12na.addEventListener("click", () => balSaka(ve3aqCsara[ksaka]));
        return ca12na;
    }));
}

for ( const ksaka of K6TANI_CSARA ) {
    kekQuq<HTMLInputElement>(ksaka).addEventListener("input", ( c2x ) => balSaka({ ...bal, [ksaka]: Number(( c2x.target as HTMLInputElement ).value) }));
}
for ( const ca12na of document.querySelectorAll<HTMLElement>("[data-bal]") ) {
    ca12na.addEventListener("click", () => balSaka(balTbo(BAL_CSARA[ca12na.dataset.bal!])));
}
kekQuq<HTMLElement>("ve3aq").addEventListener("click", () => {
    const ksaka = ve3aqKsakaKek.value.trim();
    if ( !ksaka ) {
        ve3aqKsakaKek.focus();
        return;
    }
    ve3aqCsara[ksaka] = balTbo(bal);
    ve3aqKsakaKek.value = "";
    ve3aqK2f();
    balSaka(bal);
});
vaweKek.addEventListener("click", () => {
    const ca12na = ve3aqCsaraKek.querySelector<HTMLElement>("[aria-pressed=\"true\"]");
    if ( ca12na ) delete ve3aqCsara[ca12na.title];
    ve3aqK2f();
    balSaka(bal);
});

// ⟪ ᶅſэ ſ͕ɭᴜ j͑ʃᴜꞇ ʌ ſ͕ɭɜ ı],ᴜ 👄 ⟫

interface Raqa {
    kubaSefini: number;
    kubaL6da: number;
    sakSefini: number;
    sakL6da: number;
}

const SVG = "http://www.w3.org/2000/svg";
const Q6H6_TLAKAK = 0o21;
const FKABE_TLAKAK = 0o35;
const Q6H6_SEFINI = 0o260;
const Q6H6_L6DA = 0o310;
const KEK_SAHAK = 0o54 / 0o10;
const FKABE_KEK = ( FKABE_TLAKAK - Q6H6_TLAKAK ) * KEK_SAHAK * 0o2 / Math.PI;
const SOZA_KEK = 0o16;
const L6DA_KEK = 0o13;
const L6DA_TLAKAK = 0o60;
const QOXA_XAFA = 0o46 / 0o40;
const TAJ2_WAJA = 0x25;

const tahaqKek = kekQuq<SVGSVGElement>("w6qa-tahaq");
const nazanuKek = kekQuq<SVGPathElement>("nazanu");
const s2m2Kek = kekQuq<SVGPathElement>("w6qa-s2m2");
const sozaKek = kekQuq<SVGPathElement>("w6qa-soza");
const slalKek = kekQuq<SVGPathElement>("slal");
const balanuKek = kekQuq<SVGCircleElement>("balanu");
const sost2Slal = WAJA_SLAL[TAJ2_WAJA];
const sost2W6qa = new Float64Array(W6QA_KEK);

function raqaKf2(raqa: number): Raqa {
    const kubaL6da = Q6H6_L6DA - Q6H6_TLAKAK * KEK_SAHAK;
    if ( raqa <= Q6H6_TLAKAK ) return { kubaSefini: Q6H6_SEFINI, kubaL6da: Q6H6_L6DA - raqa * KEK_SAHAK, sakSefini: 0o1, sakL6da: 0o0 };
    if ( raqa >= FKABE_TLAKAK ) return { kubaSefini: Q6H6_SEFINI - FKABE_KEK - ( raqa - FKABE_TLAKAK ) * KEK_SAHAK, kubaL6da: kubaL6da - FKABE_KEK, sakSefini: 0o0, sakL6da: -0o1 };
    const fkabe = ( raqa - Q6H6_TLAKAK ) / ( FKABE_TLAKAK - Q6H6_TLAKAK ) * Math.PI / 0o2;
    const sakSefini = Math.cos(fkabe);
    const sakL6da = -Math.sin(fkabe);
    return { kubaSefini: Q6H6_SEFINI - FKABE_KEK + FKABE_KEK * sakSefini, kubaL6da: kubaL6da + FKABE_KEK * sakL6da, sakSefini, sakL6da };
}

const RAQA_CSARA = Array.from({ length: W6QA_KEK }, ( _kek, raqa ) => raqaKf2(raqa));
const l6daKf2 = ( w6qa: number ): number => SOZA_KEK - Math.min(L6DA_TLAKAK, L6DA_KEK * Math.sqrt(w6qa));
const n2kKf2 = ( { kubaSefini, kubaL6da, sakSefini, sakL6da }: Raqa, l6da: number ): [ number, number ] => [ kubaSefini + sakSefini * l6da, kubaL6da + sakL6da * l6da ];
const sakKf2 = ( csara: number[][] ): string => csara.map(( n2k ) => n2k.map(( kek ) => kek.toFixed(0o1)).join(" ")).join(" L ");
const SOZA_CSARA = RAQA_CSARA.map(( raqa ) => n2kKf2(raqa, SOZA_KEK));

/* ſɭɹʞ ʌ ɭʃᴜ ֭ſɭᴜȝ ⟅
    @param w6qa ( ArrayLike<number> ) - ᶅſэ ſ͕ɭᴜ.
    @param k6ha ( number = 0o0 , optional ) - ſɭэ ֭ſɭᴜ.
    @param balVem2 ( number = 0o0 , optional ) - ʃᴜͷ̗. */
function tahaqK2f(w6qa: ArrayLike<number>, k6ha = 0o0, balVem2 = 0o0): void {
    const slalCsara = RAQA_CSARA.map(( raqa, n2k ) => n2kKf2(raqa, l6daKf2(w6qa[n2k])));
    slalKek.setAttribute("d", "M " + sakKf2(slalCsara));
    s2m2Kek.setAttribute("d", "M " + sakKf2([ ...SOZA_CSARA, ...slalCsara.reverse() ]) + " Z");
    nazanuKek.setAttribute("stroke-opacity", ( 0o1 / 0o10 + Math.min(0o1, k6ha) * 0o5 / 0o10 ).toFixed(0o3));
    balanuKek.setAttribute("fill-opacity", ( 0o1 / 0o10 + Math.min(0o1, balVem2) * 0o7 / 0o10 ).toFixed(0o3));
}

sozaKek.setAttribute("d", "M " + sakKf2(SOZA_CSARA));
nazanuKek.setAttribute("d", "M 178 70 C 182 32 140 28 58 28");

const qoxaRaqa = Array.from({ length: QOXA_VEM2 }, ( _kek, n2k ) => Math.round(n2k * ( W6QA_KEK - 0o1 ) / ( QOXA_VEM2 - 0o1 )));
const qoxaCsara = qoxaRaqa.map(( raqa, n2k ) => {
    const kek = document.createElementNS(SVG, "circle");
    const kekCsara = { r: "6", fill: "currentColor", stroke: "currentColor", "stroke-width": "12", "stroke-opacity": "0", "pointer-events": "all", tabindex: "0", role: "slider", "aria-valuemin": "0", "aria-valuemax": String(BAL_TLAKAK), "aria-label": k2feK61e(n2k + 0o1) };
    for ( const [ ksaka, vem2 ] of Object.entries(kekCsara) ) kek.setAttribute(ksaka, vem2);
    const qoxaSaka = ( vem2: number ) => {
        const qoxa = [ ...bal.qoxa ];
        qoxa[n2k] = Math.max(0o0, Math.min(BAL_TLAKAK, Math.round(vem2)));
        balSaka({ ...bal, qoxa });
    };
    kek.addEventListener("touchstart", ( c2x ) => c2x.preventDefault(), { passive: false });
    kek.addEventListener("pointerdown", ( c2x ) => kek.setPointerCapture(c2x.pointerId));
    kek.addEventListener("pointermove", ( c2x ) => {
        if ( !kek.hasPointerCapture(c2x.pointerId) ) return;
        const n2kKek = new DOMPoint(c2x.clientX, c2x.clientY).matrixTransform(tahaqKek.getScreenCTM()!.inverse());
        const { kubaSefini, kubaL6da, sakSefini, sakL6da } = RAQA_CSARA[raqa];
        const l6da = SOZA_KEK - ( n2kKek.x - kubaSefini ) * sakSefini - ( n2kKek.y - kubaL6da ) * sakL6da;
        w6qaKf2(sost2Slal, SOST2_QOXA, sost2W6qa);
        const vem2 = 0o2 * Math.log(Math.max(0o1, l6da) / ( L6DA_KEK * Math.sqrt(sost2W6qa[raqa]) )) / QOXA_XAFA;
        qoxaSaka(SOST2_VEM2 * ( 0o1 + vem2 ));
    });
    kek.addEventListener("keydown", ( c2x ) => {
        const xafa = ( { ArrowUp: -0o4, ArrowRight: -0o4, ArrowDown: 0o4, ArrowLeft: 0o4 } as Record<string, number> )[c2x.key];
        if ( !xafa ) return;
        c2x.preventDefault();
        qoxaSaka(bal.qoxa[n2k] + xafa);
    });
    tahaqKek.append(kek);
    return kek;
});
const SOST2_QOXA = bal.qoxa.map(() => SOST2_VEM2);

function qoxaK2f(): void {
    w6qaKf2(sost2Slal, bal.qoxa, sost2W6qa);
    qoxaCsara.forEach(( kek, n2k ) => {
        const [ kubaSefini, kubaL6da ] = n2kKf2(RAQA_CSARA[qoxaRaqa[n2k]], l6daKf2(sost2W6qa[qoxaRaqa[n2k]]));
        kek.setAttribute("cx", kubaSefini.toFixed(0o1));
        kek.setAttribute("cy", kubaL6da.toFixed(0o1));
        kek.setAttribute("aria-valuenow", String(bal.qoxa[n2k]));
    });
    if ( !safeSe ) tahaqK2f(sost2W6qa);
}

kekQuq<HTMLElement>("tosax").addEventListener("click", () => balSaka({ ...bal, qoxa: SOST2_QOXA }));

// ⟪ j͑ʃᴜ ſȷɔ 🔊 ⟫

const SEHE_X6MI = 0o135600;
const KUFU_STIH2 = 0o3 / 0o10;
const KOBE_STIH2 = 0o2;
const KOL2_STIH2 = 0o1 / 0o40;
const PLOSTEQ_STIH2 = 0o40;
let x6miKuba: AudioContext | null = null;
let las: GainNode | null = null;
let safeN2k = 0o0;
let safeSe = false;
let tahaqCsara: Tahaq[] = [];

const nalStih2 = ( stih2: number ): Promise<void> => new Promise(( tlakak ) => setTimeout(tlakak, stih2));

/* ſɭʞɹ ʌ ʃᴜͷ̗ ʌ ɭl̀э ʃɜ j͐ʃɔ ⟅
    @param l2ha ( Kef[] ) - ʃɜ j͐ʃɔ.
    @param seheX6mi ( number ) - j͑ʃɔ ֭ſɭɔ }ʃꞇ.
@returns ʃᴜͷ̗ */
function* x2paX6mi(l2ha: Kef[], seheX6mi: number): Generator<X6mi> {
    let saxe = 0o0;
    while ( saxe < l2ha.length ) {
        const n2k = l2ha.findIndex(( kef, kefN2k ) => kefN2k >= saxe && kef.tlakak >= 0o0);
        const tlakak = n2k < 0o0 ? l2ha.length : n2k + 0o1;
        const stih2Csara = stih2Kf2(l2ha.slice(saxe, tlakak), { seheni: 0o2 ** ( ( bal.seheni - SOST2_VEM2 ) / SOST2_VEM2 ), j2waSefini: bal.j2waSefini / SOST2_VEM2 });
        const haseStih2 = bal.hase > 0o0 ? HASE_STIH2 : 0o0;
        let vem2 = 0o0;
        for ( const kek of balKf2(stih2Csara, () => bal, seheX6mi, 0o1 + Math.floor(Math.random() * 0o7777777)) ) {
            const kekSaxe = vem2 / seheX6mi;
            vem2 += kek.x6mi.length;
            yield { x6mi: kek.x6mi, tahaqCsara: kek.tahaqCsara.map(( tahaq ) => ({ ...tahaq, stih2: tahaq.stih2 + haseStih2 - kekSaxe })) };
        }
        saxe = tlakak;
    }
}

function tahaqXafa(): void {
    if ( !safeSe || !x6miKuba ) {
        tahaqK2f(sost2W6qa);
        return;
    }
    while ( tahaqCsara.length > 0o1 && tahaqCsara[0o1].stih2 <= x6miKuba.currentTime ) tahaqCsara.shift();
    if ( tahaqCsara.length && tahaqCsara[0o0].stih2 <= x6miKuba.currentTime ) tahaqK2f(tahaqCsara[0o0].w6qa, tahaqCsara[0o0].k6ha, tahaqCsara[0o0].bal);
    requestAnimationFrame(tahaqXafa);
}

function safeSaka(ksoz: boolean): void {
    safeSe = ksoz;
    safeKek.setAttribute("aria-pressed", String(ksoz));
    kol2Kek.disabled = !ksoz;
}

/* ſɭɜ j͐ʃɹ ʌ ʃᴜͷ̗ ⟅ */
function kol2(): void {
    safeN2k++;
    tahaqCsara = [];
    if ( las && x6miKuba ) {
        const kekLas = las;
        kekLas.gain.setTargetAtTime(0o0, x6miKuba.currentTime, KOL2_STIH2 / 0o4);
        setTimeout(() => kekLas.disconnect(), 0o1000);
    }
    las = null;
    safeSaka(false);
}

/* j͑ʃᴜ ſȷɔ ʌ ı],ɹ ſןᴜ ⟅ */
async function safe(): Promise<void> {
    kol2();
    const kekX2pa = x2pa;
    if ( !kekX2pa.length ) return;
    const kekN2k = ++safeN2k;
    const kuba = x6miKuba ??= new AudioContext();
    safeSaka(true);
    await kuba.resume();
    if ( kekN2k !== safeN2k ) return;
    const kekLas = las = kuba.createGain();
    kekLas.connect(kuba.destination);
    let stih2 = kuba.currentTime + 0o1 / 0o20;
    let saxeStih2 = performance.now();
    requestAnimationFrame(tahaqXafa);
    for ( const { x6mi, tahaqCsara: kekCsara } of x2paX6mi(kekX2pa, kuba.sampleRate) ) {
        if ( !x6mi.length ) continue;
        const kekKuba = kuba.createBuffer(0o1, x6mi.length, kuba.sampleRate);
        kekKuba.copyToChannel(x6mi as Float32Array<ArrayBuffer>, 0o0);
        const kek = kuba.createBufferSource();
        kek.buffer = kekKuba;
        kek.connect(kekLas);
        stih2 = Math.max(stih2, kuba.currentTime + 0o1 / 0o200);
        kek.start(stih2);
        const saxe = stih2;
        tahaqCsara.push(...kekCsara.map(( tahaq ) => ({ ...tahaq, stih2: tahaq.stih2 + saxe })));
        stih2 += kekKuba.duration;
        const kufu = stih2 - kuba.currentTime - ( document.hidden ? KOBE_STIH2 : KUFU_STIH2 );
        if ( kufu > 0o0 || performance.now() - saxeStih2 > PLOSTEQ_STIH2 ) {
            await nalStih2(Math.max(0o0, kufu * 0o1750));
            saxeStih2 = performance.now();
        }
        if ( kekN2k !== safeN2k ) return;
    }
    await nalStih2(( stih2 - kuba.currentTime ) * 0o1750);
    if ( kekN2k === safeN2k ) kol2();
}

/* ſɭʞɹ j͐ʃ ʌ ʃɜ j͐ʃɔ j͑ʃᴜꞇ ʌ ſɟᴜ j͑ʃ'ɜ ſןɹ ⟅
    @param x6miCsara ( Float32Array[] ) - ʃɜ j͐ʃɔ.
@returns ſɟᴜ j͑ʃ'ɜ ſןɹ */
function x6miCavop2(x6miCsara: Float32Array[]): Blob {
    const vem2 = x6miCsara.reduce(( l2ha, x6mi ) => l2ha + x6mi.length, 0o0) * 0o2;
    const kuba = new DataView(new ArrayBuffer(0o54 + vem2));
    const kefK2f = ( raqa: number, kef: string ) => [ ...kef ].forEach(( caxef2, n2k ) => kuba.setUint8(raqa + n2k, caxef2.charCodeAt(0o0)));
    kefK2f(0o0, "RIFF");
    kuba.setUint32(0o4, 0o44 + vem2, true);
    kefK2f(0o10, "WAVEfmt ");
    kuba.setUint32(0o20, 0o20, true);
    kuba.setUint16(0o24, 0o1, true);
    kuba.setUint16(0o26, 0o1, true);
    kuba.setUint32(0o30, SEHE_X6MI, true);
    kuba.setUint32(0o34, SEHE_X6MI * 0o2, true);
    kuba.setUint16(0o40, 0o2, true);
    kuba.setUint16(0o42, 0o20, true);
    kefK2f(0o44, "data");
    kuba.setUint32(0o50, vem2, true);
    let raqa = 0o54;
    for ( const x6mi of x6miCsara ) {
        for ( const kek of x6mi ) {
            kuba.setInt16(raqa, Math.max(-0o1, Math.min(0o1, kek)) * 0o77777, true);
            raqa += 0o2;
        }
    }
    return new Blob([ kuba.buffer ], { type: "audio/wav" });
}

/* ſ͕ɭwc̭ ſɭɹ ʌ ʃᴜͷ̗ ⟅ */
async function qumk2(): Promise<void> {
    if ( !x2pa.length ) return;
    qumk2Kek.disabled = true;
    const x6miCsara: Float32Array[] = [];
    let saxeStih2 = performance.now();
    for ( const { x6mi } of x2paX6mi(x2pa, SEHE_X6MI) ) {
        x6miCsara.push(x6mi);
        if ( performance.now() - saxeStih2 > PLOSTEQ_STIH2 ) {
            await nalStih2(0o0);
            saxeStih2 = performance.now();
        }
    }
    const c2kKek = document.createElement("a");
    c2kKek.href = URL.createObjectURL(x6miCavop2(x6miCsara));
    c2kKek.download = "ſɟᴜ j͑ʃᴜ ſȷɔ.wav";
    c2kKek.click();
    setTimeout(() => URL.revokeObjectURL(c2kKek.href), 0o20000);
    qumk2Kek.disabled = false;
}

safeKek.addEventListener("click", () => void safe());
kol2Kek.addEventListener("click", kol2);
qumk2Kek.addEventListener("click", () => void qumk2());

// ⟪ j͑ʃᴜ ı],ɔ 🌱 ⟫

try {
    const saxe = JSON.parse(localStorage.getItem(VE3AQ_KSAKA) ?? "{}") as { bal?: Partial<Bal>; ve3aqCsara?: Record<string, Partial<Bal>> };
    for ( const [ ksaka, kek ] of Object.entries(saxe.ve3aqCsara ?? {}) ) ve3aqCsara[ksaka] = balTbo(kek);
    if ( saxe.bal ) Object.assign(bal, balTbo(saxe.bal));
} catch {
    localStorage.removeItem(VE3AQ_KSAKA);
}
ve3aqK2f();
balK2f();
gek2fSaka();

// ⟨ ʃᴜͷ̗ ꞁȷ̀ᴜꞇ ʌ j͑ʃᴜ ı],ɔ 🌀 ⟩
( window.requestIdleCallback ?? window.setTimeout )(() => {
    const stih2Csara = stih2Kf2(ipaX2pa("a"), { seheni: 0o2, j2waSefini: 0o1 });
    for ( const kek of balKf2(stih2Csara, () => BAL_CSARA.g2mo0, SEHE_X6MI) ) if ( kek.x6mi.length === 0o0 ) break;
});
