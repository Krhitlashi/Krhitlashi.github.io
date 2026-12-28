// ⟪ ֭ſɭᴜ ı],ɔ 📃 ⟫
// ⟨ ſɟᴜƽ ꞁȷ̀ᴜ j͑ʃ'ɜ ſןɹ ʌ ſɭᴜc̗ ɭʃᴜ ⟅

export const KEFHAXE: Readonly<Record<string, string>> = {
    "ſɟɹƽ ꞁȷ̀ᴜ }ʃꞇ": "Affix",
    "ſɭɔ ı],ɔ }ʃꞇ": "Evidential",
    "ſɭ,ɔ }ʃꞇ": "Verb",
    "ſɭ,ɔ ſ͔ɭɔ }ʃꞇ": "Verb",
    "ſ͕ɭᴜ ɭʃᴜ ʃɔ": "Pending",
    "j͑ʃɹ ᶅſɔ }ʃꞇ": "Adjective",
    "ſɭɹ ſȷɔ": "Number ( Noun )",
    "ſɭʞɔ }ʃꞇ": "Chemical ( Noun )",
    "ʃɜ j͐ʃɔ": "Sound ( Noun )",
    "ʃɔ": "Sound ( Noun )",
    "ŋᷠɜⅎᶗ‹": "Food ( Noun )",
    "ı],ᴜ ſ̀ȷɔ": "Plant ( Noun )",
    "ſןᴜ ſ͔ɭᴜ": "Animal ( Noun )",
    "ɭ(ᴜͷ̗": "Living Thing ( Noun )",
};

export function quqKefHateCa1ara(kefHate: string): string[] {
    return kefHate.normalize("NFC").split(/\s+/).filter(Boolean);
}

export function kefHateHat(kefHate: string, kefCa1ara: readonly string[]): boolean {
    if ( kefCa1ara.length === 0o0 ) return false;
    const hateCa1ara = quqKefHateCa1ara(kefHate);
    if ( hateCa1ara.length < kefCa1ara.length ) return false;
    for ( let n2k = 0o0; n2k <= hateCa1ara.length - kefCa1ara.length; n2k++ ) {
        let a1a = true;
        for ( let kefN2k = 0o0; kefN2k < kefCa1ara.length; kefN2k++ ) {
            if ( hateCa1ara[n2k + kefN2k] !== kefCa1ara[kefN2k] ) {
                a1a = false;
                break;
            }
        }
        if ( a1a ) return true;
    }
    return false;
}

export const KEFHAXE_CA1ARA: ReadonlyArray<{ kefCa1ara: string[]; araqKef: string }> =
    Object.entries(KEFHAXE).map(([ kefCa1ara, araqKef ]) => ({ kefCa1ara: quqKefHateCa1ara(kefCa1ara), araqKef }));

function quqHateKef(haxe: string): string {
    const a1a = haxe.match( /\(\s*(\w+)\s*\)$/ );
    if ( a1a ) return a1a[0o1];
    return haxe;
}

export function b6n2baHaxe(haxe: string, psazHaxe: string, ne1aKp6texemasaitaf = false): string {
    for ( const eskek of KEFHAXE_CA1ARA ) {
        if ( kefHateHat(haxe, eskek.kefCa1ara) ) return ne1aKp6texemasaitaf ? quqHateKef(eskek.araqKef) : eskek.araqKef;
    }
    for ( const eskek of KEFHAXE_CA1ARA ) {
        if ( kefHateHat(psazHaxe, eskek.kefCa1ara) ) return ne1aKp6texemasaitaf ? quqHateKef(eskek.araqKef) : eskek.araqKef;
    }
    return "Noun";
}

// ⟨ j͑ʃ'ɔ ſȷᴜͷ̗ ʌ j͑ʃ'ɜ ſןɹ 📃 ⟩
export function kubaK61eSwes(eskek: unknown, k2fNfc: boolean): string {
    if ( eskek === null || eskek === undefined ) return "";
    const k61e = String(eskek).replace(/\r?\n/g, " ");
    return ( k2fNfc ? k61e.normalize("NFC") : k61e ).trim();
}

// ⟨ ſɟᴜƽ ꞁȷ̀ᴜ j͑ʃ'ɜ ſןɹ 📃 ⟩
export async function b6tem2SakCa1ara(k6h6: string): Promise<unknown[][]> {
    const [ XLSX, xema ] = await Promise.all([ import("xlsx"), fetch(k6h6) ]);
    if ( !xema.ok ) {
        throw new Error("HTTP " + xema.status + " loading " + k6h6);
    }
    const p2saKuba = await xema.arrayBuffer();
    const xlsxKuba = XLSX.read(p2saKuba, { type: "array" });
    const cax2l = xlsxKuba.Sheets[xlsxKuba.SheetNames[0o0]!]!;
    return XLSX.utils.sheet_to_json<unknown[]>(cax2l, {
        header: 0o1,
        defval: "",
        raw: false,
    });
}
