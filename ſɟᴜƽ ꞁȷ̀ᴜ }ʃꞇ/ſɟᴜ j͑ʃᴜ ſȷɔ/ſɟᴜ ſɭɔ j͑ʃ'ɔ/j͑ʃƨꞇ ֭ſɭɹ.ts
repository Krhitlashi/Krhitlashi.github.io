// ≺⧼ ʃɜ j͐ʃɔ j͑ʃᴜꞇ ʌ j͑ʃƨꞇ ֭ſɭɹ 🕛 ⧽≻

import { TAJ2_TLAKAK, TETE, type Kef, type Kek, type Xez } from "./ʃɜ j͐ʃɔ.ts";

// ⟪ ֭ſɭᴜ ı],ɔ 📦 ⟫

export interface Sahak {
    saxe: number;
    tlakak: number;
    slal: number[];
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

export interface Catu5ek {
    saxe: number;
    tlakak: number;
    xafa: number;
    raqa: number;
    sefini: number;
    l6da: number;
    h2: number;
}

export interface J2waSahak {
    saxe: number;
    tlakak: number;
    j2wa: number;
}

export interface Vta3aSahak {
    stih2: number;
    raqa: number;
    vem2: number;
    muq: number;
}

export interface Stih2Csara {
    sahakCsara: Sahak[];
    catu5ekCsara: Catu5ek[];
    j2waCsara: J2waSahak[];
    vta3aCsara: Vta3aSahak[];
    tlakak: number;
}

export interface Seheni {
    seheni: number;
    j2waSefini: number;
}

// ⟪ j͑ʃͷ̗ᴜͷ̗ 👅 ⟫

export const SLAL_P6ZUK = 0o1000;

export const WAJA_SLAL: Record<number, number[]> = {
    0x00: [ -0o14, 0o1230, 0o561, -0o463, 0o161, 0o35, 0o112, 0o30, -0o123 ],
    0x01: [ -0o1037, 0o1024, -0o224, -0o241, 0o312, 0o141, -0o302, 0o214, 0o166 ],
    0x04: [ -0o324, 0o665, 0o1300, -0o154, -0o75, 0o70, -0o220, 0o340, 0o227 ],
    0x05: [ -0o313, 0o1062, 0o22, 0o217, -0o55, 0o124, -0o234, 0o176, 0o313 ],
    0x08: [ -0o261, 0o750, 0o1000, 0o55, 0o117, -0o434, 0o11, 0o545, 0o7 ],
    0x09: [ -0o411, 0o635, 0o504, 0o706, -0o477, 0o235, -0o314, 0o110, 0o470 ],
    0x12: [ 0o266, 0o527, -0o2, -0o176, 0o214, -0o24, 0o5, 0o216, -0o23 ],
    0x13: [ -0o542, 0o477, -0o17, -0o20, 0o136, 0o106, -0o246, 0o204, 0o200 ],
    0x14: [ 0o53, 0o573, 0o375, -0o12, 0o100, -0o172, -0o2, 0o366, 0o27 ],
    0x15: [ -0o267, 0o507, 0o111, 0o233, -0o67, 0o114, -0o234, 0o173, 0o274 ],
    0x16: [ 0o107, 0o450, 0o354, 0o175, 0o67, -0o322, -0o12, 0o450, 0o43 ],
    0x17: [ -0o453, 0o232, 0o307, 0o460, -0o305, 0o166, -0o253, 0o124, 0o352 ],
    0x21: [ 0o226, 0o324, -0o236, -0o241, 0o260, 0o6, 0o21, 0o62, -0o47 ],
    0x22: [ -0o577, 0o442, -0o20, -0o22, 0o137, 0o110, -0o244, 0o200, 0o174 ],
    0x23: [ 0o157, 0o474, 0o277, 0o4, 0o62, -0o135, -0o4, 0o337, 0o33 ],
    0x24: [ -0o412, 0o372, 0o111, 0o231, -0o61, 0o114, -0o234, 0o163, 0o261 ],
    0x25: [ 0o215, 0o231, 0o214, 0o121, -0o7, -0o56, -0o51, 0o276, 0o105 ],
    0x27: [ 0o205, 0o327, 0o321, 0o274, 0o17, -0o320, -0o1, 0o436, 0o52 ],
    0x28: [ -0o702, 0o27, 0o500, 0o616, -0o454, 0o234, -0o301, 0o72, 0o415 ],
    0x29: [ -0o507, -0o61, 0o152, 0o53, 0o171, 0o177, -0o507, 0o217, 0o333 ],
    0x31: [ -0o42, -0o104, -0o11, -0o100, 0o145, 0o24, -0o15, 0o41, -0o24 ],
    0x32: [ -0o643, -0o51, 0o67, 0o67, 0o55, 0o103, -0o204, 0o151, 0o141 ],
    0x33: [ 0o62, -0o6, 0o235, 0o136, 0o13, -0o50, -0o67, 0o241, 0o62 ],
    0x34: [ -0o526, -0o104, 0o165, 0o254, -0o66, 0o75, -0o201, 0o146, 0o206 ],
    0x35: [ -0o76, -0o346, 0o274, 0o244, 0o5, -0o52, -0o112, 0o216, 0o61 ],
    0x37: [ 0o50, -0o262, 0o327, 0o361, -0o112, -0o40, -0o150, 0o247, 0o173 ],
    0x38: [ -0o1136, -0o615, 0o466, 0o542, -0o350, 0o225, -0o256, 0o66, 0o341 ],
    0x41: [ -0o270, -0o464, -0o5, -0o64, 0o125, 0o50, -0o22, 0o21, -0o16 ],
    0x42: [ -0o511, -0o1032, 0o14, 0o2, 0o12, 0o13, 0o0, 0o5, -0o4 ],
    0x43: [ -0o1161, -0o1144, -0o327, 0o107, 0o171, 0o171, 0o60, -0o21, -0o72 ],
    0x44: [ -0o343, -0o751, 0o300, 0o334, 0o60, -0o54, -0o76, 0o147, 0o7 ],
    0x45: [ -0o1160, -0o1242, -0o35, 0o450, -0o13, 0o145, 0o223, -0o57, -0o152 ],
    0x47: [ -0o373, -0o1045, 0o256, 0o557, 0o51, -0o266, -0o101, 0o303, 0o24 ],
    0x48: [ -0o1247, -0o1333, 0o245, 0o745, -0o272, 0o30, 0o401, 0o6, -0o223 ]
};

const TAJ2_SLAL = 0x25;

// ⟪ ſɭɔ ɭʃw 🔠 ⟫

interface Raqa {
    raqa: number;
    sefini: number;
    slal: number;
    slalVem2: number;
    k6ta: number;
    jek: number;
}

const RAQA_CSARA: Record<number, Raqa> = {
    0x0: { raqa: 0o532 / 0o10, sefini: 0o6 / 0o10, slal: 0x25, slalVem2: 0o0, k6ta: 0o2 / 0o10, jek: 0o6 / 0o10 },
    0x1: { raqa: 0o524 / 0o10, sefini: 0o6 / 0o10, slal: 0x25, slalVem2: 0o1 / 0o10, k6ta: 0o7 / 0o10, jek: 0o12 / 0o10 },
    0x2: { raqa: 0o522 / 0o10, sefini: 0o1, slal: 0x25, slalVem2: 0o2 / 0o10, k6ta: 0o5 / 0o10, jek: 0o7 / 0o10 },
    0x3: { raqa: 0o512 / 0o10, sefini: 0o12 / 0o10, slal: 0x25, slalVem2: 0o3 / 0o10, k6ta: 0o5 / 0o10, jek: 0o4 / 0o10 },
    0x4: { raqa: 0o476 / 0o10, sefini: 0o12 / 0o10, slal: 0x14, slalVem2: 0o7 / 0o20, k6ta: 0o7 / 0o10, jek: 0o1 },
    0x5: { raqa: 0o434 / 0o10, sefini: 0o14 / 0o10, slal: 0x29, slalVem2: 0o5 / 0o10, k6ta: 0o6 / 0o10, jek: 0o7 / 0o10 },
    0x6: { raqa: 0o404 / 0o10, sefini: 0o36 / 0o10, slal: 0x00, slalVem2: 0o6 / 0o10, k6ta: 0o2 / 0o10, jek: 0o7 / 0o10 },
    0x7: { raqa: 0o32, sefini: 0o26 / 0o10, slal: 0x08, slalVem2: 0o3 / 0o10, k6ta: 0o0, jek: 0o6 / 0o10 },
    0x8: { raqa: 0o244 / 0o10, sefini: 0o24 / 0o10, slal: 0x27, slalVem2: 0o4 / 0o10, k6ta: 0o0, jek: 0o7 / 0o10 },
    0x9: { raqa: 0o0, sefini: 0o0, slal: 0x25, slalVem2: 0o0, k6ta: 0o0, jek: 0o0 },
    0xA: { raqa: 0o12, sefini: 0o3, slal: 0x47, slalVem2: 0o6 / 0o10, k6ta: 0o0, jek: 0o12 / 0o10 }
};
const RAQA_Q6K2: Record<number, Raqa> = {
    0x08: { raqa: 0o532 / 0o10, sefini: 0o6 / 0o10, slal: 0x47, slalVem2: 0o4 / 0o10, k6ta: 0o0, jek: 0o4 / 0o10 },
    0x19: { raqa: 0o52, sefini: 0o1, slal: 0x25, slalVem2: 0o3 / 0o10, k6ta: 0o4 / 0o10, jek: 0o5 / 0o10 },
    0x38: { raqa: 0o51, sefini: 0o14 / 0o10, slal: 0x12, slalVem2: 0o3 / 0o10, k6ta: 0o5 / 0o10, jek: 0o6 / 0o10 },
    0x48: { raqa: 0o504 / 0o10, sefini: 0o16 / 0o10, slal: 0x12, slalVem2: 0o7 / 0o20, k6ta: 0o6 / 0o10, jek: 0o7 / 0o10 },
    0x58: { raqa: 0o45, sefini: 0o16 / 0o10, slal: 0x25, slalVem2: 0o4 / 0o10, k6ta: 0o6 / 0o10, jek: 0o1 },
    0x78: { raqa: 0o344 / 0o10, sefini: 0o26 / 0o10, slal: 0x04, slalVem2: 0o4 / 0o10, k6ta: 0o0, jek: 0o6 / 0o10 },
    0xB0: { raqa: 0o532 / 0o10, sefini: 0o6 / 0o10, slal: 0x09, slalVem2: 0o7 / 0o10, k6ta: 0o0, jek: 0o3 / 0o10 },
    0xB2: { raqa: 0o444 / 0o10, sefini: 0o26 / 0o10, slal: 0x00, slalVem2: 0o6 / 0o10, k6ta: 0o6 / 0o10, jek: 0o5 / 0o10 },
    0xC2: { raqa: 0o45, sefini: 0o14 / 0o10, slal: 0x13, slalVem2: 0o4 / 0o10, k6ta: 0o7 / 0o10, jek: 0o13 / 0o20 },
    0xD2: { raqa: 0o41, sefini: 0o3, slal: 0x00, slalVem2: 0o6 / 0o10, k6ta: 0o3 / 0o10, jek: 0o7 / 0o10 },
    0xE2: { raqa: 0o476 / 0o10, sefini: 0o12 / 0o10, slal: 0x14, slalVem2: 0o7 / 0o20, k6ta: 0o7 / 0o10, jek: 0o1 },
    0xE6: { raqa: 0o476 / 0o10, sefini: 0o12 / 0o10, slal: 0x14, slalVem2: 0o7 / 0o20, k6ta: 0o3 / 0o10, jek: 0o1 },
    0xE8: { raqa: 0o444 / 0o10, sefini: 0o14 / 0o10, slal: 0x29, slalVem2: 0o4 / 0o10, k6ta: 0o6 / 0o10, jek: 0o1 }
};
const PATA_RAQA = 0o532 / 0o10;
const SLAL_K6HA_RAQA = 0o32;
const KETU_KOL2 = -0o2 / 0o10;
const H2_N2K = 0o32;

const HAXE = { siraq: 0x0, kataq: 0x1, jek: 0x2, ruru: 0x3, h2: 0x4, lul2: 0x5, lul2Jek: 0x6, mnuq2: 0x7 } as const;

function ketuRaqa(k2p2: number): Raqa {
    return RAQA_Q6K2[k2p2] ?? RAQA_CSARA[k2p2 >> 0x4] ?? RAQA_CSARA[0x9];
}

function ketuHaxe(k2p2: number): number {
    if ( k2p2 === 0x39 || k2p2 === 0x49 ) return HAXE.ruru;
    const k21e = k2p2 & 0xF;
    return k21e === 0x8 || k21e === 0x9 ? HAXE.jek : k21e;
}

const JEK_K2P2 = [ 0x32, 0x38, 0x42, 0x46, 0x48, 0x52, 0x58, 0xB2, 0xC2, 0xD2 ];

function kataqSe(kek: Kek | undefined): boolean {
    return !!kek && !kek.waja && [ 0x31, 0x41, 0x51, 0x61 ].includes(kek.k2p2);
}

function jekSe(kek: Kek | undefined): boolean {
    return !!kek && !kek.waja && JEK_K2P2.includes(kek.k2p2);
}

function slalKox2q(saxe: number[], ksoz: number[], ksozVem2: number): number[] {
    return saxe.map(( kek, n2k ) => kek * ( 0o1 - ksozVem2 ) + ksoz[n2k] * ksozVem2);
}

// ⟪ j͑ʃᴜ ֭ſɭᴜƽ ꞁȷ̀ᴜ }ʃꞇ 📏 ⟫

const SAHAK_STIH2 = {
    waja: 0o141 / 0o2000, wajaBaj2wa: 0o205 / 0o10000, kataq: 0o31 / 0o400, kataqPtoxku: 0o47 / 0o1000, jek: 0o33 / 0o400, jekPtoxku: 0o45 / 0o1000, mnuq2: 0o11 / 0o200, siraq: 0o167 / 0o4000, lul2: 0o177 / 0o4000,
    ruru: 0o203 / 0o10000, h2: 0o63 / 0o1000, hase: 0o65 / 0o2000, pticki: 0o63 / 0o2000, jekKek: 0o43 / 0o1000, mnuq2Saxe: 0o57 / 0o2000, vta3a: 0o115 / 0o2000, tlakakKataq: 0o63 / 0o2000, q6h6: 0o207 / 0o4000
};
const TLAKAK_STIH2: Record<number, number> = { [TAJ2_TLAKAK]: 0o63 / 0o1000, 0x00: 0o33 / 0o100, 0x01: 0o51 / 0o200, 0x02: 0o173 / 0o1000, 0x03: 0o5 / 0o10, 0x04: 0o33 / 0o100, 0x05: 0o33 / 0o100 };
const SAXE_STIH2 = 0o1 / 0o20;

/* ſɭʞɹ ʌ j͑ʃƨꞇ ֭ſɭɹ ʌ ɭl̀э ʃɜ j͐ʃɔ ⟅
    @param kefCsara ( Kef[] ) - ʃɜ j͐ʃɔ.
    @param seheni ( Seheni ) - ʃᴜͷ̗.
@returns j͑ʃƨꞇ ֭ſɭɹ */
export function stih2Kf2(kefCsara: Kef[], seheni: Seheni): Stih2Csara {
    const sahakCsara: Sahak[] = [];
    const catu5ekCsara: Catu5ek[] = [];
    const j2waCsara: J2waSahak[] = [];
    const vta3aCsara: Vta3aSahak[] = [];
    const sehe = 0o33 / 0o40 / seheni.seheni;
    const xafaSehe = Math.min(0o12 / 0o10, Math.sqrt(sehe));
    const l2haKek = kefCsara.flatMap(( kef ) => kef.xezCsara.flatMap(( xez ) => xez.kekCsara));
    const tlakakKp6te = kefCsara[kefCsara.length - 0o1].tlakak;
    let stih2 = SAXE_STIH2;
    let kekN2k = 0o0;

    const siraqWaja = ( n2k: number, c2w2q: number ): number[] | null => {
        for ( let kek = n2k + c2w2q; kek >= 0o0 && kek < l2haKek.length; kek += c2w2q ) {
            if ( l2haKek[kek].waja ) return WAJA_SLAL[l2haKek[kek].k2p2];
        }
        return null;
    };
    const catu5ek = ( catu5ekSaxe: number, tlakak: number, raqa: number, sefini: number, l6da: number, xafa = 0o53 / 0o2000, h2 = 0o0 ) => {
        const saxe = catu5ekSaxe < SAXE_STIH2 + 0o51 / 0o10000 ? catu5ekSaxe - SAXE_STIH2 * 0o4 : catu5ekSaxe;
        catu5ekCsara.push({ saxe, tlakak, xafa: xafa * xafaSehe, raqa, sefini, l6da, h2 });
    };
    const neq2q = ( sahak: number, slal: number[], kek: Partial<Sahak> ): Sahak => {
        const pu1e0ni: Sahak = {
            saxe: stih2, tlakak: stih2 + sahak, slal, k6ha: 0o0, q6w6: 0o0, bal: 0o1, baz2Xafa: 0o0, f60ne0: 0o0, c2w2k: 0o1,
            jek: 0o1, k6ta: 0o0, lul2: 0o0, b2w2: 0o0, k6ke: 0o0, xafaC2w2k: 0o0, ...kek
        };
        sahakCsara.push(pu1e0ni);
        stih2 += sahak;
        return pu1e0ni;
    };

    const wajaNeq2q = ( kek: Kek, xez: Xez, tlakakXez: boolean, xafa: number ) => {
        const tete = new Set(kek.teteCsara);
        const l6da = kek.k2p2 >> 0x4;
        let sahak = SAHAK_STIH2.waja * ( 0o7 / 0o10 + l6da * ( 0o1 / 0o20 ) );
        if ( xez.baj2wa ) sahak += SAHAK_STIH2.wajaBaj2wa;
        if ( tlakakXez ) sahak *= 0o13 / 0o10;
        if ( tete.has(TETE.sahak) ) sahak *= 0o17 / 0o10;
        if ( tete.has(TETE.thal) ) sahak *= 0o11 / 0o20;
        sahak *= xafa;
        sahak += Math.max(0o0, xez.j2waCsara.length - 0o1) * ( 0o1 / 0o40 );
        let slal = WAJA_SLAL[kek.k2p2] ?? WAJA_SLAL[TAJ2_SLAL];
        if ( tete.has(TETE.c6ka) ) slal = slalKox2q(slal, WAJA_SLAL[0x00], 0o3 / 0o10);
        if ( tete.has(TETE.kz6l6) ) slal = slalKox2q(slal, WAJA_SLAL[0x28], 0o3 / 0o10);
        if ( tete.has(TETE.q6h6) ) slal = slalKox2q(slal, WAJA_SLAL[0x47], 0o7 / 0o20);
        if ( tete.has(TETE.soza) ) slal = slalKox2q(slal, WAJA_SLAL[0x00], 0o3 / 0o20);
        const neptoxku = tete.has(TETE.neptoxku);
        const saxe = stih2;
        neq2q(sahak * sehe, slal, {
            k6ha: tete.has(TETE.mnuq2) ? 0o4 / 0o10 : 0o0,
            q6w6: neptoxku ? 0o2 / 0o10 : tete.has(TETE.hase) ? 0o55 / 0o1000 : 0o0,
            bal: neptoxku ? 0o0 : 0o1,
            baz2Xafa: tete.has(TETE.hase) ? 0o7 / 0o10 : tete.has(TETE.f60ne0) ? -0o3 / 0o10 : 0o0,
            f60ne0: tete.has(TETE.f60ne0) ? 0o1 : 0o0,
            c2w2k: xez.baj2wa ? 0o11 / 0o10 : 0o1,
            lul2: tete.has(TETE.lul2) ? 0o4 / 0o10 : 0o0,
            b2w2: tete.has(TETE.b2w2) ? 0o1 : 0o0,
            k6ke: tete.has(TETE.k6ke) ? 0o1 : 0o0
        });
        if ( tete.has(TETE.pata) || tete.has(TETE.m2m2) ) catu5ek(saxe, stih2, PATA_RAQA, 0o1, 0o7 / 0o20, 0o51 / 0o1000);
        if ( tete.has(TETE.phuthu) ) neq2q(SAHAK_STIH2.hase * sehe, slal, { q6w6: 0o2 / 0o10, bal: 0o0 });
        if ( tete.has(TETE.pticki) ) neq2q(SAHAK_STIH2.pticki * sehe, slal, { q6w6: -0o1 / 0o10, bal: 0o0 });
    };

    const ketuNeq2q = ( kek: Kek, n2k: number, saxeSe: boolean ) => {
        const tete = new Set(kek.teteCsara);
        const saxeWaja = siraqWaja(n2k, -0o1);
        const ksozWaja = siraqWaja(n2k, 0o1);
        const wajaSlal = slalKox2q(saxeWaja ?? ksozWaja ?? WAJA_SLAL[TAJ2_SLAL], ksozWaja ?? saxeWaja ?? WAJA_SLAL[TAJ2_SLAL], ksozWaja ? 0o5 / 0o10 : 0o4 / 0o10);
        const ksozKek = l2haKek[n2k + 0o1];
        const tlakakKek = !ksozKek;
        const ptoxkuSe = tete.has(TETE.ptoxku);
        let haxe = ketuHaxe(kek.k2p2);
        const raqa = { ...ketuRaqa(kek.k2p2) };
        const jekSaxeSe = kek.k2p2 >= 0xE0 || ( tete.has(TETE.jek) && haxe !== HAXE.kataq );
        if ( kek.k2p2 === 0xE6 ) haxe = HAXE.lul2Jek;
        if ( kek.k2p2 === 0xB2 || kek.k2p2 === 0xC2 || kek.k2p2 === 0xD2 || kek.k2p2 === 0xE2 || kek.k2p2 === 0xE8 ) haxe = HAXE.jek;
        if ( haxe === HAXE.kataq && tete.has(TETE.mnuq2) && !tete.has(TETE.vta3a) ) haxe = HAXE.mnuq2;
        const lul2 = haxe === HAXE.lul2 || haxe === HAXE.lul2Jek || kek.k2p2 === 0xD2 || kek.k2p2 === 0x39 || kek.k2p2 === 0x49 || tete.has(TETE.lul2);

        if ( raqa.raqa === SLAL_K6HA_RAQA && ( ksozWaja ?? saxeWaja ) ) {
            const teruni = ( ksozWaja ?? saxeWaja )![0o1] / SLAL_P6ZUK - ( ksozWaja ?? saxeWaja )![0o3] / SLAL_P6ZUK;
            raqa.raqa += Math.max(-0o1, Math.min(0o4, 0o24 / 0o10 * ( teruni - 0o3 / 0o10 )));
        }

        let slal = slalKox2q(wajaSlal, WAJA_SLAL[raqa.slal], raqa.slalVem2);
        if ( tete.has(TETE.c6ka) ) slal = slalKox2q(slal, WAJA_SLAL[0x00], 0o6 / 0o10);
        if ( tete.has(TETE.kz6l6) ) slal = slalKox2q(slal, WAJA_SLAL[0x28], 0o5 / 0o10);
        if ( tete.has(TETE.q6h6) ) slal = slalKox2q(slal, WAJA_SLAL[0x47], 0o6 / 0o10);
        if ( tete.has(TETE.pata) ) slal = slalKox2q(slal, WAJA_SLAL[0x09], 0o4 / 0o10);

        const kz2f2Kek = l2haKek[n2k - 0o1];
        const saxeJek = !saxeSe && kataqSe(kz2f2Kek) && jekSe(kek);
        const ksozJek = kataqSe(kek) && jekSe(ksozKek) && !tete.has(TETE.phuthu) && !tete.has(TETE.pticki);
        const ketuVem2 = saxeJek ? 0o6 / 0o10 : ksozJek ? 0o13 / 0o20 : ( kz2f2Kek && !kz2f2Kek.waja ) || ( ksozKek && !ksozKek.waja ) ? 0o7 / 0o10 : 0o1;
        const sahakP6zuk = ketuVem2 * sehe * ( tete.has(TETE.sahak) ? 0o17 / 0o10 : 0o1 ) * ( tete.has(TETE.thal) ? 0o11 / 0o20 : 0o1 ) * ( tlakakKek ? 0o12 / 0o10 : 0o1 );
        const l2ha: Partial<Sahak> = {
            bal: ptoxkuSe ? 0o1 : 0o0,
            jek: ptoxkuSe && !JEK_K2P2.slice(0o1).includes(kek.k2p2) ? raqa.jek * ( 0o3 / 0o10 ) : raqa.jek,
            k6ta: raqa.k6ta,
            lul2: lul2 ? 0o1 : 0o0,
            b2w2: tete.has(TETE.b2w2) ? 0o1 : 0o0,
            k6ke: tete.has(TETE.k6ke) ? 0o1 : 0o0,
            baz2Xafa: tete.has(TETE.hase) ? 0o7 / 0o10 : tete.has(TETE.f60ne0) ? -0o3 / 0o10 : 0o0,
            f60ne0: tete.has(TETE.f60ne0) ? 0o1 : 0o0,
            k6ha: tete.has(TETE.mnuq2) ? 0o4 / 0o10 : 0o0
        };
        const haseQ6w6 = tete.has(TETE.hase) ? 0o1 / 0o20 : 0o0;
        const kol2L6da = tete.has(TETE.soza) ? 0o5 / 0o10 : 0o1;
        const saxeL2ha = stih2;

        if ( tete.has(TETE.mnuq2Saxe) ) {
            const saxe = stih2;
            neq2q(SAHAK_STIH2.mnuq2Saxe * sehe, slal, { ...l2ha, k6ha: 0o1, bal: 0o1 });
            if ( raqa.sefini ) catu5ek(saxe, stih2 + 0o51 / 0o10000, raqa.raqa, raqa.sefini, KETU_KOL2);
        }

        if ( tete.has(TETE.vta3a) ) {
            const saxe = stih2;
            const sahak = SAHAK_STIH2.vta3a * sahakP6zuk;
            const mnuq2 = haxe === HAXE.mnuq2 || tete.has(TETE.mnuq2);
            const muq = raqa.raqa > 0o52 || raqa.raqa === RAQA_CSARA[0x3].raqa || kek.k2p2 === 0xE6 ? 0o1 : 0o0;
            const fu36 = saxe + sahak * ( 0o5 / 0o10 );
            neq2q(sahak, slal, { ...l2ha, bal: ptoxkuSe || mnuq2 ? 0o6 / 0o10 : 0o0, q6w6: ptoxkuSe || mnuq2 ? 0o0 : 0o1 / 0o10, k6ha: mnuq2 ? 0o1 : 0o0 });
            catu5ek(saxe, stih2 - 0o61 / 0o20000, SLAL_K6HA_RAQA - 0o1, 0o24 / 0o10, KETU_KOL2, 0o173 / 0o10000);
            catu5ek(saxe, fu36, raqa.raqa, raqa.sefini, KETU_KOL2, muq ? 0o63 / 0o2000 : 0o203 / 0o20000);
            vta3aCsara.push({ stih2: fu36, raqa: raqa.raqa, vem2: muq ? 0o4 / 0o10 : raqa.raqa < 0o44 ? 0o7 / 0o10 : 0o2 / 0o10, muq });
            if ( tete.has(TETE.phuthu) ) neq2q(SAHAK_STIH2.hase * sehe, slal, { ...l2ha, bal: 0o0, q6w6: 0o115 / 0o400, k6ha: 0o0 });
            return;
        }

        const kataqJek = jekSaxeSe || tete.has(TETE.kataq);
        if ( haxe === HAXE.kataq || kataqJek ) {
            const saxe = stih2;
            const pticki = tete.has(TETE.pticki);
            const quk = tete.has(TETE.quk);
            const q6w6Kek = kek.k2p2 === 0x91;
            const sahak = ( kataqJek ? 0o6 / 0o10 : 0o1 ) * ( ptoxkuSe ? SAHAK_STIH2.kataqPtoxku : SAHAK_STIH2.kataq ) * sahakP6zuk;
            const kol2Raqa = kek.k2p2 === 0xE8 ? { ...raqa, raqa: SLAL_K6HA_RAQA, sefini: 0o26 / 0o10 } : raqa;
            const ptoxkuSaxe = tete.has(TETE.ptoxkuSaxe) && !ptoxkuSe;
            neq2q(sahak, slal, {
                ...l2ha,
                bal: q6w6Kek ? 0o0 : pticki ? 0o0 : ptoxkuSe ? 0o1 : ptoxkuSaxe ? 0o6 / 0o10 : 0o0,
                q6w6: q6w6Kek || pticki ? -0o1 / 0o10 : ptoxkuSe || ptoxkuSaxe ? haseQ6w6 : 0o115 / 0o1000,
                f60ne0: q6w6Kek ? 0o4 / 0o10 : l2ha.f60ne0,
                xafaC2w2k: pticki ? 0o1 : quk ? -0o1 : 0o0
            });
            if ( kol2Raqa.sefini ) catu5ek(saxe + 0o203 / 0o40000, stih2 - 0o203 / 0o100000, kol2Raqa.raqa, kol2Raqa.sefini, KETU_KOL2, kol2Raqa.raqa > 0o46 ? 0o45 / 0o2000 : 0o57 / 0o2000);
            if ( kek.k2p2 === 0x91 && tete.has(TETE.q6h6) ) catu5ek(saxe, stih2, 0o12, 0o3, -0o1 / 0o10, 0o63 / 0o2000);
            if ( kataqJek ) {
                neq2q(SAHAK_STIH2.jekKek * sahakP6zuk * ( ptoxkuSe ? 0o6 / 0o10 : 0o1 ), slal, { ...l2ha, q6w6: pticki ? -0o1 / 0o10 : ptoxkuSe ? 0o63 / 0o2000 + haseQ6w6 : 0o163 / 0o1000, bal: ptoxkuSe ? 0o7 / 0o10 : 0o0, xafaC2w2k: pticki ? 0o2 : 0o0 });
                catu5ek(saxe, stih2, raqa.raqa, raqa.sefini, ( pticki ? 0o57 / 0o2000 : 0o27 / 0o400 ) * kol2L6da);
            }
            if ( tete.has(TETE.phuthu) ) {
                neq2q(SAHAK_STIH2.hase * sahakP6zuk, ksozWaja ?? slal, { ...l2ha, bal: ptoxkuSe ? 0o6 / 0o10 : 0o0, q6w6: ptoxkuSe ? 0o163 / 0o2000 : 0o115 / 0o400, k6ha: 0o0 });
            } else if ( pticki ) {
                neq2q(SAHAK_STIH2.pticki * sahakP6zuk, ksozWaja ?? slal, { ...l2ha, bal: 0o0, q6w6: -0o1 / 0o10, f60ne0: 0o3 / 0o10, xafaC2w2k: 0o1 });
            } else if ( tlakakKek && !kataqJek && !q6w6Kek ) {
                neq2q(SAHAK_STIH2.tlakakKataq * sehe, slal, { ...l2ha, bal: 0o0, q6w6: 0o63 / 0o400 });
            } else if ( !ptoxkuSe && !kataqJek && ksozKek && raqa.sefini && !q6w6Kek && !ksozJek ) {
                neq2q(( raqa.raqa < 0o40 ? 0o45 / 0o4000 : 0o51 / 0o10000 ) * sehe, ksozKek.waja ? ksozWaja! : slal, { ...l2ha, bal: 0o2 / 0o10, q6w6: 0o55 / 0o1000 });
            }
        } else if ( haxe === HAXE.mnuq2 ) {
            const saxe = stih2;
            neq2q(SAHAK_STIH2.mnuq2 * sahakP6zuk * ( ptoxkuSe ? 0o1 : 0o13 / 0o10 ), slal, { ...l2ha, k6ha: 0o12 / 0o10, q6w6: ptoxkuSe ? haseQ6w6 : 0o43 / 0o200, c2w2k: 0o1 });
            catu5ek(saxe, stih2, raqa.raqa, raqa.sefini, KETU_KOL2);
            if ( kek.k2p2 === 0xB0 ) catu5ek(saxe, stih2, SLAL_K6HA_RAQA, 0o24 / 0o10, KETU_KOL2);
        } else if ( haxe === HAXE.jek || haxe === HAXE.lul2Jek ) {
            const saxe = stih2;
            const q6w6Kek = kek.k2p2 === 0x92;
            const sahak = ( q6w6Kek ? SAHAK_STIH2.q6h6 : ptoxkuSe ? SAHAK_STIH2.jekPtoxku : SAHAK_STIH2.jek ) * sahakP6zuk;
            const pticki = tete.has(TETE.pticki);
            neq2q(sahak, q6w6Kek ? wajaSlal : slal, {
                ...l2ha,
                bal: ptoxkuSe ? 0o17 / 0o20 : 0o0,
                q6w6: pticki ? -0o1 / 0o10 : q6w6Kek ? ( ptoxkuSe ? 0o43 / 0o400 : 0o115 / 0o400 ) : ptoxkuSe ? 0o63 / 0o2000 + haseQ6w6 : 0o43 / 0o200,
                baz2Xafa: q6w6Kek && ptoxkuSe ? 0o1 : l2ha.baz2Xafa,
                xafaC2w2k: pticki ? 0o2 : 0o0
            });
            if ( raqa.sefini ) catu5ek(saxeJek ? saxe - 0o51 / 0o2000 : saxe, stih2, raqa.raqa, raqa.sefini, ( pticki ? 0o57 / 0o2000 : ptoxkuSe ? 0o55 / 0o1000 : 0o63 / 0o1000 ) * kol2L6da, raqa.raqa > 0o43 ? 0o57 / 0o2000 : 0o173 / 0o4000);
            if ( kek.k2p2 === 0xC2 || kek.k2p2 === 0x52 ) catu5ek(saxe, stih2, PATA_RAQA, 0o1, 0o11 / 0o10, 0o27 / 0o400);
            if ( kek.k2p2 === 0x08 ) catu5ek(saxe, stih2, 0o13, 0o3, 0o6 / 0o10, 0o11 / 0o200);
            if ( tete.has(TETE.phuthu) ) neq2q(SAHAK_STIH2.hase * sahakP6zuk, ksozWaja ?? slal, { ...l2ha, bal: 0o0, q6w6: 0o115 / 0o400 });
            if ( pticki ) neq2q(SAHAK_STIH2.pticki * sahakP6zuk, ksozWaja ?? slal, { ...l2ha, bal: 0o0, q6w6: -0o1 / 0o10 });
        } else if ( haxe === HAXE.ruru ) {
            const p2sa = kek.k2p2 === 0x39 || kek.k2p2 === 0x49;
            const saxe = stih2;
            neq2q(SAHAK_STIH2.ruru * ( p2sa ? 0o22 / 0o10 : 0o1 ) * Math.max(0o6 / 0o10, sahakP6zuk), slal, { ...l2ha, q6w6: ptoxkuSe ? haseQ6w6 : 0o63 / 0o400 });
            const kekSahak = p2sa ? ( stih2 - saxe ) * ( 0o3 / 0o10 ) : stih2 - saxe;
            catu5ek(saxe, saxe + kekSahak, raqa.raqa === 0o0 ? RAQA_CSARA[0x4].raqa : kek.k2p2 === 0x49 ? RAQA_CSARA[0x4].raqa : raqa.raqa, raqa.sefini, -0o7 / 0o20, 0o61 / 0o4000);
            if ( p2sa ) catu5ek(stih2 - kekSahak, stih2, RAQA_CSARA[0x2].raqa, 0o1, -0o7 / 0o20, 0o61 / 0o4000);
        } else if ( haxe === HAXE.h2 ) {
            const saxe = stih2;
            neq2q(SAHAK_STIH2.h2 * sahakP6zuk * ( saxeSe ? 0o1 : 0o7 / 0o10 ), slal, { ...l2ha, bal: !ptoxkuSe ? 0o0 : raqa.raqa > 0o52 ? 0o4 / 0o10 : 0o7 / 0o10, q6w6: ptoxkuSe ? 0o63 / 0o10000 + haseQ6w6 : 0o2 / 0o10 });
            catu5ek(saxe, stih2, raqa.raqa, raqa.sefini * ( 0o7 / 0o10 ), -0o3 / 0o20, 0o173 / 0o10000, H2_N2K);
        } else {
            const saxe = stih2;
            const lul2Kek = haxe === HAXE.lul2;
            const l6da = lul2Kek ? 0o5 / 0o20 : kek.k2p2 === 0xB0 ? 0o2 / 0o10 : kek.k2p2 >> 0x4 === 0x5 || kek.k2p2 >> 0x4 === 0x4 ? 0o5 / 0o10 : 0o3 / 0o10;
            neq2q(( lul2Kek ? SAHAK_STIH2.lul2 : SAHAK_STIH2.siraq ) * sahakP6zuk * ( ptoxkuSe ? 0o1 : 0o13 / 0o10 ), slal, { ...l2ha, bal: ptoxkuSe ? 0o6 / 0o10 : 0o0, q6w6: ptoxkuSe ? haseQ6w6 : 0o43 / 0o200 });
            const siraqRaqa = kek.k2p2 >> 0x4 === 0x4 && !lul2Kek ? { raqa: 0o45, sefini: 0o2 } : raqa;
            catu5ek(saxe, stih2, siraqRaqa.raqa, siraqRaqa.sefini, l6da * ( ptoxkuSe ? 0o1 : 0o4 / 0o10 ) * kol2L6da, 0o177 / 0o4000);
            if ( kek.k2p2 >> 0x4 === 0x4 && !lul2Kek ) sahakCsara[sahakCsara.length - 0o1].slal = slalKox2q(slal, WAJA_SLAL[0x29], 0o15 / 0o20);
        }

        if ( tete.has(TETE.pata) || tete.has(TETE.m2m2) ) catu5ek(saxeL2ha, stih2 + 0o51 / 0o4000 * sehe, PATA_RAQA, 0o1, tete.has(TETE.pata) ? 0o5 / 0o20 : 0o3 / 0o20, 0o11 / 0o200);
        if ( tete.has(TETE.q6h6) && kek.k2p2 >> 0x4 !== 0xA ) catu5ek(saxeL2ha, stih2, 0o12, 0o3, 0o7 / 0o20, 0o51 / 0o1000);
    };

    // ⟪ ɭl̀ɹ ᶅſᴜ 🎵 ⟫

    const l2haXez = kefCsara.flatMap(( kef ) => kef.xezCsara.map(( xez, n2k ) => ({ xez, saxeKef: n2k === 0o0 && !kef.xezCsara.some(( kekXez ) => kekXez.baj2wa) })));
    const j2waSe = l2haXez.some(( { xez } ) => xez.j2waCsara.length > 0o0);
    const kp6teVem2 = tlakakKp6te === 0x05 ? 0o27 / 0o20 : 0o1;
    const j2waNeq2q = ( saxe: number, tlakak: number, j2wa: number ) => j2waCsara.push({ saxe, tlakak, j2wa });

    l2haXez.forEach(( { xez, saxeKef }, xezN2k ) => {
        const xezSaxe = stih2;
        const tlakakXez = xezN2k === l2haXez.length - 0o1;
        let wajaSaxe = -0o1;
        const wajaVem2 = xez.kekCsara.filter(( kek ) => kek.waja).length;
        xez.kekCsara.forEach(( kek, n2k ) => {
            if ( kek.waja ) {
                if ( wajaSaxe < 0o0 ) wajaSaxe = stih2;
                const wajaN2k = xez.kekCsara.slice(0o0, n2k).filter(( saxeSe ) => saxeSe.waja).length;
                wajaNeq2q(kek, xez, tlakakXez, wajaVem2 === 0o1 ? 0o1 : wajaN2k === 0o0 ? 0o6 / 0o10 : 0o11 / 0o20);
            } else {
                ketuNeq2q(kek, kekN2k, n2k === 0o0);
            }
            kekN2k++;
        });
        if ( wajaSaxe < 0o0 ) wajaSaxe = xezSaxe;
        const saxeJ2wa = xezN2k === 0o0 ? 0o0 : j2waCsara[j2waCsara.length - 0o1].tlakak;
        const xafaJ2wa = -0o22 / 0o10 * Math.min(0o1, xezN2k / Math.max(0o10, l2haXez.length)) * seheni.j2waSefini;
        if ( xez.j2waCsara.length ) {
            const j2waKf2 = ( vem2: number ) => ( Math.min(vem2, K2FE_J2WA) - 0o34 / 0o10 ) * ( 0o17 / 0o10 ) * seheni.j2waSefini * kp6teVem2 + xafaJ2wa;
            const wajaSahak = stih2 - wajaSaxe;
            const saxeRaqa = Math.max(saxeJ2wa, wajaSaxe - 0o51 / 0o4000);
            if ( saxeRaqa > saxeJ2wa ) j2waNeq2q(saxeJ2wa, saxeRaqa, j2waKf2(xez.j2waCsara[0o0]));
            xez.j2waCsara.forEach(( vem2, n2k ) => {
                const saxe = n2k === 0o0 ? saxeRaqa : wajaSaxe + wajaSahak * n2k / xez.j2waCsara.length;
                j2waNeq2q(saxe, wajaSaxe + wajaSahak * ( n2k + 0o1 ) / xez.j2waCsara.length, j2waKf2(vem2));
            });
            return;
        }
        const baj2wa = xez.baj2wa ? 0o32 / 0o10 : saxeKef ? 0o21 / 0o10 : 0o0;
        const sost2 = ( wajaSaxe + stih2 ) / 0o2;
        const j2wa = baj2wa * seheni.j2waSefini * kp6teVem2 + xafaJ2wa;
        if ( !tlakakXez || j2waSe ) {
            j2waNeq2q(saxeJ2wa, stih2, j2wa);
        } else if ( tlakakKp6te === 0x04 ) {
            j2waNeq2q(saxeJ2wa, wajaSaxe + ( sost2 - wajaSaxe ) * ( 0o6 / 0o10 ), j2wa - seheni.j2waSefini);
            j2waNeq2q(wajaSaxe + ( sost2 - wajaSaxe ) * ( 0o6 / 0o10 ), stih2, j2wa + 0o64 / 0o10 * seheni.j2waSefini);
        } else if ( tlakakKp6te === 0x02 || tlakakKp6te === 0x01 ) {
            j2waNeq2q(saxeJ2wa, sost2, j2wa - 0o4 / 0o10 * seheni.j2waSefini);
            j2waNeq2q(sost2, stih2, j2wa + 0o16 / 0o10 * seheni.j2waSefini);
        } else {
            j2waNeq2q(saxeJ2wa, wajaSaxe + ( sost2 - wajaSaxe ) * ( 0o4 / 0o10 ), j2wa);
            j2waNeq2q(wajaSaxe + ( sost2 - wajaSaxe ) * ( 0o4 / 0o10 ), stih2, j2wa - 0o42 / 0o10 * seheni.j2waSefini);
        }
    });

    for ( const kek of catu5ekCsara ) if ( kek.tlakak >= stih2 - 0o61 / 0o10000 ) kek.tlakak += 0o2 / 0o10;
    return { sahakCsara, catu5ekCsara, j2waCsara, vta3aCsara, tlakak: stih2 + ( TLAKAK_STIH2[tlakakKp6te] ?? 0o2 / 0o10 ) * Math.sqrt(sehe) };
}

const K2FE_J2WA = 0o13;
