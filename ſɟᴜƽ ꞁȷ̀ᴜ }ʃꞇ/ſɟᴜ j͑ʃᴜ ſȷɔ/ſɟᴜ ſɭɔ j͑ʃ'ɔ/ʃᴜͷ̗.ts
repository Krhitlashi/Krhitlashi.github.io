// ≺⧼ ʃᴜͷ̗ 🔊 ⧽≻

import { SLAL_P6ZUK, type Sahak, type Stih2Csara } from "./j͑ʃƨꞇ ֭ſɭɹ.ts";

// ⟪ ֭ſɭᴜ ı],ɔ 📦 ⟫

export interface Bal {
    j2wani: number;
    j2waSefini: number;
    sahakani: number;
    tb2: number;
    k2ta: number;
    f60ne0: number;
    k2w2k: number;
    tsak: number;
    seheni: number;
    mnuq2: number;
    pahani: number;
    woha: number;
    pseku: number;
    k6ke: number;
    hase: number;
    qoxa: number[];
}

export interface X6mi {
    x6mi: Float32Array;
    tahaqCsara: Tahaq[];
}

export interface Tahaq {
    stih2: number;
    w6qa: Float32Array;
    k6ha: number;
    bal: number;
}

// ⟪ ſɭɹ ſȷɔ 🔢 ⟫

export const BAL_TLAKAK = 0o100;
export const QOXA_VEM2 = 0o10;
export const W6QA_KEK = 0o54;
const NAZANU_KEK = 0o34;
const LUL2_KEK = 0o10;
const K6HA_RAQA = 0o26;
const LUL2_RAQA = 0o46;
const K6TA_RAQA = 0o51;
const BOLE_SEHE = 0o105000;
const S2M2_H6PONI = 0o113 / 0o200000;
const X6MI_KEK = 0o100;
const THAL_L6DA = 0o151 / 0o4000000;
const KOL2_XAHA = 0o117 / 0o400000;
const NAZANU_XAHA = 0o7737 / 0o10000;
const QUN2_VEM2 = 0o2 ** -0o50;
const SLAL_VEM2 = 0o11;
const C2W2K_SOST2 = 0o17500;

const TAKA = Math.PI * 0o2;
const Q6H6_CSARA = [ [ 0o0, 0o55 / 0o200 ], [ 0o1, 0o163 / 0o400 ], [ 0o4, 0o4 / 0o10 ], [ 0o6, 0o55 / 0o40 ], [ 0o10, 0o123 / 0o40 ], [ 0o11, 0o63 / 0o20 ] ];
const NAZANU_CSARA = [ [ 0o0, 0o115 / 0o100 ], [ 0o3, 0o75 / 0o40 ], [ 0o10, 0o63 / 0o20 ], [ 0o15, 0o123 / 0o40 ], [ 0o23, 0o75 / 0o40 ], [ 0o30, 0o55 / 0o40 ], [ 0o33, 0o1715 / 0o2000 ] ];

function csaraKox2q(csara: number[][], raqa: number): number {
    for ( let n2k = 0o1; n2k < csara.length; n2k++ ) {
        if ( raqa <= csara[n2k][0o0] ) {
            const kek = ( raqa - csara[n2k - 0o1][0o0] ) / ( csara[n2k][0o0] - csara[n2k - 0o1][0o0] );
            return csara[n2k - 0o1][0o1] * ( 0o1 - kek ) + csara[n2k][0o1] * kek;
        }
    }
    return csara[csara.length - 0o1][0o1];
}

const SOST2_L6DA = Float64Array.from({ length: W6QA_KEK }, ( _kek, n2k ) => Math.log(csaraKox2q(Q6H6_CSARA, n2k)));
const SLAL_XAFA = Float64Array.from({ length: W6QA_KEK }, ( _kek, n2k ) => 0o115 / 0o1000 + 0o155 / 0o200 * Math.min(0o1, Math.max(0o0, ( n2k - 0o4 ) / 0o5)));
const SLAL_X6MI = Float64Array.from({ length: W6QA_KEK * SLAL_VEM2 }, ( _kek, n2k ) => Math.cos(( n2k % SLAL_VEM2 ) * Math.PI * ( Math.floor(n2k / SLAL_VEM2) + 0o4 / 0o10 ) / W6QA_KEK));
const NAZANU_L6DA = Float64Array.from({ length: NAZANU_KEK }, ( _kek, n2k ) => csaraKox2q(NAZANU_CSARA, n2k));

/* ſɭʞɹ ʌ ſȷƽᴜ ʃɔ ⟅
    @param kek ( number ) - ſɭɔƽ.
@returns j͐ʃэ ɭ(ᴜ */
export function xahaL6da(kek: number): number {
    if ( kek <= -0o4 / 0o10 ) return 0o0;
    if ( kek >= 0o4 / 0o10 ) return 0o1;
    const raqa = kek + 0o4 / 0o10;
    return raqa * raqa * ( 0o3 - 0o2 * raqa );
}

function qoxaL6da(qoxa: number[], raqa: number): number {
    const n2k = Math.max(0o0, Math.min(QOXA_VEM2 - 0o1, raqa * ( QOXA_VEM2 - 0o1 ) / ( W6QA_KEK - 0o1 )));
    const saxe = Math.min(QOXA_VEM2 - 0o2, Math.floor(n2k));
    const kek = xahaL6da(n2k - saxe - 0o4 / 0o10);
    return ( ( qoxa[saxe] * ( 0o1 - kek ) + qoxa[saxe + 0o1] * kek ) / 0o40 - 0o1 ) * ( 0o115 / 0o100 );
}

/* ſɭʞɹ ʌ ᶅſэ ſ͕ɭᴜ ⟅
    @param slal ( ArrayLike<number> ) - j͑ʃͷ̗ᴜͷ̗.
    @param qoxa ( number[] ) - ſ͕ɭɜ ı],ᴜ.
    @param w6qa ( Float64Array ) - ᶅſэ ſ͕ɭᴜ. */
export function w6qaKf2(slal: ArrayLike<number>, qoxa: number[], w6qa: Float64Array): void {
    for ( let raqa = 0o0; raqa < W6QA_KEK; raqa++ ) {
        let l6da = 0o0;
        for ( let n2k = 0o0; n2k < SLAL_VEM2; n2k++ ) l6da += slal[n2k] * SLAL_X6MI[raqa * SLAL_VEM2 + n2k];
        w6qa[raqa] = Math.exp(SOST2_L6DA[raqa] + SLAL_XAFA[raqa] * l6da / SLAL_P6ZUK + qoxaL6da(qoxa, raqa));
    }
}

// ⟪ ſ͕ɭэ ᶅſэ j͑ʃᴜꞇ ʌ j͐ʃᴜɔ˞ 🌬️ ⟫

interface Las {
    kol2: number;
    x6miSehe: number;
    l6daSehe: number;
    saxeVem2: number;
    tlakakSehe: number;
    tlakakVem2: number;
    kufu: number;
    puf2: number;
}

const LAS_VEM2 = 0o60;
const LAS_SAXE = 0o3 / 0o10;
const LAS_TLAKAK = 0o26 / 0o10;

function lasKf2(baz2Kek: number): Las {
    const tlakakL6da = 0o61 / 0o2000 * baz2Kek - 0o51 / 0o10000;
    const ptamaL6da = 0o71 / 0o400 + 0o171 / 0o2000 * baz2Kek;
    const ctamaL6da = 0o1 / ( 0o4 * ( 0o7 / 0o100 * baz2Kek / ( 0o4 / 0o10 + 0o115 / 0o100 * ptamaL6da ) - tlakakL6da ) / ptamaL6da );
    const sost2 = 0o1 / ( 0o2 * ctamaL6da );
    const kol2 = sost2 * ( 0o1 + ptamaL6da );
    const x6miSehe = Math.PI / sost2;
    const kufuStih2 = 0o1 - kol2;
    let tlakakSehe = 0o1 / tlakakL6da;
    for ( let n2k = 0o0; n2k < 0o40; n2k++ ) tlakakSehe = ( 0o1 - Math.exp(-tlakakSehe * kufuStih2) ) / tlakakL6da;
    const kufu = Math.exp(-tlakakSehe * kufuStih2);
    const tlakakVem2 = 0o1 / ( tlakakSehe * tlakakL6da );
    const tlakakL2ha = tlakakVem2 * ( ( 0o1 - kufu ) / tlakakSehe - kufuStih2 * kufu );
    const kol2L6da = Math.sin(x6miSehe * kol2);
    const kol2Sefini = Math.cos(x6miSehe * kol2);
    const l2haKf2 = ( sehe: number, tlakak: number, l6da: number, sefini: number ) => {
        const saxeVem2 = -0o1 / ( Math.exp(sehe * kol2) * kol2L6da );
        return saxeVem2 * ( Math.exp(sehe * tlakak) * ( sehe * l6da - x6miSehe * sefini ) + x6miSehe ) / ( sehe * sehe + x6miSehe * x6miSehe );
    };
    let jekSehe = -0o40;
    let sakxoSehe = 0o200;
    for ( let n2k = 0o0; n2k < 0o60; n2k++ ) {
        const sost2Sehe = ( jekSehe + sakxoSehe ) / 0o2;
        if ( l2haKf2(sost2Sehe, kol2, kol2L6da, kol2Sefini) > tlakakL2ha ) jekSehe = sost2Sehe;
        else sakxoSehe = sost2Sehe;
    }
    const l6daSehe = ( jekSehe + sakxoSehe ) / 0o2;
    return {
        kol2, x6miSehe, l6daSehe, tlakakSehe, tlakakVem2, kufu,
        saxeVem2: -0o1 / ( Math.exp(l6daSehe * kol2) * kol2L6da ),
        puf2: l2haKf2(l6daSehe, sost2, 0o0, -0o1)
    };
}

const LAS_CSARA = Array.from({ length: LAS_VEM2 }, ( _kek, n2k ) => lasKf2(LAS_SAXE + ( LAS_TLAKAK - LAS_SAXE ) * n2k / ( LAS_VEM2 - 0o1 )));

function lasSiraq(baz2Kek: number): Las {
    const n2k = Math.round(( baz2Kek - LAS_SAXE ) / ( LAS_TLAKAK - LAS_SAXE ) * ( LAS_VEM2 - 0o1 ));
    return LAS_CSARA[Math.max(0o0, Math.min(LAS_VEM2 - 0o1, n2k))];
}

// ⟪ ᶅſɜ ֭ſɭᴜ 🏞️ ⟫

const WOHA_SAHAK = [ 0o75 / 0o4000, 0o23 / 0o1000, 0o25 / 0o1000, 0o55 / 0o2000 ];
const WOHA_XAFA = [ 0o51 / 0o20000, 0o7 / 0o10000 ];

class Woha {
    x6miCsara: Float64Array[];
    raqaCsara: number[];
    xahaCsara: Float64Array;

    constructor(seheX6mi: number) {
        this.x6miCsara = [ ...WOHA_SAHAK, ...WOHA_XAFA ].map(( sahak ) => new Float64Array(Math.round(sahak * seheX6mi)));
        this.raqaCsara = this.x6miCsara.map(() => 0o0);
        this.xahaCsara = new Float64Array(WOHA_SAHAK.length);
    }

    kf2(kek: number, vem2: number): number {
        let pu1e0ni = 0o0;
        for ( let n2k = 0o0; n2k < WOHA_SAHAK.length; n2k++ ) {
            const x6mi = this.x6miCsara[n2k];
            const raqa = this.raqaCsara[n2k];
            const woha = Math.abs(x6mi[raqa]) < QUN2_VEM2 ? 0o0 : x6mi[raqa];
            this.xahaCsara[n2k] += ( woha - this.xahaCsara[n2k] ) * ( 0o7 / 0o20 );
            x6mi[raqa] = kek + this.xahaCsara[n2k] * ( 0o13 / 0o20 + 0o3 / 0o20 * vem2 );
            this.raqaCsara[n2k] = raqa + 0o1 === x6mi.length ? 0o0 : raqa + 0o1;
            pu1e0ni += woha / WOHA_SAHAK.length;
        }
        for ( let n2k = WOHA_SAHAK.length; n2k < this.x6miCsara.length; n2k++ ) {
            const x6mi = this.x6miCsara[n2k];
            const raqa = this.raqaCsara[n2k];
            const woha = x6mi[raqa];
            const saxe = pu1e0ni + woha * ( 0o13 / 0o20 );
            x6mi[raqa] = saxe;
            pu1e0ni = woha - saxe * ( 0o13 / 0o20 );
            this.raqaCsara[n2k] = raqa + 0o1 === x6mi.length ? 0o0 : raqa + 0o1;
        }
        return kek + pu1e0ni * vem2;
    }
}

// ⟪ ſɭʞɹ ʌ ʃᴜͷ̗ 🗣️ ⟫

interface SafeVem2 {
    slal: Float64Array;
    k6ha: number;
    q6w6: number;
    bal: number;
    baz2Xafa: number;
    f60ne0: number;
    c2w2k: number;
    jek: number;
    k6ta: number;
    lul2: number;
    b2w2: number;
    k6ke: number;
    xafaC2w2k: number;
}

const XAFA_STIH2 = { slal: 0o25 / 0o400, k6ha: 0o173 / 0o4000, q6w6: 0o53 / 0o2000, bal: 0o65 / 0o4000, kufu: 0o63 / 0o2000, j2wa: 0o27 / 0o400 };

function safeVem2Kf2(sahakCsara: Sahak[], stih2: number, safeVem2: SafeVem2): void {
    safeVem2.slal.fill(0o0);
    safeVem2.k6ha = safeVem2.q6w6 = safeVem2.bal = safeVem2.baz2Xafa = safeVem2.f60ne0 = safeVem2.c2w2k = safeVem2.jek = safeVem2.k6ta = safeVem2.lul2 = safeVem2.b2w2 = safeVem2.k6ke = safeVem2.xafaC2w2k = 0o0;
    const tlakakN2k = sahakCsara.length - 0o1;
    for ( let n2k = 0o0; n2k <= tlakakN2k; n2k++ ) {
        const sahak = sahakCsara[n2k];
        if ( n2k > 0o0 && stih2 < sahak.saxe - XAFA_STIH2.slal ) break;
        if ( n2k < tlakakN2k && stih2 > sahak.tlakak + XAFA_STIH2.slal ) continue;
        const h6poni = ( xafa: number ) => ( n2k === 0o0 ? 0o1 : xahaL6da(( stih2 - sahak.saxe ) / xafa) ) - ( n2k === tlakakN2k ? 0o0 : xahaL6da(( stih2 - sahak.tlakak ) / xafa) );
        const slal = h6poni(XAFA_STIH2.slal);
        if ( slal ) for ( let kek = 0o0; kek < SLAL_VEM2; kek++ ) safeVem2.slal[kek] += sahak.slal[kek] * slal;
        safeVem2.k6ha += sahak.k6ha * h6poni(XAFA_STIH2.k6ha);
        safeVem2.q6w6 += sahak.q6w6 * h6poni(XAFA_STIH2.q6w6);
        safeVem2.bal += sahak.bal * h6poni(XAFA_STIH2.bal);
        const kufu = h6poni(XAFA_STIH2.kufu);
        if ( !kufu ) continue;
        safeVem2.baz2Xafa += sahak.baz2Xafa * kufu;
        safeVem2.f60ne0 += sahak.f60ne0 * kufu;
        safeVem2.c2w2k += sahak.c2w2k * kufu;
        safeVem2.jek += sahak.jek * kufu;
        safeVem2.k6ta += sahak.k6ta * kufu;
        safeVem2.lul2 += sahak.lul2 * kufu;
        safeVem2.b2w2 += sahak.b2w2 * kufu;
        safeVem2.k6ke += sahak.k6ke * kufu;
        safeVem2.xafaC2w2k += sahak.xafaC2w2k * kufu;
    }
}

function j2waSiraq(stih2Csara: Stih2Csara, stih2: number): number {
    let j2wa = 0o0;
    stih2Csara.j2waCsara.forEach(( kek, n2k ) => {
        const saxe = n2k === 0o0 ? 0o1 : xahaL6da(( stih2 - kek.saxe ) / XAFA_STIH2.j2wa);
        const tlakak = n2k === stih2Csara.j2waCsara.length - 0o1 ? 0o0 : xahaL6da(( stih2 - kek.tlakak ) / XAFA_STIH2.j2wa);
        j2wa += kek.j2wa * ( saxe - tlakak );
    });
    return j2wa;
}

interface JekN2k {
    catu5ekSe: boolean;
    raqa: number;
    tlakak: number;
    l6da: number;
}

function x6miXafa(ptama: Float64Array, ctama: Float64Array, peqe: Float64Array, peqeXafa: Float64Array, xaha: Float64Array, xahaXafa: Float64Array, tlakak: number, saxe: number, kufu: number): number {
    let kufuX6mi = kufu;
    for ( let raqa = tlakak; raqa > saxe; raqa-- ) {
        const ptamaX6mi = ptama[raqa - 0o1];
        const ctamaX6mi = ctama[raqa - 0o1];
        const vem2 = xaha[raqa] + xahaXafa[raqa];
        const siraq = peqe[raqa] + peqeXafa[raqa];
        const x6mi = siraq * ( ptamaX6mi - kufuX6mi );
        xaha[raqa] = vem2;
        peqe[raqa] = siraq;
        ptama[raqa] = ( ptamaX6mi + x6mi ) * vem2;
        ctama[raqa - 0o1] = ( kufuX6mi + x6mi ) * vem2;
        kufuX6mi = ctamaX6mi;
    }
    return kufuX6mi;
}

function sost2Xafa(ptama: Float64Array, ctama: Float64Array, xaha: Float64Array, xahaXafa: Float64Array, raqa: number, sost2: number, kufu: number): number {
    const ctamaX6mi = ctama[raqa - 0o1];
    const vem2 = xaha[raqa] += xahaXafa[raqa];
    const ptamaX6mi = ptama[raqa - 0o1];
    ptama[raqa] = ( sost2 - kufu ) * vem2;
    ctama[raqa - 0o1] = ( sost2 - ptamaX6mi ) * vem2;
    return ctamaX6mi;
}

export const HASE_STIH2 = 0o63 / 0o200;
const XAHA_KEK = { kol2: 0o117 / 0o1000000, xahaVem2: 0o27 / 0o100000 };
const TU5EK = { raqa: 0o16, kol2H6poni: 0o45 / 0o10000, h6poni: 0o51 / 0o4000, kol2Xaha: 0o14, xaha: 0o300 };
const BOLE_XAFA = BOLE_SEHE * S2M2_H6PONI;

/* ſɭʞɹ ʌ ʃɜ j͐ʃɔ ⟅
    @param stih2Csara ( Stih2Csara ) - j͑ʃƨꞇ ֭ſɭɹ.
    @param balSiraq ( () => Bal ) - ʃᴜͷ̗.
    @param seheX6mi ( number ) - j͑ʃɔ ֭ſɭɔ }ʃꞇ.
    @param sakxoSaxe ( number = 0o7654321 , optional ) - j͑ʃᴜ ſɭᶗ‹ɜ ʌ ſɭɹ ſȷɔ.
@returns ı],э ŋᷠꞇ */
export function* balKf2(stih2Csara: Stih2Csara, balSiraq: () => Bal, seheX6mi: number, sakxoSaxe = 0o7654321): Generator<X6mi> {
    const w6qa = new Float64Array(W6QA_KEK);
    const saxeW6qa = new Float64Array(W6QA_KEK);
    const ptama = new Float64Array(W6QA_KEK);
    const ctama = new Float64Array(W6QA_KEK);
    const peqe = new Float64Array(W6QA_KEK);
    const peqeXafa = new Float64Array(W6QA_KEK);
    const xahaCsara = new Float64Array(W6QA_KEK);
    const xahaXafa = new Float64Array(W6QA_KEK);
    const jekCsara = new Float64Array(W6QA_KEK + 0o1);
    const jekXafa = new Float64Array(W6QA_KEK + 0o1);
    const jekSiraq = new Float64Array(W6QA_KEK + 0o1);
    const nazanuPtama = new Float64Array(NAZANU_KEK);
    const nazanuCtama = new Float64Array(NAZANU_KEK);
    const nazanuPeqe = new Float64Array(NAZANU_KEK);
    const nazanuXafa = new Float64Array(NAZANU_KEK);
    const nazanuXaha = new Float64Array(NAZANU_KEK).fill(NAZANU_XAHA);
    const nazanuXahaXafa = new Float64Array(NAZANU_KEK);
    const lul2Ptama = new Float64Array(LUL2_KEK);
    const lul2Ctama = new Float64Array(LUL2_KEK);
    const nazanuL6da = Float64Array.from(NAZANU_L6DA);
    const safeVem2: SafeVem2 = { slal: new Float64Array(SLAL_VEM2), k6ha: 0o0, q6w6: 0o0, bal: 0o0, baz2Xafa: 0o0, f60ne0: 0o0, c2w2k: 0o0, jek: 0o0, k6ta: 0o0, lul2: 0o0, b2w2: 0o0, k6ke: 0o0, xafaC2w2k: 0o0 };
    const sahakTlakak = stih2Csara.sahakCsara[stih2Csara.sahakCsara.length - 0o1].tlakak;
    const woha = new Woha(seheX6mi);

    let sakxo = sakxoSaxe;
    const sakxoSiraq = () => {
        sakxo ^= sakxo << 0o15;
        sakxo ^= sakxo >>> 0o21;
        sakxo ^= sakxo << 0o5;
        return sakxo / 0x80000000;
    };

    const saxeBal = balSiraq();
    let stih2 = saxeBal.hase > 0o0 ? -HASE_STIH2 : 0o0;
    let w6qaC2w2k = 0o0;
    let saxeKek = true;
    // ⟨ ſ͕ɭэ ᶅſэ 🌀 ⟩
    let lasRaqa = 0o1;
    let las = LAS_CSARA[0o0];
    let lasStih2 = 0o203 / 0o40000;
    let lasVem2 = 0o0;
    let lasL2ha = 0o0;
    let lasXaha = 0o0;
    let j2waXafa = 0o0;
    let pahaXafa = 0o1;
    let p2saF60ne0 = false;
    let balVem2 = 0o0;
    // ⟨ ſɭᴜ ᶅſɔ ʌ ſɭɔƽ 🎚️ ⟩
    let jekSaxe = 0o0;
    let haseSaxe = 0o0;
    let haseVem2 = 0o0;
    let pataSaxe = 0o0;
    let pataPeqe = 0o0;
    let nazanuPeqeSaxe = 0o0;
    let peqeSaxe = 0o0;
    let xahaSaxe = 0o0;
    let tu5ekLas = 0o0;
    let saxeH6poni = 0o0;
    const pataKek = new Float64Array(0o3);
    let sakxoJek = 0o0;
    let haseKek = 0o0;
    let ksozJek = 0o0;
    let k6taVem2 = 0o0;
    let pataVem2 = 0o0;
    let b2w2Raqa = 0o0;
    let k6keRaqa = 0o0;
    let b2w2Vem2 = 0o0;
    let k6keVem2 = 0o0;
    let nazanuJekVem2 = 0o0;
    const k6haPeqe = new Float64Array(0o3);
    const lul2Peqe = new Float64Array(0o3);
    const xahaX6mi = new Float64Array(0o10);
    const x6miHtaka = new Float64Array(0o4);
    let x6miRaqa = 0o0;
    let qun2Saxe = 0o0;
    let qun2Xaha = 0o0;

    let pu1e0ni = new Float32Array(0o4000);
    let pu1e0niVem2 = 0o0;
    let tahaqCsara: Tahaq[] = [];
    let tahaqStih2 = -0o1;
    const qun2Csara = [ ptama, ctama, nazanuPtama, nazanuCtama, lul2Ptama, lul2Ctama, xahaX6mi, woha.xahaCsara ];
    const jekN2kCsara: JekN2k[] = [];
    let tsakRaqa = 0o0;
    const xafaRaqa = [ sakxoSiraq() * TAKA, sakxoSiraq() * TAKA, sakxoSiraq() * TAKA ];

    while ( stih2 < stih2Csara.tlakak ) {
        // ⟨ ʃᴜͷ̗ 🎚️ ⟩
        const balKek = balSiraq();
        const sahakani = 0o11 + 0o14 * balKek.sahakani / BAL_TLAKAK;
        const sehe = W6QA_KEK * BOLE_SEHE / sahakani;
        const kekStih2 = X6MI_KEK / sehe;
        const pseku = balKek.pseku / BAL_TLAKAK;
        const pahani = balKek.pahani / BAL_TLAKAK;
        const tb2Kek = balKek.tb2 / BAL_TLAKAK;
        const k6keBal = balKek.k6ke / BAL_TLAKAK;
        safeVem2Kf2(stih2Csara.sahakCsara, Math.max(0o0, stih2), safeVem2);
        const haseL6da = stih2 < 0o0 ? xahaL6da(( stih2 + HASE_STIH2 ) / ( 0o173 / 0o2000 ) - 0o4 / 0o10) * ( 0o1 - xahaL6da(( stih2 + 0o27 / 0o400 ) / ( 0o63 / 0o1000 )) ) * balKek.hase / BAL_TLAKAK : 0o0;

        // ⟨ ᶅſэ ſ͕ɭᴜ 👄 ⟩
        w6qaKf2(safeVem2.slal, balKek.qoxa, w6qa);
        jekN2kCsara.length = 0o0;
        for ( const catu5ek of stih2Csara.catu5ekCsara ) {
            if ( stih2 < catu5ek.saxe - catu5ek.xafa || stih2 > catu5ek.tlakak + catu5ek.xafa ) continue;
            let vem2 = xahaL6da(( stih2 - catu5ek.saxe ) / catu5ek.xafa) - xahaL6da(( stih2 - catu5ek.tlakak ) / catu5ek.xafa);
            if ( vem2 <= 0o0 ) continue;
            if ( catu5ek.h2 ) vem2 *= 0o7 / 0o20 + 0o11 / 0o20 * ( 0o4 / 0o10 + 0o4 / 0o10 * Math.cos(TAKA * catu5ek.h2 * ( stih2 - catu5ek.saxe - 0o61 / 0o10000 )) );
            const xaha = 0o14 / 0o10 + catu5ek.sefini * ( 0o4 / 0o10 );
            let thalRaqa = 0o0;
            let thal = 0o1000;
            for ( let raqa = Math.max(0o0, Math.ceil(catu5ek.raqa - catu5ek.sefini - xaha)); raqa < W6QA_KEK && raqa <= catu5ek.raqa + catu5ek.sefini + xaha; raqa++ ) {
                const qab6tem2 = Math.abs(raqa - catu5ek.raqa) - catu5ek.sefini;
                const h6poni = qab6tem2 <= 0o0 ? 0o1 : 0o4 / 0o10 + 0o4 / 0o10 * Math.cos(Math.PI * qab6tem2 / xaha);
                const l6da = w6qa[raqa] * ( 0o1 - h6poni * vem2 ) + Math.min(catu5ek.l6da, w6qa[raqa]) * h6poni * vem2;
                w6qa[raqa] = l6da;
                if ( w6qa[raqa] < thal ) {
                    thal = w6qa[raqa];
                    thalRaqa = raqa;
                }
            }
            jekN2kCsara.push({ catu5ekSe: true, raqa: thalRaqa, tlakak: Math.min(W6QA_KEK - 0o1, Math.round(catu5ek.raqa + catu5ek.sefini + 0o6 / 0o10)), l6da: thal });
        }
        let thalRaqa = 0o11;
        for ( let raqa = 0o0; raqa < W6QA_KEK; raqa++ ) {
            w6qa[raqa] = Math.max(THAL_L6DA, 0o4 / 0o10 * ( w6qa[raqa] + Math.sqrt(w6qa[raqa] * w6qa[raqa] + KOL2_XAHA) ));
            if ( raqa >= 0o11 && w6qa[raqa] < w6qa[thalRaqa] ) thalRaqa = raqa;
        }
        for ( const kek of jekN2kCsara ) kek.l6da = w6qa[kek.raqa];
        if ( !jekN2kCsara.some(( kek ) => Math.abs(kek.raqa - thalRaqa) < 0o4) ) {
            jekN2kCsara.push({ catu5ekSe: false, raqa: thalRaqa, tlakak: Math.min(W6QA_KEK - 0o1, thalRaqa + 0o2), l6da: w6qa[thalRaqa] });
        }

        // ⟨ ſɟɹ ᶅſɹƽ ꞁȷ̀ᴜ }ʃꞇ 🌬️ ⟩
        const l2haStih2 = Math.max(0o2 / 0o10, sahakTlakak);
        const c2w2kSaxe = xahaL6da(( stih2 - 0o173 / 0o10000 ) / ( 0o115 / 0o2000 ));
        const c2w2kTlakak = 0o1 - xahaL6da(( stih2 - sahakTlakak - 0o173 / 0o20000 ) / ( 0o115 / 0o1000 ));
        const c2w2k = ( 0o6700 + 0o17500 * pahani ) * safeVem2.c2w2k * c2w2kSaxe * c2w2kTlakak * ( 0o1 - 0o3 / 0o20 * Math.min(0o1, stih2 / l2haStih2) ) - 0o5040 * haseL6da;
        const l2haBal = Math.max(0o0, safeVem2.bal * ( 0o1 - pseku ));
        const kol2Q6w6 = safeVem2.q6w6 < 0o0 ? Math.min(0o1, -safeVem2.q6w6 * 0o10) : 0o0;
        const tb2Q6w6 = ( 0o203 / 0o40000 + 0o51 / 0o400 * tb2Kek * tb2Kek + 0o51 / 0o4000 * Math.max(0o0, safeVem2.baz2Xafa) ) * ( 0o1 - kol2Q6w6 );
        const l2haQ6w6 = Math.max(0o0, safeVem2.q6w6) + tb2Q6w6 + ( 0o205 / 0o2000 * pseku * safeVem2.bal ) + 0o55 / 0o200 * haseL6da;
        const lasQ6w6 = l2haQ6w6 + 0o27 / 0o1000 * l2haBal * ( 0o1 - kol2Q6w6 );
        const k6ha = Math.max(0o0, safeVem2.k6ha + 0o4 / 0o10 * ( balKek.mnuq2 / BAL_TLAKAK ) ** 0o2 * ( 0o1 - Math.min(0o1, 0o4 * Math.abs(safeVem2.xafaC2w2k)) ));
        let peqeL2ha = 0o0;
        for ( const kek of jekN2kCsara ) peqeL2ha += 0o1 / ( kek.l6da * kek.l6da );
        const l2haW6qa = 0o1 / Math.sqrt(peqeL2ha);
        const l2haL6da = l2haW6qa + Math.min(0o163 / 0o200, k6ha);
        const lasSehe = Math.sqrt(0o2 / S2M2_H6PONI);
        const ve3aqVem2 = 0o21 / 0o200000 + 0o27 / 0o40000 * l2haBal;
        const xafaVem2 = safeVem2.xafaC2w2k * 0o100;
        let psazC2w2k = -0o100000;
        let sozaC2w2k = 0o100000;
        for ( let n2k = 0o0; n2k < 0o22; n2k++ ) {
            const sost2 = ( psazC2w2k + sozaC2w2k ) / 0o2;
            const saxeLasKek = lasQ6w6 * lasSehe * Math.sign(c2w2k - sost2) * Math.sqrt(Math.abs(c2w2k - sost2));
            const tlakakLas = l2haL6da * lasSehe * Math.sign(sost2) * Math.sqrt(Math.abs(sost2));
            if ( ( sost2 - w6qaC2w2k ) * ve3aqVem2 / kekStih2 < saxeLasKek - tlakakLas + xafaVem2 ) psazC2w2k = sost2;
            else sozaC2w2k = sost2;
        }
        w6qaC2w2k = ( psazC2w2k + sozaC2w2k ) / 0o2;
        const q6w6C2w2k = c2w2k - w6qaC2w2k;

        // ⟨ ɭl̀ɔƽ 💨 ⟩
        jekSiraq.fill(0o0);
        let k6taSiraq = 0o0;
        let pataSiraq = 0o0;
        const w6qaLas = l2haW6qa * lasSehe * Math.sqrt(Math.abs(w6qaC2w2k));
        for ( const kek of jekN2kCsara ) {
            const kekC2w2k = Math.abs(w6qaC2w2k) / ( kek.l6da * kek.l6da * peqeL2ha );
            const k2w2kLas = 0o11 / 0o10 * w6qaLas / ( 0o115 / 0o1000 * Math.sqrt(kek.l6da) );
            const ce3e = Math.max(0o0, 0o1 - ( 0o3240 / Math.max(0o1, k2w2kLas) ) ** 0o2);
            const k6ta = kek.catu5ekSe ? safeVem2.k6ta : 0o0;
            const vem2 = 0o30 * ( kek.catu5ekSe ? safeVem2.jek : 0o3 / 0o10 ) * ce3e * ( kekC2w2k / C2W2K_SOST2 ) ** ( 0o14 / 0o10 ) * Math.sqrt(kek.l6da) * Math.min(0o1, 0o63 / 0o1000 / kek.l6da) ** ( 0o6 / 0o10 );
            jekSiraq[kek.tlakak] += 0o13 / 0o10 * vem2 * ( 0o1 - k6ta );
            if ( kek.raqa > K6TA_RAQA ) pataSiraq += vem2 * k6ta;
            else k6taSiraq += vem2 * k6ta;
        }
        const k6taXafa = ( k6taSiraq - k6taVem2 ) / X6MI_KEK;
        const pataXafa = ( pataSiraq - pataVem2 ) / X6MI_KEK;
        const haseSiraq = 0o22 * ( Math.abs(q6w6C2w2k) / C2W2K_SOST2 ) ** ( 0o14 / 0o10 ) * l2haQ6w6 ** ( 0o7 / 0o10 ) * ( 0o1 + 0o6 / 0o10 * pseku );
        const nazanuLas = Math.min(0o163 / 0o200, k6ha) * lasSehe * Math.sqrt(Math.abs(w6qaC2w2k));
        const nazanuJekSiraq = 0o35 / 0o2000 * ( 0o1 - Math.min(0o1, l2haW6qa * 0o4) ) * ( nazanuLas / 0o300 ) ** ( 0o14 / 0o10 );

        // ⟨ j͑ʃ'ƨᴜ ſ̀ȷᴜ 🫧 ⟩
        for ( const kek of stih2Csara.vta3aCsara ) {
            const saxe = kek.stih2 - 0o61 / 0o10000;
            if ( stih2 + kekStih2 > saxe && stih2 < saxe + 0o203 / 0o40000 ) {
                const xafa = Math.max(0o0, Math.min(kekStih2, saxe + 0o203 / 0o40000 - stih2)) / ( 0o203 / 0o40000 );
                const vem2 = 0o200 * kek.vem2 * xafa / 0o2;
                for ( let raqa = 0o32; raqa <= kek.raqa; raqa++ ) {
                    ptama[raqa] -= vem2;
                    ctama[raqa] -= vem2;
                }
            }
            if ( stih2 > kek.stih2 && stih2 < kek.stih2 + 0o27 / 0o400 ) {
                const raqa = Math.min(W6QA_KEK - 0o1, Math.round(kek.raqa) + 0o2);
                jekSiraq[raqa] += kek.vem2 * ( kek.muq ? 0o12 * Math.exp(-( stih2 - kek.stih2 ) / ( 0o51 / 0o4000 )) : 0o3 * Math.exp(-( stih2 - kek.stih2 ) / ( 0o203 / 0o100000 )) );
            }
        }

        // ⟨ ſןɔ ſ͕ɭɔ }ʃꞇ 🪞 ⟩
        for ( let raqa = 0o1; raqa < W6QA_KEK; raqa++ ) {
            const siraq = ( w6qa[raqa - 0o1] - w6qa[raqa] ) / ( w6qa[raqa - 0o1] + w6qa[raqa] );
            if ( saxeKek ) peqe[raqa] = siraq;
            peqeXafa[raqa] = ( siraq - peqe[raqa] ) / X6MI_KEK;
            const xaha = 0o1 - XAHA_KEK.kol2 - XAHA_KEK.xahaVem2 / Math.sqrt(w6qa[raqa] + 0o51 / 0o10000) - 0o203 / 0o200000 / ( w6qa[raqa] + 0o51 / 0o20000 );
            if ( saxeKek ) xahaCsara[raqa] = xaha;
            xahaXafa[raqa] = ( xaha - xahaCsara[raqa] ) / X6MI_KEK;
        }
        if ( saxeKek ) saxeW6qa.set(w6qa);
        for ( let raqa = 0o0; raqa < 0o3; raqa++ ) nazanuL6da[raqa] = Math.max(THAL_L6DA, k6ha + ( NAZANU_L6DA[raqa] - k6ha ) * raqa / 0o3);
        for ( let raqa = 0o1; raqa < NAZANU_KEK; raqa++ ) {
            const siraq = ( nazanuL6da[raqa - 0o1] - nazanuL6da[raqa] ) / ( nazanuL6da[raqa - 0o1] + nazanuL6da[raqa] );
            if ( saxeKek ) nazanuPeqe[raqa] = siraq;
            nazanuXafa[raqa] = ( siraq - nazanuPeqe[raqa] ) / X6MI_KEK;
        }
        const k6haL2ha = w6qa[K6HA_RAQA - 0o1] + w6qa[K6HA_RAQA] + nazanuL6da[0o0];
        const lul2L6da = Math.max(THAL_L6DA, 0o55 / 0o100 * safeVem2.lul2);
        const lul2L2ha = w6qa[LUL2_RAQA - 0o1] + w6qa[LUL2_RAQA] + lul2L6da;
        const k6haSiraq = [ 0o2 * w6qa[K6HA_RAQA - 0o1] / k6haL2ha, 0o2 * w6qa[K6HA_RAQA] / k6haL2ha, 0o2 * nazanuL6da[0o0] / k6haL2ha ];
        const lul2Siraq = [ 0o2 * w6qa[LUL2_RAQA - 0o1] / lul2L2ha, 0o2 * w6qa[LUL2_RAQA] / lul2L2ha, 0o2 * lul2L6da / lul2L2ha ];
        if ( saxeKek ) {
            k6haPeqe.set(k6haSiraq);
            lul2Peqe.set(lul2Siraq);
            saxeKek = false;
        }
        const k6haXafa = k6haSiraq.map(( siraq, n2k ) => ( siraq - k6haPeqe[n2k] ) / X6MI_KEK);
        const lul2Xafa = lul2Siraq.map(( siraq, n2k ) => ( siraq - lul2Peqe[n2k] ) / X6MI_KEK);
        const jekRaqa: number[] = [];
        for ( let raqa = 0o1; raqa <= W6QA_KEK; raqa++ ) {
            jekXafa[raqa] = ( jekSiraq[raqa] - jekCsara[raqa] ) / X6MI_KEK;
            if ( jekSiraq[raqa] || jekCsara[raqa] ) jekRaqa.push(raqa);
        }
        const haseXafa = ( haseSiraq - haseVem2 ) / X6MI_KEK;
        const nazanuJekXafa = ( nazanuJekSiraq - nazanuJekVem2 ) / X6MI_KEK;

        // ⟨ ɭl̀ɹ ᶅſᴜ 🎵 ⟩
        const j2wa = j2waSiraq(stih2Csara, stih2);
        tsakRaqa += TAKA * ( 0o54 / 0o10 ) * kekStih2;
        const xaha = 0o61 / 0o10000 * ( Math.sin(TAKA * ( 0o146 / 0o10 ) * stih2 + xafaRaqa[0o0]) + Math.sin(TAKA * ( 0o71 / 0o10 ) * stih2 + xafaRaqa[0o1]) + Math.sin(TAKA * ( 0o113 / 0o20 ) * stih2 + xafaRaqa[0o2]) ) / 0o3;
        const saxeJ2wa = 0o67 * 0o2 ** ( 0o3 * balKek.j2wani / BAL_TLAKAK ) * 0o2 ** ( ( j2wa + 0o14 / 0o10 * Math.sin(tsakRaqa) * balKek.tsak / BAL_TLAKAK ) / 0o14 ) * ( 0o1 + xaha );
        const f60ne0Vem2 = Math.min(0o1, Math.max(safeVem2.f60ne0, balKek.f60ne0 / BAL_TLAKAK));
        const c2w2kKek = Math.max(0o0, Math.min(0o14 / 0o10, ( q6w6C2w2k / ( 0o6700 + 0o17500 * pahani ) - 0o1 / 0o10 ) / ( 0o15 / 0o20 )));
        const kol2Vem2 = 0o1 - xahaL6da(0o4 * ( l2haW6qa + k6ha ) - 0o4 / 0o10);
        const balSiraqVem2 = l2haBal * c2w2kKek * ( 0o1 - 0o11 / 0o20 * kol2Vem2 ) * ( 0o1 - kol2Q6w6 ) * Math.max(0o0, 0o1 - Math.max(0o0, safeVem2.q6w6) * 0o4) * ( 0o1 - 0o17 / 0o20 * safeVem2.b2w2 ) * ( 0o1 - 0o17 / 0o20 * Math.max(safeVem2.k6ke, k6keBal) );
        const baz2Kek = Math.max(0o63 / 0o200, Math.min(0o53 / 0o20, 0o53 / 0o20 - 0o45 / 0o20 * balKek.k2ta / BAL_TLAKAK + 0o4 / 0o10 * tb2Kek + safeVem2.baz2Xafa + 0o4 / 0o10 * ( 0o1 - Math.min(0o1, c2w2kKek) ) - 0o63 / 0o200 * ( pahani - 0o4 / 0o10 ) - 0o2 / 0o10 * f60ne0Vem2));
        const lasPuf2 = 0o725000 * ( 0o7 / 0o20 + 0o11 / 0o10 * pahani ) * ( 0o200 / saxeJ2wa ) ** ( 0o4 / 0o10 );
        const saxePeqe = 0o1 - 0o2 * ( 0o4 / 0o10 ) * lasQ6w6 / w6qa[0o0] / ( 0o1 + 0o4 / 0o10 * lasQ6w6 / w6qa[0o0] );
        const xafaPeqe = 0o11 / 0o100 * l2haBal;
        const peqeSehe = 0o1 - Math.exp(-TAKA * 0o1600 / sehe);
        const xahaSehe = 0o1 - Math.exp(-TAKA * 0o2420 / sehe);
        const jekSehe = 0o1 - Math.exp(-TAKA * 0o12100 / sehe);
        const haseSehe = 0o1 - Math.exp(-TAKA * 0o2600 / sehe);
        const ksozSehe = 0o1 - Math.exp(-TAKA * 0o5400 / sehe);
        const teruniKek = safeVem2.slal[0o3] / SLAL_P6ZUK;
        const jekSaxeRaqa = jekN2kCsara[0o0];
        const b2w2Sehe = jekSaxeRaqa.l6da < 0o63 / 0o400 ? BOLE_SEHE / ( 0o4 * ( ( W6QA_KEK - jekSaxeRaqa.tlakak ) * sahakani / W6QA_KEK + 0o43 / 0o20 ) ) : 0o3160 * Math.exp(-0o6 / 0o10 * teruniKek) * 0o21 / sahakani * ( saxeJ2wa / ( 0o67 * 0o2 ** ( 0o3 * balKek.j2wani / BAL_TLAKAK ) ) );
        const b2w2Siraq = 0o4 * safeVem2.b2w2 * Math.min(0o12 / 0o10, Math.max(0o0, c2w2k / C2W2K_SOST2)) * ( 0o1 - kol2Q6w6 );
        const k6keVem2Siraq = 0o3 * Math.max(safeVem2.k6ke, k6keBal * safeVem2.bal) * Math.min(0o12 / 0o10, Math.max(0o0, q6w6C2w2k / C2W2K_SOST2)) * Math.min(0o1, l2haL6da * 0o2);
        const k6keSehe = saxeJ2wa * 0o10 * Math.exp(-0o4 / 0o10 * teruniKek) * ( 0o1 + 0o3 / 0o20 * Math.sin(TAKA * 0o33 * stih2) );

        // ⟨ ʃɜ j͐ʃɔ 🔊 ⟩
        const pataH6poni = Math.sqrt(w6qa[W6QA_KEK - 0o1] / Math.PI) * 0o10 / ( 0o3 * Math.PI ) * W6QA_KEK / sahakani * 0o2;
        const pataPsaz = pataH6poni * ( 0o161 / 0o400 );
        const pataSoza = pataH6poni * ( 0o1161 / 0o400 );
        const pataSiraqKek = [ ( pataPsaz - 0o561 / 0o400 ) / ( pataSoza + 0o561 / 0o400 ), ( -pataPsaz - 0o561 / 0o400 ) / ( pataSoza + 0o561 / 0o400 ), ( 0o561 / 0o400 - pataSoza ) / ( pataSoza + 0o561 / 0o400 ) ];
        if ( !pataKek[0o0] ) pataKek.set(pataSiraqKek);
        const pataKekXafa = pataSiraqKek.map(( siraq, n2k ) => ( siraq - pataKek[n2k] ) / X6MI_KEK);
        const nazanuL6daKek = Math.sqrt(nazanuL6da[NAZANU_KEK - 0o1] / Math.PI) * 0o10 / ( 0o3 * Math.PI ) * W6QA_KEK / sahakani * 0o2;
        const nazanuKek = [ ( nazanuL6daKek * ( 0o161 / 0o400 ) - 0o561 / 0o400 ) / ( nazanuL6daKek * ( 0o1161 / 0o400 ) + 0o561 / 0o400 ), ( -nazanuL6daKek * ( 0o161 / 0o400 ) - 0o561 / 0o400 ) / ( nazanuL6daKek * ( 0o1161 / 0o400 ) + 0o561 / 0o400 ), ( 0o561 / 0o400 - nazanuL6daKek * ( 0o1161 / 0o400 ) ) / ( nazanuL6daKek * ( 0o1161 / 0o400 ) + 0o561 / 0o400 ) ];
        const tu5ekH6poni = ( TU5EK.h6poni + ( TU5EK.kol2H6poni - TU5EK.h6poni ) * kol2Vem2 ) * sehe;
        const tu5ekXaha = TU5EK.xaha + ( TU5EK.kol2Xaha - TU5EK.xaha ) * kol2Vem2;
        if ( !saxeH6poni ) saxeH6poni = tu5ekH6poni;
        const h6poniXafa = ( tu5ekH6poni - saxeH6poni ) / X6MI_KEK;
        const tu5ekL2ha = w6qa[TU5EK.raqa - 0o1] + w6qa[TU5EK.raqa];
        const sakxoSehe = 0o1 - Math.exp(-TAKA * 0o15500 / sehe);
        const xahaRaqa = Math.tan(Math.PI * Math.min(0o163 / 0o400, 0o42000 / sehe));
        const xahaKek = [ 0o105 / 0o200, 0o25 / 0o20 ].map(( h6poni ) => {
            const l2ha = 0o1 / ( 0o1 + xahaRaqa / h6poni + xahaRaqa * xahaRaqa );
            return [ xahaRaqa * xahaRaqa * l2ha, 0o2 * ( xahaRaqa * xahaRaqa - 0o1 ) * l2ha, ( 0o1 - xahaRaqa / h6poni + xahaRaqa * xahaRaqa ) * l2ha ];
        });
        const w6qaXafa = ( w6qa[W6QA_KEK - 0o1] - saxeW6qa[W6QA_KEK - 0o1] ) / X6MI_KEK;
        let pataL6da = saxeW6qa[W6QA_KEK - 0o1];
        const q6w6L6da = w6qa[0o0];
        const x6miSeheKek = seheX6mi / sehe;
        const wohaVem2 = balKek.woha / BAL_TLAKAK;
        const x6miP6zuk = 0o121 / 0o400000000 * sehe;

        for ( let kek = 0o0; kek < X6MI_KEK; kek++ ) {
            // ⟨ ſ͕ɭэ ᶅſэ j͑ʃᴜꞇ ʌ j͐ʃᴜɔ˞ 🌀 ⟩
            lasRaqa += 0o1 / ( lasStih2 * sehe );
            if ( lasRaqa >= 0o1 ) {
                lasRaqa -= Math.floor(lasRaqa);
                p2saF60ne0 = !p2saF60ne0;
                j2waXafa = j2waXafa * ( 0o6 / 0o10 ) + sakxoSiraq() * ( 0o203 / 0o100000 + 0o27 / 0o1000 * balKek.k2w2k / BAL_TLAKAK );
                pahaXafa = 0o1 + sakxoSiraq() * ( 0o173 / 0o10000 + 0o115 / 0o400 * balKek.k2w2k / BAL_TLAKAK ) - ( p2saF60ne0 ? 0o3 / 0o10 * f60ne0Vem2 : 0o0 );
                const f60ne0Stih2 = 0o1 + f60ne0Vem2 * ( 0o5 / 0o10 + 0o3 / 0o10 * sakxoSiraq() + ( p2saF60ne0 ? 0o3 / 0o10 : 0o0 ) );
                lasStih2 = f60ne0Stih2 * ( 0o1 + j2waXafa ) / saxeJ2wa;
                las = lasSiraq(baz2Kek);
                lasVem2 = lasPuf2 * pahaXafa / sehe;
                lasL2ha = 0o0;
            }
            balVem2 += ( balSiraqVem2 - balVem2 ) * ( 0o203 / 0o100000 );
            const lasX6mi = lasRaqa < las.kol2
                ? las.saxeVem2 * Math.exp(las.l6daSehe * lasRaqa) * Math.sin(las.x6miSehe * lasRaqa)
                : -las.tlakakVem2 * ( Math.exp(-las.tlakakSehe * ( lasRaqa - las.kol2 )) - las.kufu );
            lasL2ha += lasX6mi / ( lasStih2 * sehe );
            const lasSost2 = Math.max(0o0, lasL2ha / las.puf2);
            const lasPu1e0ni = lasL2ha * lasStih2 * sehe * lasVem2 * balVem2;
            lasXaha += ( lasPu1e0ni - lasXaha ) * ( 0o203 / 0o400000 );

            haseVem2 += haseXafa;
            const haseSakxo = sakxoSiraq();
            haseKek += ( haseSakxo - haseKek ) * sakxoSehe;
            haseSaxe += ( haseKek - haseSaxe ) * haseSehe;
            sakxoJek += ( sakxoSiraq() - sakxoJek ) * sakxoSehe;
            jekSaxe += ( sakxoJek - jekSaxe ) * jekSehe;
            const lasH6poni = 0o1 - 0o5 / 0o10 * balVem2 * ( 0o1 - lasSost2 );
            ksozJek += ( jekSaxe - ksozJek ) * ksozSehe;
            const jekKek = ksozJek * lasH6poni;
            k6taVem2 += k6taXafa;
            pataVem2 += pataXafa;
            const k6taX6mi = jekSaxe * lasH6poni * k6taVem2;
            const pataX6mi = jekSaxe * lasH6poni * pataVem2;
            const haseX6mi = haseSaxe * haseVem2 * ( 0o1 - 0o6 / 0o10 * Math.min(0o1, balVem2) * ( 0o1 - lasSost2 ) );

            // ⟨ ᶅſэ ſ͕ɭᴜ 👄 ⟩
            const tlakakPtama = ptama[W6QA_KEK - 0o1];
            const saxeCtama = ctama[0o0];
            let kufuCtama = ctama[W6QA_KEK - 0o1];
            kufuCtama = x6miXafa(ptama, ctama, peqe, peqeXafa, xahaCsara, xahaXafa, W6QA_KEK - 0o1, LUL2_RAQA, kufuCtama);
            const lul2Sost2 = lul2Peqe[0o0] * ptama[LUL2_RAQA - 0o1] + lul2Peqe[0o1] * kufuCtama + lul2Peqe[0o2] * lul2Ctama[0o0];
            kufuCtama = sost2Xafa(ptama, ctama, xahaCsara, xahaXafa, LUL2_RAQA, lul2Sost2, kufuCtama);
            const saxeLas = lul2Sost2 - lul2Ctama[0o0];
            kufuCtama = x6miXafa(ptama, ctama, peqe, peqeXafa, xahaCsara, xahaXafa, LUL2_RAQA - 0o1, K6HA_RAQA, kufuCtama);
            const k6haSost2 = k6haPeqe[0o0] * ptama[K6HA_RAQA - 0o1] + k6haPeqe[0o1] * kufuCtama + k6haPeqe[0o2] * nazanuCtama[0o0];
            kufuCtama = sost2Xafa(ptama, ctama, xahaCsara, xahaXafa, K6HA_RAQA, k6haSost2, kufuCtama);
            const nazanuSaxe = k6haSost2 - nazanuCtama[0o0];
            kufuCtama = x6miXafa(ptama, ctama, peqe, peqeXafa, xahaCsara, xahaXafa, K6HA_RAQA - 0o1, TU5EK.raqa, kufuCtama);
            peqe[TU5EK.raqa] += peqeXafa[TU5EK.raqa];
            const tu5ekSaxe = ptama[TU5EK.raqa - 0o1];
            const tu5ekSost2 = tu5ekSaxe + kufuCtama + peqe[TU5EK.raqa] * ( tu5ekSaxe - kufuCtama ) - tu5ekLas / tu5ekL2ha;
            kufuCtama = sost2Xafa(ptama, ctama, xahaCsara, xahaXafa, TU5EK.raqa, tu5ekSost2, kufuCtama);
            const tu5ekXafa = ( BOLE_XAFA * tu5ekSost2 - ( tu5ekXaha + h6poniXafa ) * tu5ekLas ) / saxeH6poni;
            saxeH6poni += h6poniXafa;
            tu5ekLas += tu5ekXafa;
            x6miXafa(ptama, ctama, peqe, peqeXafa, xahaCsara, xahaXafa, TU5EK.raqa - 0o1, 0o0, kufuCtama);
            for ( let n2k = 0o0; n2k < 0o3; n2k++ ) {
                k6haPeqe[n2k] += k6haXafa[n2k];
                lul2Peqe[n2k] += lul2Xafa[n2k];
                pataKek[n2k] += pataKekXafa[n2k];
            }
            peqeSaxe += ( saxeCtama - peqeSaxe ) * peqeSehe;
            ptama[0o0] = ( lasPu1e0ni - lasXaha ) / q6w6L6da + 0o17727 / 0o20000 * saxeCtama - ( 0o17727 / 0o20000 - saxePeqe + xafaPeqe * lasSost2 ) * peqeSaxe;
            ptama[0o2] += haseX6mi;
            ctama[0o1] -= haseX6mi;
            for ( const raqa of jekRaqa ) {
                jekCsara[raqa] += jekXafa[raqa];
                const x6mi = jekKek * jekCsara[raqa];
                if ( raqa < W6QA_KEK ) ptama[raqa] += x6mi;
                ctama[raqa - 0o1] -= x6mi;
            }
            ptama[K6TA_RAQA + 0o1] += k6taX6mi;
            ctama[K6TA_RAQA] -= k6taX6mi;
            ptama[W6QA_KEK - 0o1] += pataX6mi;
            ctama[W6QA_KEK - 0o2] -= pataX6mi;
            pataPeqe = pataKek[0o0] * tlakakPtama + pataKek[0o1] * pataSaxe - pataKek[0o2] * pataPeqe;
            pataSaxe = tlakakPtama;
            ctama[W6QA_KEK - 0o1] = pataPeqe;
            pataL6da += w6qaXafa;
            let pu1e0niLas = pataL6da * ( tlakakPtama - pataPeqe );

            // ⟨ }ʃᴜƴ ꞁȷ̀ᴜ }ʃw 👃 ⟩
            const nazanuTlakak = nazanuPtama[NAZANU_KEK - 0o1];
            x6miXafa(nazanuPtama, nazanuCtama, nazanuPeqe, nazanuXafa, nazanuXaha, nazanuXahaXafa, NAZANU_KEK - 0o1, 0o0, nazanuCtama[NAZANU_KEK - 0o1]);
            nazanuPtama[0o0] = nazanuSaxe * NAZANU_XAHA;
            nazanuPeqeSaxe = nazanuKek[0o0] * nazanuTlakak + nazanuKek[0o1] * x6miHtaka[0o0] - nazanuKek[0o2] * nazanuPeqeSaxe;
            x6miHtaka[0o0] = nazanuTlakak;
            nazanuCtama[NAZANU_KEK - 0o1] = nazanuPeqeSaxe;
            nazanuJekVem2 += nazanuJekXafa;
            pu1e0niLas += 0o5 / 0o10 * nazanuL6da[NAZANU_KEK - 0o1] * ( nazanuTlakak - nazanuPeqeSaxe + jekSaxe * nazanuJekVem2 );

            // ⟨ j͑ʃͷ̗ᴜͷ̗ 👅 ⟩
            const lul2Tlakak = lul2Ptama[LUL2_KEK - 0o1];
            for ( let raqa = LUL2_KEK - 0o1; raqa > 0o0; raqa-- ) lul2Ptama[raqa] = lul2Ptama[raqa - 0o1];
            for ( let raqa = 0o0; raqa < LUL2_KEK - 0o1; raqa++ ) lul2Ctama[raqa] = lul2Ctama[raqa + 0o1];
            lul2Ptama[0o0] = saxeLas * ( 0o3741 / 0o4000 );
            lul2Ctama[LUL2_KEK - 0o1] = lul2Tlakak * ( 0o3741 / 0o4000 );

            // ⟨ ſ̀ȷᴜ ſɭᴜƽ 📤 ⟩
            b2w2Vem2 += ( b2w2Siraq - b2w2Vem2 ) * ( 0o203 / 0o400000 );
            k6keVem2 += ( k6keVem2Siraq - k6keVem2 ) * ( 0o203 / 0o400000 );
            let x6miSiraq = ( pu1e0niLas - qun2Saxe + tu5ekXafa * ( 0o2 / 0o10 ) ) * x6miP6zuk;
            qun2Saxe = pu1e0niLas;
            xahaSaxe += ( x6miSiraq - xahaSaxe ) * xahaSehe;
            x6miSiraq += 0o6 / 0o10 * ( x6miSiraq - xahaSaxe );
            if ( b2w2Vem2 > 0o151 / 0o4000000 ) {
                b2w2Raqa += b2w2Sehe / sehe * ( 0o1 + 0o51 / 0o4000 * haseSaxe );
                b2w2Raqa -= Math.floor(b2w2Raqa);
                x6miSiraq += Math.sin(TAKA * b2w2Raqa) * b2w2Vem2 * ( 0o1 / 0o20 );
            }
            if ( k6keVem2 > 0o151 / 0o4000000 ) {
                k6keRaqa += k6keSehe / sehe;
                k6keRaqa -= Math.floor(k6keRaqa);
                x6miSiraq += ( Math.sin(TAKA * k6keRaqa) + 0o2 / 0o10 * Math.sin(0o2 * TAKA * k6keRaqa) ) * k6keVem2 * ( 0o1 / 0o20 );
            }
            for ( let n2k = 0o0; n2k < 0o2; n2k++ ) {
                const saxe = n2k * 0o2;
                const siraq = x6miSiraq * xahaKek[n2k][0o0] + xahaX6mi[saxe];
                xahaX6mi[saxe] = 0o2 * x6miSiraq * xahaKek[n2k][0o0] - siraq * xahaKek[n2k][0o1] + xahaX6mi[saxe + 0o1];
                xahaX6mi[saxe + 0o1] = x6miSiraq * xahaKek[n2k][0o0] - siraq * xahaKek[n2k][0o2];
                x6miSiraq = siraq;
            }
            // ⟨ j͑ʃƨꞇ ֭ſɭɹ 🕛 ⟩
            x6miHtaka[0o1] = x6miHtaka[0o2];
            x6miHtaka[0o2] = x6miHtaka[0o3];
            const saxeX6mi = xahaX6mi[0o4];
            xahaX6mi[0o4] = x6miSiraq;
            x6miHtaka[0o3] = saxeX6mi;
            x6miRaqa += x6miSeheKek;
            if ( x6miRaqa >= 0o1 ) {
                x6miRaqa -= 0o1;
                const n2kRaqa = 0o1 - x6miRaqa / x6miSeheKek;
                const ptamaX6mi = x6miHtaka[0o1], sost2X6mi = x6miHtaka[0o2], kufuX6mi = x6miHtaka[0o3], tlakakX6mi = x6miSiraq;
                const kz2f2Kek = ( kufuX6mi - ptamaX6mi ) / 0o2;
                const ksozKek = ( tlakakX6mi - sost2X6mi ) / 0o2;
                const xafa = sost2X6mi - kufuX6mi;
                const siraq = sost2X6mi + n2kRaqa * ( kz2f2Kek + n2kRaqa * ( -0o3 * xafa - 0o2 * kz2f2Kek - ksozKek + n2kRaqa * ( 0o2 * xafa + kz2f2Kek + ksozKek ) ) );
                qun2Xaha += ( siraq - qun2Xaha ) * ( 0o51 / 0o40000 );
                const wohaX6mi = wohaVem2 > 0o0 ? woha.kf2(siraq - qun2Xaha, wohaVem2) : siraq - qun2Xaha;
                const pahaKek = Math.abs(wohaX6mi);
                pu1e0ni[pu1e0niVem2++] = pahaKek < 0o6 / 0o10 ? wohaX6mi : Math.sign(wohaX6mi) * ( 0o6 / 0o10 + 0o17 / 0o100 * Math.tanh(( pahaKek - 0o6 / 0o10 ) / ( 0o17 / 0o100 )) );
            }
        }
        saxeW6qa.set(w6qa);
        for ( const csara of qun2Csara ) for ( let raqa = 0o0; raqa < csara.length; raqa++ ) if ( Math.abs(csara[raqa]) < QUN2_VEM2 ) csara[raqa] = 0o0;
        if ( Math.abs(pataPeqe) < QUN2_VEM2 ) pataPeqe = 0o0;
        if ( Math.abs(nazanuPeqeSaxe) < QUN2_VEM2 ) nazanuPeqeSaxe = 0o0;
        if ( Math.abs(peqeSaxe) < QUN2_VEM2 ) peqeSaxe = 0o0;
        if ( Math.abs(tu5ekLas) < QUN2_VEM2 ) tu5ekLas = 0o0;
        if ( Math.abs(xahaSaxe) < QUN2_VEM2 ) xahaSaxe = 0o0;
        if ( Math.abs(qun2Xaha) < QUN2_VEM2 ) qun2Xaha = 0o0;
        stih2 += kekStih2;
        if ( stih2 > tahaqStih2 ) {
            tahaqStih2 = stih2 + 0o1 / 0o100;
            tahaqCsara.push({ stih2, w6qa: Float32Array.from(w6qa), k6ha, bal: balVem2 });
        }
        if ( pu1e0niVem2 > pu1e0ni.length - 0o400 ) {
            yield { x6mi: pu1e0ni.slice(0o0, pu1e0niVem2), tahaqCsara };
            pu1e0niVem2 = 0o0;
            tahaqCsara = [];
        }
    }
    yield { x6mi: pu1e0ni.slice(0o0, pu1e0niVem2), tahaqCsara };
}

// ⟪ ֭ſɭᴜ ʃᴜͷ̗ 👥 ⟫

const SOST2_QOXA = [ 0o40, 0o40, 0o40, 0o40, 0o40, 0o40, 0o40, 0o40 ];

export const BAL_CSARA: Record<string, Bal> = {
    g2mo0: { j2wani: 0o26, j2waSefini: 0o34, sahakani: 0o55, tb2: 0o14, k2ta: 0o62, f60ne0: 0o4, k2w2k: 0o6, tsak: 0o0, seheni: 0o40, mnuq2: 0o6, pahani: 0o40, woha: 0o4, pseku: 0o0, k6ke: 0o0, hase: 0o20, qoxa: SOST2_QOXA },
    koto: { j2wani: 0o52, j2waSefini: 0o40, sahakani: 0o37, tb2: 0o24, k2ta: 0o57, f60ne0: 0o2, k2w2k: 0o5, tsak: 0o0, seheni: 0o40, mnuq2: 0o10, pahani: 0o40, woha: 0o4, pseku: 0o0, k6ke: 0o0, hase: 0o20, qoxa: SOST2_QOXA },
    ts2zo: { j2wani: 0o64, j2waSefini: 0o46, sahakani: 0o22, tb2: 0o20, k2ta: 0o55, f60ne0: 0o0, k2w2k: 0o10, tsak: 0o0, seheni: 0o42, mnuq2: 0o6, pahani: 0o44, woha: 0o4, pseku: 0o0, k6ke: 0o0, hase: 0o14, qoxa: SOST2_QOXA },
    necise: { j2wani: 0o30, j2waSefini: 0o30, sahakani: 0o53, tb2: 0o40, k2ta: 0o50, f60ne0: 0o14, k2w2k: 0o24, tsak: 0o14, seheni: 0o27, mnuq2: 0o14, pahani: 0o32, woha: 0o4, pseku: 0o0, k6ke: 0o0, hase: 0o30, qoxa: SOST2_QOXA },
    jufu: { j2wani: 0o6, j2waSefini: 0o24, sahakani: 0o74, tb2: 0o10, k2ta: 0o60, f60ne0: 0o16, k2w2k: 0o10, tsak: 0o0, seheni: 0o34, mnuq2: 0o4, pahani: 0o44, woha: 0o10, pseku: 0o0, k6ke: 0o0, hase: 0o20, qoxa: [ 0o50, 0o44, 0o40, 0o40, 0o40, 0o40, 0o40, 0o40 ] },
    pseku: { j2wani: 0o32, j2waSefini: 0o34, sahakani: 0o47, tb2: 0o40, k2ta: 0o40, f60ne0: 0o0, k2w2k: 0o6, tsak: 0o0, seheni: 0o34, mnuq2: 0o6, pahani: 0o40, woha: 0o4, pseku: 0o100, k6ke: 0o0, hase: 0o24, qoxa: SOST2_QOXA },
    k6ke: { j2wani: 0o54, j2waSefini: 0o60, sahakani: 0o10, tb2: 0o10, k2ta: 0o50, f60ne0: 0o0, k2w2k: 0o4, tsak: 0o10, seheni: 0o50, mnuq2: 0o4, pahani: 0o44, woha: 0o10, pseku: 0o0, k6ke: 0o70, hase: 0o0, qoxa: SOST2_QOXA }
};
