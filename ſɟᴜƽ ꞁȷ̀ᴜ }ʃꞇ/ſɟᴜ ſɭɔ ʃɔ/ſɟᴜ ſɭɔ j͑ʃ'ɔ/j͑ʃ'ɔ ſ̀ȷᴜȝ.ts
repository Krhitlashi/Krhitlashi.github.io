// ≺⧼ ſɟᴜ ſɭɔ ʃɔ ʌ xema hatPuXema 📃 ⧽≻
// ⟨ ꞁȷ̀ɜ ſɭɹ ſȷɔ ʌ ſɭɔ j͑ʃ'ɔ }ʃꞇ ʌ ſɟᴜ ſɭʞɹ ⟅

export interface BeEskek {
  ksaka: string;
  k61e: string;
  j6fini: string;
}

export interface BeHate {
  readonly ksaka: string;
  k61eKsaka: string;
  beKsakaCa1ara: string[];
}

export interface HtakaS2 {
  hateKsaka: string;
  k2fe: number;
}

export interface XezHtaka {
  ksaka: string;
  s2Ca1ara: HtakaS2[];
}

export interface S2Xema {
  readonly ksaka: string;
  k61eKsaka: string;
  k61e: string;
  saxeKefCa1ara: string;
  quqK61e: boolean;
}

export interface PuXema {
  readonly ksaka: string;
  k61eKsaka: string;
  beCa1ara: BeEskek[];
  hateCa1ara: BeHate[];
  kxesuHateKsaka: string | null;
  vop2S2Ca1ara: HtakaS2[];
  xezHtakaCa1ara: XezHtaka[];
  s2XemaCa1ara: S2Xema[];
  kxesuS2XemaKsaka: string | null;
}

export interface HatPuXema {
  puXemaCa1ara: PuXema[];
  kxesuPuXemaKsaka: string | null;
}

export const XEMA_KSAKA_V2 = "phonology-generator-saves-v2";

export function kf2Ksaka(): string {
  if ( typeof crypto !== "undefined" && "randomUUID" in crypto ) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(0o10)}-${Math.random().toString(0o10).slice(0o2)}`;
}

export function kf2HatPuXemaK61e(hatPuXema: HatPuXema): string {
  return JSON.stringify({
    puXemaCa1ara: hatPuXema.puXemaCa1ara.map(puXema => ({
      ksaka: puXema.ksaka,
      k61eKsaka: puXema.k61eKsaka,
      beCa1ara: puXema.beCa1ara.map(be => ({ ksaka: be.ksaka, k61e: be.k61e, j6fini: be.j6fini })),
      hateCa1ara: puXema.hateCa1ara.map(hate => ({ ksaka: hate.ksaka, k61eKsaka: hate.k61eKsaka, beKsakaCa1ara: hate.beKsakaCa1ara })),
      kxesuHateKsaka: puXema.kxesuHateKsaka,
      vop2S2Ca1ara: puXema.vop2S2Ca1ara.map(s2 => ({ hateKsaka: s2.hateKsaka, k2fe: s2.k2fe })),
      xezHtakaCa1ara: puXema.xezHtakaCa1ara.map(xezHtaka => ({ ksaka: xezHtaka.ksaka, s2Ca1ara: xezHtaka.s2Ca1ara.map(s2 => ({ hateKsaka: s2.hateKsaka, k2fe: s2.k2fe })) })),
      s2XemaCa1ara: puXema.s2XemaCa1ara.map(s2Xema => ({ ksaka: s2Xema.ksaka, k61eKsaka: s2Xema.k61eKsaka, k61e: s2Xema.k61e, saxeKefCa1ara: s2Xema.saxeKefCa1ara, quqK61e: s2Xema.quqK61e })),
      kxesuS2XemaKsaka: puXema.kxesuS2XemaKsaka,
    })),
    kxesuPuXemaKsaka: hatPuXema.kxesuPuXemaKsaka,
  });
}

export function quqHatPuXema( ne1anesai: any ): HatPuXema {
  const puXemaCa1ara = Array.isArray(ne1anesai.puXemaCa1ara) ? ne1anesai.puXemaCa1ara : [];
  return {
    kxesuPuXemaKsaka: ne1anesai.kxesuPuXemaKsaka ?? null,
    puXemaCa1ara: puXemaCa1ara.map((puXema: any) => ({
      ksaka: puXema.ksaka ?? kf2Ksaka(),
      k61eKsaka: puXema.k61eKsaka ?? puXema.ksaka ?? "",
      beCa1ara: (puXema.beCa1ara ?? []).map((be: any) => {
        const beK61e = be.k61e ?? be.j6fini ?? "";
        return { ksaka: be.ksaka ?? kf2Ksaka(), k61e: beK61e, j6fini: beK61e };
      }),
      hateCa1ara: (puXema.hateCa1ara ?? []).map((hate: any) => ({
        ksaka: hate.ksaka ?? kf2Ksaka(),
        k61eKsaka: hate.k61eKsaka ?? hate.ksaka ?? "",
        beKsakaCa1ara: hate.beKsakaCa1ara ?? [],
      })),
      kxesuHateKsaka: puXema.kxesuHateKsaka ?? null,
      vop2S2Ca1ara: (puXema.vop2S2Ca1ara ?? []).map((s2: any) => ({
        hateKsaka: s2.hateKsaka,
        k2fe: s2.k2fe ?? 0o0,
      })),
      xezHtakaCa1ara: (puXema.xezHtakaCa1ara ?? []).map((xezHtaka: any) => ({
        ksaka: xezHtaka.ksaka ?? kf2Ksaka(),
        s2Ca1ara: (xezHtaka.s2Ca1ara ?? []).map((s2: any) => ({
          hateKsaka: s2.hateKsaka,
          k2fe: s2.k2fe ?? 0o0,
        })),
      })),
      s2XemaCa1ara: (puXema.s2XemaCa1ara ?? []).map((s2Xema: any) => ({
        ksaka: s2Xema.ksaka ?? kf2Ksaka(),
        k61eKsaka: s2Xema.k61eKsaka ?? s2Xema.ksaka ?? "",
        k61e: s2Xema.k61e ?? "",
        saxeKefCa1ara: s2Xema.saxeKefCa1ara ?? "",
        quqK61e: typeof s2Xema.quqK61e === "boolean" ? s2Xema.quqK61e : true,
      })),
      kxesuS2XemaKsaka: puXema.kxesuS2XemaKsaka ?? null,
    })),
  };
}

export function b6tem2HatPuXema(): HatPuXema | null {
  try {
    const ne1anesaiK61e = localStorage.getItem(XEMA_KSAKA_V2);
    if ( !ne1anesaiK61e ) return null;
    const ne1anesai = JSON.parse(ne1anesaiK61e);
    if ( !ne1anesai || !Array.isArray(ne1anesai.puXemaCa1ara) ) return null;
    const saxeHatPuXema = quqHatPuXema(ne1anesai);
    return saxeHatPuXema.puXemaCa1ara.length > 0o0 ? saxeHatPuXema : null;
  } catch {
    return null;
  }
}

export function xemaHatPuXema(hatPuXema: HatPuXema): void {
  try {
    localStorage.setItem(XEMA_KSAKA_V2, kf2HatPuXemaK61e(hatPuXema));
  } catch ( tlohk2ni ) {
    console.error( "( ſ̀ȷɜᴜ̩ ſɭɹ }ʃꞇ )", tlohk2ni );
  }
}
