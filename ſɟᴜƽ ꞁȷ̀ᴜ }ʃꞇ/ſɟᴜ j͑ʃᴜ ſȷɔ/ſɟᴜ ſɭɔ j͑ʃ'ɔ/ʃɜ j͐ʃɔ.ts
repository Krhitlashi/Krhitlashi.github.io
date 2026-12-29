// ≺⧼ ʃɜ j͐ʃɔ 🔊 ⧽≻

// ⟪ ֭ſɭᴜ ı],ɔ 📦 ⟫

export interface Kek {
    k2p2: number;
    waja: boolean;
    teteCsara: number[];
}

export interface Xez {
    kekCsara: Kek[];
    j2waCsara: number[];
    baj2wa: boolean;
}

export interface Kef {
    xezCsara: Xez[];
    tlakak: number;
}

export const TAJ2_TLAKAK = -0o1;

// ⟪ ſɭɘэ ſɭɘɹ 🔢 ⟫

export const K2FE_SAXE = 0xE040;
export const K2FE_K2P2 = 0xE000;
export const K2FE_TETE = 0xE080;
export const KETU_WUK2 = 0xE100;
export const KETU_M2M2 = 0xE200;
export const WAJA_K2P2 = 0xE300;
export const TETE_WUK2 = 0xE400;
export const TETE_M2M2 = 0xE500;
export const J2WA_K2P2 = 0xE430;
export const BAJ2WA_K2P2 = 0xE442;
export const KP6TE_K2P2 = 0xE600;
export const C2K_K2P2 = 0xE624;
export const KEF_K2P2 = 0xE625;
export const KEF_P2SA_K2P2 = 0xE626;
export const QUN2_KETU = 0xF1;
export const K2FE_SEFINI = 0o30;

// ⟪ ſɭɔ ɭʃw 🔠 ⟫

export const KETU_IPA: Record<number, [ string, string ]> = {
    0x00: [ "β̞̊", "β̞" ], 0x01: [ "p", "b" ], 0x02: [ "ɸ", "β" ], 0x03: [ "ⱱ̟̊", "ⱱ̟" ], 0x04: [ "ʙ̥", "ʙ" ], 0x05: [ "l̼̊", "l̼" ], 0x07: [ "m̥", "m" ], 0x08: [ "ɸˠ", "βˠ" ],
    0x10: [ "ʋ̥", "ʋ" ], 0x11: [ "p̪", "b̪" ], 0x12: [ "f", "v" ], 0x13: [ "ⱱ̥", "ⱱ" ], 0x14: [ "ʙ̪̊", "ʙ̪" ], 0x17: [ "ɱ̊", "ɱ" ], 0x19: [ "s̼", "z̼" ],
    0x20: [ "ɹ̼̊", "ɹ̼" ], 0x21: [ "t̼", "d̼" ], 0x22: [ "θ̼", "ð̼" ], 0x23: [ "ɾ̼̊", "ɾ̼" ], 0x24: [ "r̼̊", "r̼" ], 0x27: [ "n̼̊", "n̼" ],
    0x30: [ "ɹ̪̊", "ɹ̪" ], 0x31: [ "t̪", "d̪" ], 0x32: [ "θ", "ð" ], 0x33: [ "ɾ̪̊", "ɾ̪" ], 0x34: [ "r̪̊", "r̪" ], 0x35: [ "l̪̊", "l̪" ], 0x36: [ "ɬ̪", "ɮ̪" ], 0x37: [ "n̪̊", "n̪" ], 0x38: [ "s̻̪", "z̻̪" ], 0x39: [ "ɺ̪̊͡ɺ̼̊", "ɺ̪͡ɺ̼" ],
    0x40: [ "ɹ̥", "ɹ" ], 0x41: [ "t", "d" ], 0x42: [ "s", "z" ], 0x43: [ "ɾ̥", "ɾ" ], 0x44: [ "r̥", "r" ], 0x45: [ "l̥", "l" ], 0x46: [ "ɬ", "ɮ" ], 0x47: [ "n̥", "n" ], 0x48: [ "s̪", "z̪" ], 0x49: [ "ɺ̥͡ɺ̼̊", "ɺ͡ɺ̼" ],
    0x50: [ "ɻ̊", "ɻ" ], 0x51: [ "ʈ", "ɖ" ], 0x52: [ "ʂ", "ʐ" ], 0x53: [ "ɽ̊", "ɽ" ], 0x54: [ "ɽ͡r̥", "ɽ͡r" ], 0x55: [ "ɭ̊", "ɭ" ], 0x57: [ "ɳ̊", "ɳ" ], 0x58: [ "ʂ̺", "ʐ̺" ],
    0x60: [ "j̊", "j" ], 0x61: [ "c", "ɟ" ], 0x62: [ "ç", "ʝ" ], 0x63: [ "ɟ̥̆", "ɟ̆" ], 0x64: [ "r̠̊ʲ", "r̠ʲ" ], 0x65: [ "ʎ̥", "ʎ" ], 0x67: [ "ɲ̥", "ɲ" ],
    0x70: [ "ɰ̊", "ɰ" ], 0x71: [ "k", "ɡ" ], 0x72: [ "x", "ɣ" ], 0x77: [ "ŋ̊", "ŋ" ], 0x78: [ "x̟", "ɣ̟" ],
    0x80: [ "ʁ̞̊", "ʁ̞" ], 0x81: [ "q", "ɢ" ], 0x82: [ "χ", "ʁ" ], 0x84: [ "ʀ̥", "ʀ" ], 0x85: [ "ʟ̠̊", "ʟ̠" ],
    0x91: [ "ʔ", "ʔ̬" ], 0x92: [ "h", "ɦ" ],
    0xA2: [ "ħ", "ʕ" ],
    0xB0: [ "ʍ", "w" ], 0xB2: [ "ɕ", "ʑ" ],
    0xC2: [ "ʃ", "ʒ" ],
    0xD2: [ "ʎ̝̊", "ʎ̝" ],
    0xE2: [ "ts", "dz" ], 0xE6: [ "tɬ", "dɮ" ], 0xE8: [ "kʂ", "ɡʐ" ],
    0xF1: [ "", "" ]
};

// ⟪ ᶅſᴜ ɭl̀ᴜ 🔡 ⟫

export const WAJA_IPA: Record<number, string> = {
    0x00: "i", 0x01: "y", 0x04: "ɨ", 0x05: "ʉ", 0x08: "ɯ", 0x09: "u",
    0x12: "ɪ", 0x13: "ʏ", 0x14: "ɪ̈", 0x15: "ʊ̈", 0x16: "ɯ̽", 0x17: "ʊ",
    0x21: "e", 0x22: "ø", 0x23: "ɘ", 0x24: "ɵ", 0x25: "ə", 0x27: "ɤ", 0x28: "o", 0x29: "ɚ",
    0x31: "ɛ", 0x32: "œ", 0x33: "ɜ", 0x34: "ɞ", 0x35: "ɐ", 0x37: "ʌ", 0x38: "ɔ",
    0x41: "æ", 0x42: "a", 0x43: "ɶ", 0x44: "ä", 0x45: "ɒ̈", 0x47: "ɑ", 0x48: "ɒ"
};

// ⟪ ſɭɘэ ɭʃɔ ɭʃɔ 〰️ ⟫

export const TETE = {
    phuthu: 0x00, ptoxku: 0x01, pticki: 0x02, vta3a: 0x03, quk: 0x04, sahak: 0x05, neptoxku: 0x06, b2w2: 0x07, mnuq2Saxe: 0x08, pata: 0x09,
    c6ka: 0x10, m2m2: 0x11, jek: 0x12, kataq: 0x13, hase: 0x14, f60ne0: 0x15, q6h6: 0x16, kz6l6: 0x17, mnuq2: 0x18, k6ke: 0x19,
    soza: 0x20, lul2: 0x22, ptoxkuSaxe: 0x24, thal: 0x28
} as const;

export const TETE_IPA: Record<number, string> = {
    0x00: "ʰ", 0x01: "̬", 0x02: "ʼ", 0x03: "ꜝ", 0x04: "↓", 0x05: "ː", 0x06: "̥", 0x07: "͎", 0x08: "ⁿ", 0x09: "ʷ",
    0x10: "ʲ", 0x11: "ᵝ", 0x12: "͡", 0x13: "͈", 0x14: "̤", 0x15: "̰", 0x16: "ˤ", 0x17: "ʶ", 0x18: "̃", 0x19: "♪",
    0x20: "̝", 0x22: "ˡ", 0x24: "ˬ", 0x28: "̆"
};

const TETE_SIRAQ: Record<string, number> = { "ʱ": 0x14, "ˀ": 0x15, "ˠ": 0x17, "̴": 0x17, "’": 0x02, "'": 0x02, ":": 0x05, "ˑ": 0x05, "ᵐ": 0x08, "ᵑ": 0x08, "ᶮ": 0x08, "̊": 0x06, "̹": 0x09 };

// ⟨ j͑ʃ'ƨᴜ ſ̀ȷᴜ 💥 ⟩
const VTA3A_IPA: Record<number, string> = { 0x01: "ʘ", 0x31: "ǀ", 0x41: "ǃ", 0x61: "ǂ", 0xE6: "ǁ", 0x51: "𝼊" };
const VTA3A_MNUQ2: Record<number, number> = { 0x07: 0x01, 0x37: 0x31, 0x47: 0x41, 0x67: 0x61, 0x57: 0x51 };
const QUK_IPA: Record<number, string> = { 0x01: "ɓ", 0x41: "ɗ", 0x51: "ᶑ", 0x61: "ʄ", 0x71: "ɠ", 0x81: "ʛ" };

// ⟨ ſᶘɔ j͐ʃw ʌ ʃɜ j͐ʃɔ 🔤 ⟩
const SIRAQ_IPA: Record<string, [ number, boolean, number[] ]> = {
    "ɥ": [ 0x60, true, [ TETE.pata ] ], "ɫ": [ 0x45, true, [ TETE.kz6l6 ] ], "ɧ": [ 0xC2, false, [ TETE.kz6l6 ] ], "ʜ": [ 0xA2, false, [ TETE.q6h6 ] ], "ʢ": [ 0xA2, true, [ TETE.q6h6 ] ],
    "ʡ": [ 0x91, false, [ TETE.q6h6 ] ], "ɴ": [ 0x81, true, [ TETE.mnuq2 ] ], "ʟ": [ 0x70, true, [ TETE.lul2 ] ], "ɺ": [ 0x43, true, [ TETE.lul2 ] ], "xʲ": [ 0x78, false, [] ], "𝼆": [ 0xD2, false, [] ],
    "ʦ": [ 0xE2, false, [] ], "ʣ": [ 0xE2, true, [] ], "ʧ": [ 0xC2, false, [ TETE.jek ] ], "ʤ": [ 0xC2, true, [ TETE.jek ] ], "ʨ": [ 0xB2, false, [ TETE.jek ] ], "ʥ": [ 0xB2, true, [ TETE.jek ] ],
    "g": [ 0x71, true, [] ], "ß": [ 0x02, true, [] ]
};
const SIRAQ_WAJA: Record<string, number> = { "ɝ": 0x29, "ᵻ": 0x14, "ᵿ": 0x15, "ɩ": 0x12, "ɷ": 0x17 };

// ⟪ ɭl̀ɹ ᶅſᴜ 🎵 ⟫

const J2WA_CSARA: number[][] = [ [ 0o0 ], [ 0o7 ], [ 0o4 ], [ 0o4, 0o7 ], [ 0o4, 0o0 ], [ 0o5, 0o2 ], [ 0o0, 0o4 ], [ 0o5, 0o7 ], [ 0o2 ], [ 0o5 ] ];
const J2WA_IPA: Record<string, number[]> = {
    "˩": [ 0o0 ], "˨": [ 0o2 ], "˧": [ 0o4 ], "˦": [ 0o5 ], "˥": [ 0o7 ],
    "̏": [ 0o0 ], "̀": [ 0o2 ], "̄": [ 0o4 ], "́": [ 0o5 ], "̋": [ 0o7 ], "̂": [ 0o7, 0o2 ], "̌": [ 0o2, 0o7 ],
    "⁰": [ 0o0 ], "¹": [ 0o1 ], "²": [ 0o2 ], "³": [ 0o3 ], "⁴": [ 0o4 ], "⁵": [ 0o5 ], "⁶": [ 0o6 ], "⁷": [ 0o7 ]
};
const J2WA_K2FE = [ "⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷" ];

// ⟪ ſɭɘэ ɭʃɔ 🔣 ⟫

const TLAKAK_IPA: Record<number, string> = { 0x00: "‖", 0x01: ";", 0x02: "|", 0x03: "…", 0x04: "?", 0x05: "!" };
const TLAKAK_SIRAQ: Record<string, number> = { "‖": 0x00, ".": 0x00, "\\": 0x00, ";": 0x01, "|": 0x02, ",": 0x02, "…": 0x03, "?": 0x04, "!": 0x05 };

// ⟪ ſɟᴜ ı],ɔ ſȷɹ 🔤 ⟫

const CAXEF2_KETU: Record<number, [ string, string ]> = {
    0x00: [ "ᶅſ", "п́" ], 0x01: [ "ſן", "ɘ" ], 0x02: [ "ſȷ", "ʞ" ], 0x07: [ "ŋᷠ", "c̭" ], 0x08: [ "ʃ", "ɀ" ],
    0x31: [ "ɭʃ'", "ⱷ᷐" ], 0x32: [ "j͑ʃ'", "ⰱ" ], 0x33: [ "ɽ͑ʃ'", "ƣ̋" ], 0x37: [ "}ʃ'", "c̏" ],
    0x41: [ "ɭʃ", "ƨ" ], 0x42: [ "j͑ʃ", "ɔ˞" ], 0x46: [ "j͐ʃ", "ͷ̗" ], 0x47: [ "}ʃ", "c̗" ], 0x48: [ "ɭ(", "ԏ͕" ],
    0x58: [ "ſɭ,", "ƴ" ], 0x60: [ "ɭl̀", "ᴎ" ], 0x61: [ "ſɟ", "ᴜ̭" ], 0x62: [ "ı],", "ᶗ‹" ], 0x67: [ "ſ͕ȷ", "ⱷ̮̀" ],
    0x71: [ "ſɭ", "ƽ" ], 0x72: [ "֭ſɭ", "ᴜ̩" ], 0x77: [ "ſ͕ɭ", "ȝ" ], 0x78: [ "ſ͔ɭ", "ɴ" ],
    0xE2: [ "ſᶘ", "ꝛ̗" ], 0xE6: [ "ſ̀ȷ", "ŋ" ], 0xE8: [ "ſɭˬ", "ɯ" ], 0xF1: [ "ꞁȷ̀", "" ]
};
const CAXEF2_WAJA: Record<string, number[]> = { "ꞇ": [ 0x00 ], "ɹ": [ 0x14 ], "w": [ 0x25 ], "ɜ": [ 0x27 ], "ɔ": [ 0x31 ], "ᴜ": [ 0x42 ], "э": [ 0x47 ], "ᴜꞇ": [ 0x25 ] };
const CAXEF2_KP6TE: Record<string, number> = { "⟅": 0xE600, "｡": 0xE602, "⸾": 0xE604, "⸙": 0xE606, "ʌ": KEF_K2P2, "v": KEF_P2SA_K2P2 };
const CAXEF2_K2FE = [ "ɔ", "ı", "ɿ", "ц", "э", "ꞟ", "ɩ", "ƨ", "ƨ̵", "ⱻ", "ɜ́", "ԏ", "u̵", "ᶔ", "ⲁ", "⌅̊" ];
const PIISE = "⺓";
const K2FE_KEF = [ "֭ſɭɔ ɭʃᴜ", "ı],ᴜ ſ͕ɭᴜ", "ſןɹ j͑ʃᴜ", "ɭʃɹ ı],ᴜ", "ɭʃᴜ ᶅſᴜ", "ſןэ ſɭ,ᴜ", "ſɭᴜ j͑ʃ'ᴜ", "ſɟɜ }ʃᴜ" ];

function k2feK2fe(kef: string): string {
    return kef.normalize("NFD").replace(/\u030A/g, "\u0325");
}

function htakaKf2(cax2l: Map<string, unknown>): string[] {
    return [ ...cax2l.keys() ].sort(( saxe, ksoz ) => ksoz.length - saxe.length);
}

const caxef2Cax2l = new Map<string, number[]>();
for ( const [ k2p2, [ wuk2, m2m2 ] ] of Object.entries(CAXEF2_KETU) ) {
    caxef2Cax2l.set(k2feK2fe(wuk2), [ KETU_WUK2 + Number(k2p2) ]);
    caxef2Cax2l.set(k2feK2fe("ȏ" + wuk2), [ KETU_WUK2 + Number(k2p2), TETE_WUK2 + TETE.vta3a ]);
    if ( m2m2 ) {
        caxef2Cax2l.set(k2feK2fe(m2m2), [ KETU_M2M2 + Number(k2p2) ]);
        caxef2Cax2l.set(k2feK2fe(m2m2 + "ȏ"), [ KETU_M2M2 + Number(k2p2), TETE_M2M2 + TETE.vta3a ]);
    }
}
caxef2Cax2l.set(k2feK2fe("ȏoͩſ̀ȷ"), [ KETU_WUK2 + 0xE6, TETE_WUK2 + TETE.vta3a, TETE_WUK2 + TETE.mnuq2 ]);
caxef2Cax2l.set(k2feK2fe("ŋoͩȏ"), [ KETU_M2M2 + 0xE6, TETE_M2M2 + TETE.vta3a, TETE_M2M2 + TETE.mnuq2 ]);
caxef2Cax2l.set(k2feK2fe("ⅎ"), [ TETE_M2M2 + TETE.mnuq2 ]);
for ( const [ waja, k2p2Csara ] of Object.entries(CAXEF2_WAJA) ) {
    caxef2Cax2l.set(k2feK2fe(waja), k2p2Csara.map(( k2p2 ) => WAJA_K2P2 + k2p2));
}
for ( const [ kp6te, k2p2 ] of Object.entries(CAXEF2_KP6TE) ) {
    caxef2Cax2l.set(k2feK2fe(kp6te), [ k2p2 ]);
}
const CAXEF2_HTAKA = htakaKf2(caxef2Cax2l);
const K2FE_HTAKA = CAXEF2_K2FE.map(( k2fe, vem2 ) => [ k2feK2fe(k2fe), vem2 ] as const).sort(( saxe, ksoz ) => ksoz[0o0].length - saxe[0o0].length);

// ⟪ ſ͔ɭɔ ſɭɹʞ ✍️ ⟫

/* ſɭʞɹ ʌ ſɭɘэ ſɭɘɹ ʌ ɭl̀э ſ͔ɭɔ ſɭɹʞ ⟅
    @param kef ( string ) - ſ͔ɭɔ ſɭɹʞ.
@returns ſɭɘэ ſɭɘɹ */
export function gek2fK2p2(kef: string): number[] {
    const saxe = k2feK2fe(kef).split(PIISE).join(k2feK2fe("ſןɹ j͑ʃɔ"));
    const pu1e0ni: number[] = [];
    let n2k = 0o0;
    let k2feSe = false;
    while ( n2k < saxe.length ) {
        if ( saxe.startsWith("ꞙɭ", n2k) ) {
            pu1e0ni.push(K2FE_SAXE);
            n2k += 0o2;
            k2feSe = true;
            continue;
        }
        const k2fe = k2feSe ? K2FE_HTAKA.find(( [ caxef2 ] ) => saxe.startsWith(caxef2, n2k)) : undefined;
        if ( k2fe ) {
            pu1e0ni.push(K2FE_K2P2 + k2fe[0o1]);
            n2k += k2fe[0o0].length;
            continue;
        }
        k2feSe = false;
        const caxef2 = CAXEF2_HTAKA.find(( kek ) => saxe.startsWith(kek, n2k));
        if ( caxef2 ) {
            pu1e0ni.push(...caxef2Cax2l.get(caxef2)!);
            n2k += caxef2.length;
            continue;
        }
        const k2p2 = saxe.codePointAt(n2k)!;
        pu1e0ni.push(k2p2);
        n2k += k2p2 > 0xFFFF ? 0o2 : 0o1;
        k2feSe = k2p2 === K2FE_SAXE;
    }
    return pu1e0ni;
}

function k2feKef(vem2: number): Kef[] {
    return vem2.toString(0o10).split("").flatMap(( k2fe ) => gek2fX2pa(K2FE_KEF[Number(k2fe)]));
}

/* ſɭʞɹ ʌ ʃɜ j͐ʃɔ ʌ ɭl̀э ſ͔ɭɔ ſɭɹʞ ⟅
    @param gek2f ( string ) - ſ͔ɭɔ ſɭɹʞ.
@returns ʃɜ j͐ʃɔ */
export function gek2fX2pa(gek2f: string): Kef[] {
    const x2pa: Kef[] = [];
    let kef: Kef = { xezCsara: [], tlakak: TAJ2_TLAKAK };
    let xez: Xez | null = null;
    let kek: Kek | null = null;
    let c2k = false;

    const kefTlakak = ( tlakak: number ) => {
        if ( kef.xezCsara.length ) {
            kef.tlakak = tlakak;
            x2pa.push(kef);
        } else if ( tlakak !== TAJ2_TLAKAK && x2pa.length && x2pa[x2pa.length - 0o1].tlakak === TAJ2_TLAKAK ) {
            x2pa[x2pa.length - 0o1].tlakak = tlakak;
        }
        kef = { xezCsara: [], tlakak: TAJ2_TLAKAK };
        xez = null;
        kek = null;
    };
    const xezSaxe = (): Xez => {
        xez = { kekCsara: [], j2waCsara: [], baj2wa: false };
        kef.xezCsara.push(xez);
        return xez;
    };

    for ( const k2p2 of gek2fK2p2(gek2f) ) {
        const haxe = k2p2 & 0xFF00;
        const kekK2p2 = k2p2 & 0xFF;
        if ( haxe === KETU_WUK2 ) {
            const kekXez: Xez = c2k && xez ? xez : xezSaxe();
            c2k = false;
            kek = { k2p2: kekK2p2, waja: false, teteCsara: [] };
            if ( kekK2p2 !== QUN2_KETU ) kekXez.kekCsara.push(kek);
        } else if ( haxe === KETU_M2M2 || haxe === WAJA_K2P2 ) {
            kek = { k2p2: kekK2p2, waja: haxe === WAJA_K2P2, teteCsara: [] };
            ( xez ?? xezSaxe() ).kekCsara.push(kek);
        } else if ( haxe === TETE_WUK2 && kekK2p2 >= 0x30 ) {
            const j2waXez: Xez = xez ?? xezSaxe();
            if ( kekK2p2 < 0x3A ) j2waXez.j2waCsara.push(...J2WA_CSARA[kekK2p2 - 0x30]);
            if ( k2p2 === BAJ2WA_K2P2 ) j2waXez.baj2wa = true;
        } else if ( haxe === TETE_WUK2 || haxe === TETE_M2M2 ) {
            kek?.teteCsara.push(kekK2p2);
        } else if ( k2p2 >= K2FE_TETE && k2p2 < K2FE_TETE + K2FE_SEFINI ) {
            ( xez ?? xezSaxe() ).j2waCsara.push(k2p2 - K2FE_TETE);
        } else if ( k2p2 >= K2FE_K2P2 && k2p2 < K2FE_K2P2 + K2FE_SEFINI ) {
            kefTlakak(TAJ2_TLAKAK);
            x2pa.push(...k2feKef(k2p2 - K2FE_K2P2));
        } else if ( k2p2 === C2K_K2P2 ) {
            c2k = true;
        } else if ( k2p2 === KEF_K2P2 || k2p2 === KEF_P2SA_K2P2 || k2p2 === K2FE_SAXE || k2p2 === 0o12 ) {
            kefTlakak(TAJ2_TLAKAK);
        } else if ( k2p2 >= KP6TE_K2P2 && k2p2 <= KP6TE_K2P2 + 0o5 ) {
            kefTlakak(k2p2 - KP6TE_K2P2);
        }
    }
    kefTlakak(TAJ2_TLAKAK);
    return x2pa.map(( kekKef ) => ({ ...kekKef, xezCsara: kekKef.xezCsara.filter(( kekXez ) => kekXez.kekCsara.length > 0o0) })).filter(( kekKef ) => kekKef.xezCsara.length > 0o0);
}

/* ſɭʞɹ ʌ ſ͔ɭɔ ſɭɹʞ ʌ ɭl̀э ʃɜ j͐ʃɔ ⟅
    @param x2pa ( Kef[] ) - ʃɜ j͐ʃɔ.
@returns ſ͔ɭɔ ſɭɹʞ */
export function x2paGek2f(x2pa: Kef[]): string {
    const caxef2 = ( ...k2p2Csara: number[] ) => String.fromCodePoint(...k2p2Csara);
    let gek2f = "";
    x2pa.forEach(( kef, kefN2k ) => {
        gek2f += kef.xezCsara.map(( xez ) => {
            const qun2 = !xez.kekCsara.length || xez.kekCsara[0o0].waja;
            const wuk2: Kek = qun2 ? { k2p2: QUN2_KETU, waja: false, teteCsara: [] } : xez.kekCsara[0o0];
            let xezGek2f = caxef2(KETU_WUK2 + wuk2.k2p2, ...wuk2.teteCsara.map(( tete ) => TETE_WUK2 + tete));
            if ( xez.baj2wa ) xezGek2f += caxef2(BAJ2WA_K2P2);
            xezGek2f += xez.j2waCsara.map(( j2wa ) => caxef2(K2FE_TETE + j2wa)).join("");
            for ( const kek of xez.kekCsara.slice(qun2 ? 0o0 : 0o1) ) {
                xezGek2f += caxef2(( kek.waja ? WAJA_K2P2 : KETU_M2M2 ) + kek.k2p2, ...kek.teteCsara.map(( tete ) => TETE_M2M2 + tete));
            }
            return xezGek2f;
        }).join(" ");
        if ( kef.tlakak !== TAJ2_TLAKAK ) {
            gek2f += " " + caxef2(KP6TE_K2P2 + kef.tlakak) + ( kefN2k < x2pa.length - 0o1 ? " " : "" );
        } else if ( kefN2k < x2pa.length - 0o1 ) {
            gek2f += " " + caxef2(KEF_K2P2) + " ";
        }
    });
    return gek2f;
}

// ⟪ ɽ͑ʃ'ᴜ ɭʃɔⅎ 🗣️ ⟫

const ipaCax2l = new Map<string, Kek>();
function ipaVe3aq(ipa: string, k2p2: number, waja: boolean, teteCsara: number[]) {
    const ksaka = k2feK2fe(ipa);
    if ( ksaka && !ipaCax2l.has(ksaka) ) ipaCax2l.set(ksaka, { k2p2, waja, teteCsara });
}
for ( const [ k2p2, [ neptoxku, ptoxku ] ] of Object.entries(KETU_IPA) ) {
    ipaVe3aq(neptoxku, Number(k2p2), false, []);
    ipaVe3aq(ptoxku, Number(k2p2), false, [ TETE.ptoxku ]);
}
for ( const [ k2p2, waja ] of Object.entries(WAJA_IPA) ) ipaVe3aq(waja, Number(k2p2), true, []);
for ( const [ waja, k2p2 ] of Object.entries(SIRAQ_WAJA) ) ipaVe3aq(waja, k2p2, true, []);
for ( const [ ipa, [ k2p2, ptoxku, teteCsara ] ] of Object.entries(SIRAQ_IPA) ) ipaVe3aq(ipa, k2p2, false, ptoxku ? [ TETE.ptoxku, ...teteCsara ] : teteCsara);
for ( const [ k2p2, ipa ] of Object.entries(VTA3A_IPA) ) ipaVe3aq(ipa, Number(k2p2), false, [ TETE.vta3a ]);
ipaVe3aq("!", 0x41, false, [ TETE.vta3a ]);
for ( const [ k2p2, ipa ] of Object.entries(QUK_IPA) ) ipaVe3aq(ipa, Number(k2p2), false, [ TETE.ptoxku, TETE.quk ]);
const IPA_HTAKA = htakaKf2(ipaCax2l);

const teteCax2l = new Map<string, number>();
for ( const [ tete, ipa ] of Object.entries(TETE_IPA) ) teteCax2l.set(k2feK2fe(ipa), Number(tete));
for ( const [ ipa, tete ] of Object.entries(TETE_SIRAQ) ) if ( !teteCax2l.has(k2feK2fe(ipa)) ) teteCax2l.set(k2feK2fe(ipa), tete);

const JEK_K21E = new Set([ 0x2, 0x6, 0x8, 0x9 ]);

function ketuSe(kek: Kek): boolean {
    return !kek.waja;
}

/* ſɟᴜ ɭʃᴜ ʌ ı],ɔƴ ⟅
    @param csara ( Kek[] ) - ʃɜ j͐ʃɔ.
@returns ı],ɔƴ */
function xezKaltok(csara: Kek[]): Kek[][] {
    const wajaN2k = csara.flatMap(( kek, n2k ) => kek.waja && ( n2k === 0o0 || ketuSe(csara[n2k - 0o1]) ) ? [ n2k ] : []);
    if ( wajaN2k.length < 0o2 ) return [ csara ];
    const pu1e0ni: Kek[][] = [];
    let saxe = 0o0;
    for ( const n2k of wajaN2k.slice(0o1) ) {
        pu1e0ni.push(csara.slice(saxe, n2k - 0o1));
        saxe = n2k - 0o1;
    }
    pu1e0ni.push(csara.slice(saxe));
    return pu1e0ni;
}

/* ſɭʞɹ ʌ ʃɜ j͐ʃɔ ʌ ɭl̀э ɽ͑ʃ'ᴜ ɭʃɔⅎ ⟅
    @param ipa ( string ) - ɽ͑ʃ'ᴜ ɭʃɔⅎ.
@returns ʃɜ j͐ʃɔ */
export function ipaX2pa(ipa: string): Kef[] {
    const x2pa: Kef[] = [];
    const saxe = k2feK2fe(ipa.replace(/[\[\]\/()]/g, " ")).replace(/\u035C/g, "\u0361");
    let kef: Kef = { xezCsara: [], tlakak: TAJ2_TLAKAK };
    let csara: Kek[] = [];
    let j2waCsara: number[] = [];
    let baj2wa = false;
    let teteSaxe: number[] = [];
    let c2k = false;

    const xezTlakak = () => {
        if ( csara.length ) {
            const kaltok = xezKaltok(csara);
            kaltok.forEach(( kekCsara, n2k ) => kef.xezCsara.push({ kekCsara, j2waCsara: n2k === kaltok.length - 0o1 ? j2waCsara : [], baj2wa: baj2wa && n2k === 0o0 }));
            j2waCsara = [];
        }
        if ( csara.length ) baj2wa = false;
        csara = [];
        c2k = false;
    };
    const kefTlakak = ( tlakak: number ) => {
        xezTlakak();
        if ( kef.xezCsara.length ) {
            kef.tlakak = tlakak;
            x2pa.push(kef);
        } else if ( tlakak !== TAJ2_TLAKAK && x2pa.length && x2pa[x2pa.length - 0o1].tlakak === TAJ2_TLAKAK ) {
            x2pa[x2pa.length - 0o1].tlakak = tlakak;
        }
        kef = { xezCsara: [], tlakak: TAJ2_TLAKAK };
        baj2wa = false;
    };

    let n2k = 0o0;
    while ( n2k < saxe.length ) {
        const caxef2 = saxe[n2k];
        const ksoz = saxe[n2k + 0o1];
        if ( caxef2 === "." && ksoz && /[^\s.]/.test(ksoz) ) {
            xezTlakak();
            n2k++;
            continue;
        }
        if ( /\s/.test(caxef2) ) {
            kefTlakak(TAJ2_TLAKAK);
            n2k++;
            continue;
        }
        if ( caxef2 === "ˈ" || caxef2 === "ˌ" ) {
            xezTlakak();
            baj2wa = caxef2 === "ˈ";
            n2k++;
            continue;
        }
        if ( caxef2 in TLAKAK_SIRAQ && !( caxef2 === "!" && ksoz && !/\s/.test(ksoz) ) ) {
            kefTlakak(TLAKAK_SIRAQ[caxef2]);
            n2k++;
            continue;
        }
        if ( caxef2 === "\u0361" ) {
            c2k = true;
            n2k++;
            continue;
        }
        const ksaka = IPA_HTAKA.find(( kek ) => saxe.startsWith(kek, n2k));
        if ( ksaka ) {
            const saxeKek = ipaCax2l.get(ksaka)!;
            const kek: Kek = { ...saxeKek, teteCsara: [ ...saxeKek.teteCsara, ...teteSaxe ] };
            teteSaxe = [];
            const c2kKek = csara[csara.length - 0o1];
            const c2kKetu = c2k && c2kKek && !c2kKek.waja && !kek.waja ? ipaCax2l.get(KETU_IPA[c2kKek.k2p2][0o0] + KETU_IPA[kek.k2p2][0o0]) : undefined;
            if ( c2kKetu ) {
                csara[csara.length - 0o1] = { ...c2kKetu, teteCsara: [ ...kek.teteCsara ] };
            } else if ( c2k && c2kKek && !c2kKek.waja && !kek.waja && ( c2kKek.k2p2 & 0xF ) === 0x1 && JEK_K21E.has(kek.k2p2 & 0xF) ) {
                csara[csara.length - 0o1] = { ...kek, teteCsara: [ ...kek.teteCsara, TETE.jek ] };
            } else {
                csara.push(kek);
            }
            c2k = false;
            n2k += ksaka.length;
            continue;
        }
        const kekKsoz = csara[csara.length - 0o1];
        if ( caxef2 in J2WA_IPA ) {
            j2waCsara.push(...J2WA_IPA[caxef2]);
        } else if ( caxef2 === "˞" && kekKsoz?.waja ) {
            kekKsoz.k2p2 = 0x29;
        } else if ( caxef2 === "ˡ" && ksoz === undefined && kekKsoz ) {
            kekKsoz.teteCsara.push(TETE.lul2);
        } else if ( teteCax2l.has(caxef2) ) {
            const tete = teteCax2l.get(caxef2)!;
            if ( tete === TETE.mnuq2Saxe ) {
                teteSaxe.push(tete);
            } else if ( kekKsoz && tete === TETE.neptoxku && !kekKsoz.waja ) {
                kekKsoz.teteCsara = kekKsoz.teteCsara.filter(( kekTete ) => kekTete !== TETE.ptoxku);
            } else if ( kekKsoz && !kekKsoz.teteCsara.includes(tete) ) {
                kekKsoz.teteCsara.push(tete);
            }
        }
        n2k++;
    }
    kefTlakak(TAJ2_TLAKAK);
    return x2pa;
}

/* ſɭɹʞ ʌ ɽ͑ʃ'ᴜ ɭʃɔⅎ ʌ ɭl̀э ſɭɔƽ ⟅
    @param kek ( Kek ) - ſɭɔƽ.
@returns ɽ͑ʃ'ᴜ ɭʃɔⅎ */
export function kekIpa(kek: Kek): string {
    let teteCsara = [ ...kek.teteCsara ];
    let ipa = "";
    const cata = ( ...kekCsara: number[] ) => { teteCsara = teteCsara.filter(( tete ) => !kekCsara.includes(tete)); };
    if ( kek.waja ) {
        ipa = WAJA_IPA[kek.k2p2] ?? "";
    } else if ( teteCsara.includes(TETE.vta3a) && ( kek.k2p2 in VTA3A_IPA || kek.k2p2 in VTA3A_MNUQ2 ) ) {
        ipa = VTA3A_IPA[VTA3A_MNUQ2[kek.k2p2] ?? kek.k2p2];
        if ( kek.k2p2 in VTA3A_MNUQ2 && !teteCsara.includes(TETE.mnuq2) ) teteCsara.push(TETE.mnuq2);
        cata(TETE.vta3a);
    } else if ( teteCsara.includes(TETE.quk) && teteCsara.includes(TETE.ptoxku) && kek.k2p2 in QUK_IPA ) {
        ipa = QUK_IPA[kek.k2p2];
        cata(TETE.quk, TETE.ptoxku);
    } else {
        ipa = ( KETU_IPA[kek.k2p2] ?? [ "", "" ] )[teteCsara.includes(TETE.ptoxku) ? 0o1 : 0o0];
        cata(TETE.ptoxku, TETE.neptoxku);
        if ( teteCsara.includes(TETE.jek) && ( kek.k2p2 & 0xF ) !== 0x1 && kek.k2p2 < 0xE0 ) {
            const raqa = ({ 0xB: 0x4, 0xC: 0x4, 0xD: 0x6 } as Record<number, number>)[kek.k2p2 >> 0x4] ?? kek.k2p2 >> 0x4;
            const kataq = KETU_IPA[( raqa << 0x4 ) + 0x1] ?? KETU_IPA[0x41];
            ipa = kataq[kek.teteCsara.includes(TETE.ptoxku) ? 0o1 : 0o0] + "\u0361" + ipa;
            cata(TETE.jek);
        }
    }
    const saxe = teteCsara.includes(TETE.mnuq2Saxe) ? TETE_IPA[TETE.mnuq2Saxe] : "";
    cata(TETE.mnuq2Saxe);
    return saxe + ipa + teteCsara.sort(( kekTete, ksoz ) => Number(/^\p{M}/u.test(TETE_IPA[ksoz] ?? "")) - Number(/^\p{M}/u.test(TETE_IPA[kekTete] ?? ""))).map(( tete ) => TETE_IPA[tete] ?? "").join("");
}

/* ſɭɹʞ ʌ ɽ͑ʃ'ᴜ ɭʃɔⅎ ʌ ɭl̀э ʃɜ j͐ʃɔ ⟅
    @param x2pa ( Kef[] ) - ʃɜ j͐ʃɔ.
@returns ɽ͑ʃ'ᴜ ɭʃɔⅎ */
export function x2paIpa(x2pa: Kef[]): string {
    return x2pa.map(( kef ) => {
        const xezIpa = kef.xezCsara.map(( xez, n2k ) =>
            ( xez.baj2wa ? "ˈ" : n2k > 0o0 ? "." : "" ) + xez.kekCsara.map(kekIpa).join("") + xez.j2waCsara.map(( j2wa ) => J2WA_K2FE[Math.min(j2wa, 0o7)]).join("")
        ).join("");
        return xezIpa + ( kef.tlakak !== TAJ2_TLAKAK ? " " + TLAKAK_IPA[kef.tlakak] : "" );
    }).join(" ").normalize("NFC");
}
