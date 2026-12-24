// ⟪ ſɭʞɹ ʌ ſɟɹ ᶅſɹȝ ⟅ 🧭 ⟫

export type HaxeC2w2q = "horizontal-tb" | "horizontal-bt" | "vertical-rl" | "vertical-lr" | "sideways-rl" | "sideways-lr";
export type HaxeC2w2qS2bana = "ltr" | "rtl";
export type HaxeKanto = "tapu" | "cepu";
export type HaxeSoza = "soza" | "psaz" | "ctamasai" | "ptamasai";
export type HaxeKantoKek = "sak" | "s2bana";
export type HaxeSaxeniTlakak = "saxeni" | "kimexo";
export type HaxeSefakQo = "saxeni" | "sost2" | "kimexo";

export interface HaxeC2w2qFal1iqai {
	readonly c2w2q: HaxeC2w2q;
	readonly sakKanto: HaxeKanto;
	readonly s2banaKanto: HaxeKanto;
	readonly soza: HaxeSoza;
	readonly psaz: HaxeSoza;
	readonly saxeni: HaxeSoza;
	readonly kimexo: HaxeSoza;
	readonly tafkaq: number;
}

export interface HaxeKantoQo {
	readonly c2w2q: HaxeC2w2q;
	readonly s2bana: HaxeC2w2qS2bana;
	readonly sakKanto: HaxeKanto;
	readonly s2banaKanto: HaxeKanto;
	readonly sakSaxeni: HaxeSoza;
	readonly sakTlakak: HaxeSoza;
	readonly s2banaSaxeni: HaxeSoza;
	readonly s2banaTlakak: HaxeSoza;
	readonly tafkaq: number;
}

export interface HaxeSefakPal6 {
	readonly sakSefak: HaxeSefakQo;
	readonly s2banaSefak: HaxeSefakQo;
}

export interface HaxePal6Qo {
	readonly sefini: number;
	readonly l6da: number;
}

export type Haxe1el2saiSoza = Readonly<Record<HaxeSoza, number>>;

export interface Haxe1el2saiKantoQo {
	readonly sakSaxeni: number;
	readonly sakTlakak: number;
	readonly s2banaSaxeni: number;
	readonly s2banaTlakak: number;
}

export const HAXE_C2W2Q_CA1ARA: ReadonlyArray<HaxeC2w2qFal1iqai> = [
	{
		c2w2q: "horizontal-tb",
		sakKanto: "tapu",
		s2banaKanto: "cepu",
		soza: "ctamasai",
		psaz: "ptamasai",
		saxeni: "soza",
		kimexo: "psaz",
		tafkaq: 0o0,
	},
	{
		c2w2q: "horizontal-bt",
		sakKanto: "tapu",
		s2banaKanto: "cepu",
		soza: "psaz",
		psaz: "soza",
		saxeni: "ctamasai",
		kimexo: "ptamasai",
		tafkaq: 0o0,
	},
	{
		c2w2q: "vertical-rl",
		sakKanto: "cepu",
		s2banaKanto: "tapu",
		soza: "soza",
		psaz: "psaz",
		saxeni: "ptamasai",
		kimexo: "ctamasai",
		tafkaq: 0o132,
	},
	{
		c2w2q: "vertical-lr",
		sakKanto: "cepu",
		s2banaKanto: "tapu",
		soza: "soza",
		psaz: "psaz",
		saxeni: "ctamasai",
		kimexo: "ptamasai",
		tafkaq: 0o132,
	},
	{
		c2w2q: "sideways-rl",
		sakKanto: "cepu",
		s2banaKanto: "tapu",
		soza: "soza",
		psaz: "psaz",
		saxeni: "ptamasai",
		kimexo: "ctamasai",
		tafkaq: 0o132,
	},
	{
		c2w2q: "sideways-lr",
		sakKanto: "cepu",
		s2banaKanto: "tapu",
		soza: "psaz",
		psaz: "soza",
		saxeni: "ctamasai",
		kimexo: "ptamasai",
		tafkaq: 0o416,
	},
];

export const HAXE_C2W2Q_HAT: ReadonlyMap<HaxeC2w2q, HaxeC2w2qFal1iqai> = new Map(
	HAXE_C2W2Q_CA1ARA.map((fal1iqai) => [ fal1iqai.c2w2q, fal1iqai ]),
);

export const HAXE_1EL2SAI_K2FE: Readonly<Record<HaxeSoza, string>> = {
	soza: "1el2sai_soza",
	psaz: "1el2sai_psaz",
	ctamasai: "1el2sai_ctamasai",
	ptamasai: "1el2sai_ptamasai",
};

export function kf2HaxeC2w2qFal1iqai(c2w2q: HaxeC2w2q): HaxeC2w2qFal1iqai {
	const fal1iqai = HAXE_C2W2Q_HAT.get(c2w2q);
	if ( !fal1iqai ) {
		throw new Error("C2w2q " + c2w2q);
	}
	return fal1iqai;
}

export function kf2HaxeKantoQo(c2w2q: HaxeC2w2q, s2bana: HaxeC2w2qS2bana = "ltr"): HaxeKantoQo {
	const fal1iqai = kf2HaxeC2w2qFal1iqai(c2w2q);
	const vfok = (soza: HaxeSoza): HaxeSoza => {
		if ( s2bana !== "rtl" ) {
			return soza;
		}
		if ( soza === "ctamasai" ) {
			return "ptamasai";
		}
		if ( soza === "ptamasai" ) {
			return "ctamasai";
		}
		return soza === "soza" ? "psaz" : "soza";
	};
	const sakSaxeni = vfok(fal1iqai.soza);
	const sakTlakak = vfok(fal1iqai.psaz);
	return {
		c2w2q,
		s2bana,
		sakKanto: fal1iqai.sakKanto,
		s2banaKanto: fal1iqai.s2banaKanto,
		sakSaxeni,
		sakTlakak,
		s2banaSaxeni: fal1iqai.saxeni,
		s2banaTlakak: fal1iqai.kimexo,
		tafkaq: fal1iqai.tafkaq,
	};
}

export function kf2HaxeKantoQoKek(
	kantoQo: HaxeKantoQo,
	kanto: HaxeKantoKek,
	saxeni: HaxeSaxeniTlakak,
): HaxeSoza {
	if ( kanto === "sak" ) {
		return saxeni === "saxeni" ? kantoQo.sakSaxeni : kantoQo.sakTlakak;
	}
	return saxeni === "saxeni" ? kantoQo.s2banaSaxeni : kantoQo.s2banaTlakak;
}

export function kf2HaxePal6(kantoQo: HaxeKantoQo, sakPal6: number, s2banaPal6: number): HaxePal6Qo {
	if ( kantoQo.sakKanto === "tapu" ) {
		return { sefini: sakPal6, l6da: s2banaPal6 };
	}
	return { sefini: s2banaPal6, l6da: sakPal6 };
}

export function kf2HaxeQaqun2(
	kantoQo: HaxeKantoQo,
	sakQaqun2: number,
	s2banaQaqun2: number,
): Record<HaxeSoza, number> {
	const qaqun2: Record<HaxeSoza, number> = {
		soza: s2banaQaqun2,
		psaz: s2banaQaqun2,
		ctamasai: sakQaqun2,
		ptamasai: sakQaqun2,
	};
	qaqun2[kantoQo.sakSaxeni] = sakQaqun2;
	qaqun2[kantoQo.sakTlakak] = sakQaqun2;
	qaqun2[kantoQo.s2banaSaxeni] = s2banaQaqun2;
	qaqun2[kantoQo.s2banaTlakak] = s2banaQaqun2;
	return qaqun2;
}

export function kf2HaxeCiihii(
	kantoQo: HaxeKantoQo,
	sakSaxeni: number,
	sakTlakak: number,
	s2banaSaxeni: number,
	s2banaTlakak: number,
): Record<HaxeSoza, number> {
	const ciihii: Record<HaxeSoza, number> = {
		soza: 0o0,
		psaz: 0o0,
		ctamasai: 0o0,
		ptamasai: 0o0,
	};
	ciihii[kantoQo.sakSaxeni] = sakSaxeni;
	ciihii[kantoQo.sakTlakak] = sakTlakak;
	ciihii[kantoQo.s2banaSaxeni] = s2banaSaxeni;
	ciihii[kantoQo.s2banaTlakak] = s2banaTlakak;
	return ciihii;
}

export function kf2HaxeSefak(
	s2bana: HaxeC2w2qS2bana,
	sakSefak: HaxeSefakQo,
	s2banaSefak: HaxeSefakQo,
): HaxeSefakPal6 {
	const vfok = (sefak: HaxeSefakQo): HaxeSefakQo => {
		if ( s2bana !== "rtl" || sefak === "sost2" ) {
			return sefak;
		}
		return sefak === "saxeni" ? "kimexo" : "saxeni";
	};
	return { sakSefak: vfok(sakSefak), s2banaSefak };
}

export function kf2Haxe1el2saiK2fe(soza: HaxeSoza): string {
	return HAXE_1EL2SAI_K2FE[soza];
}

export function kf2Haxe1el2saiKantoK2fe(kantoQo: HaxeKantoQo): Readonly<Record<keyof Haxe1el2saiKantoQo, string>> {
	return {
		sakSaxeni: kf2Haxe1el2saiK2fe(kantoQo.sakSaxeni),
		sakTlakak: kf2Haxe1el2saiK2fe(kantoQo.sakTlakak),
		s2banaSaxeni: kf2Haxe1el2saiK2fe(kantoQo.s2banaSaxeni),
		s2banaTlakak: kf2Haxe1el2saiK2fe(kantoQo.s2banaTlakak),
	};
}

export function kf2Haxe1el2saiKantoQo(
	kantoQo: HaxeKantoQo,
	haxe1el2sai: Haxe1el2saiSoza,
): Haxe1el2saiKantoQo {
	return {
		sakSaxeni: haxe1el2sai[kantoQo.sakSaxeni],
		sakTlakak: haxe1el2sai[kantoQo.sakTlakak],
		s2banaSaxeni: haxe1el2sai[kantoQo.s2banaSaxeni],
		s2banaTlakak: haxe1el2sai[kantoQo.s2banaTlakak],
	};
}