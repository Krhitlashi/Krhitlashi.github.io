// ⟪ ſɭʞɹ ʌ ſɟɹ ᶅſɹȝ ⟅ 🧭 ⟫

export type C2w2q = "horizontal-tb" | "horizontal-bt" | "vertical-rl" | "vertical-lr" | "sideways-rl" | "sideways-lr";
export type C2w2qS2bana = "ltr" | "rtl";
export type Kanto = "tapu" | "cepu";
export type Soza = "soza" | "psaz" | "ctamasai" | "ptamasai";
export type KantoKek = "sak" | "s2bana";
export type SaxeniTlakak = "saxeni" | "tlakak";
export type SefakSiihaba = "saxeni" | "sost2" | "tlakak";

export interface C2w2qSiihaba {
	readonly c2w2q: C2w2q;
	readonly sakKanto: Kanto;
	readonly s2banaKanto: Kanto;
	readonly soza: Soza;
	readonly psaz: Soza;
	readonly saxeni: Soza;
	readonly tlakak: Soza;
	readonly s2saboni: number;
}

export interface KantoSiihaba {
	readonly c2w2q: C2w2q;
	readonly s2bana: C2w2qS2bana;
	readonly sakKanto: Kanto;
	readonly s2banaKanto: Kanto;
	readonly sakSaxeni: Soza;
	readonly sakTlakak: Soza;
	readonly s2banaSaxeni: Soza;
	readonly s2banaTlakak: Soza;
	readonly s2saboni: number;
}

export interface SefakPal6 {
	readonly sakSefak: SefakSiihaba;
	readonly s2banaSefak: SefakSiihaba;
}

export interface Pal6 {
	readonly sefini: number;
	readonly l6da: number;
}

export type Tsel2saiSoza = Readonly<Record<Soza, number>>;

export interface Tsel2saiKantoSiihaba {
	readonly sakSaxeni: number;
	readonly sakTlakak: number;
	readonly s2banaSaxeni: number;
	readonly s2banaTlakak: number;
}

export const C2W2Q_CSARA: ReadonlyArray<C2w2qSiihaba> = [
	{
		c2w2q: "horizontal-tb",
		sakKanto: "tapu",
		s2banaKanto: "cepu",
		soza: "ctamasai",
		psaz: "ptamasai",
		saxeni: "soza",
		tlakak: "psaz",
		s2saboni: 0o0,
	},
	{
		c2w2q: "horizontal-bt",
		sakKanto: "tapu",
		s2banaKanto: "cepu",
		soza: "psaz",
		psaz: "soza",
		saxeni: "ctamasai",
		tlakak: "ptamasai",
		s2saboni: 0o0,
	},
	{
		c2w2q: "vertical-rl",
		sakKanto: "cepu",
		s2banaKanto: "tapu",
		soza: "soza",
		psaz: "psaz",
		saxeni: "ptamasai",
		tlakak: "ctamasai",
		s2saboni: 0o132,
	},
	{
		c2w2q: "vertical-lr",
		sakKanto: "cepu",
		s2banaKanto: "tapu",
		soza: "soza",
		psaz: "psaz",
		saxeni: "ctamasai",
		tlakak: "ptamasai",
		s2saboni: 0o132,
	},
	{
		c2w2q: "sideways-rl",
		sakKanto: "cepu",
		s2banaKanto: "tapu",
		soza: "soza",
		psaz: "psaz",
		saxeni: "ptamasai",
		tlakak: "ctamasai",
		s2saboni: 0o132,
	},
	{
		c2w2q: "sideways-lr",
		sakKanto: "cepu",
		s2banaKanto: "tapu",
		soza: "psaz",
		psaz: "soza",
		saxeni: "ctamasai",
		tlakak: "ptamasai",
		s2saboni: 0o416,
	},
];

export const C2W2Q_HAT: ReadonlyMap<C2w2q, C2w2qSiihaba> = new Map(
	C2W2Q_CSARA.map((siihaba) => [ siihaba.c2w2q, siihaba ]),
);

const SOZA_NEKANT2: Readonly<Record<Soza, Soza>> = {
	soza: "psaz",
	psaz: "soza",
	ctamasai: "ptamasai",
	ptamasai: "ctamasai",
};

export const TSEL2SAI_K2FE: Readonly<Record<Soza, string>> = {
	soza: "tsel2sai_soza",
	psaz: "tsel2sai_psaz",
	ctamasai: "tsel2sai_ctamasai",
	ptamasai: "tsel2sai_ptamasai",
};

export function kf2C2w2qSiihabaCsara(k2fe: (c2w2q: string) => string, k2feSak: string): string[] {
	return C2W2Q_CSARA.map((siihaba) => {
		const c2w2q = "C2w2q." + k2fe(siihaba.c2w2q);
		const kantoCsara = [ siihaba.sakKanto, siihaba.s2banaKanto ].map((kanto) => "Kanto." + kanto);
		const sozaCsara = [ siihaba.soza, siihaba.psaz, siihaba.saxeni, siihaba.tlakak ].map((soza) => "Soza." + soza);
		return c2w2q + k2feSak + "C2w2qSiihaba(" + [ c2w2q, ...kantoCsara, ...sozaCsara, siihaba.s2saboni ].join(", ") + "),";
	});
}

export function kf2C2w2qSiihaba(c2w2q: C2w2q): C2w2qSiihaba {
	const siihaba = C2W2Q_HAT.get(c2w2q);
	if ( !siihaba ) {
		throw new Error("C2w2q " + c2w2q);
	}
	return siihaba;
}

export function kf2KantoSiihaba(c2w2q: C2w2q, s2bana: C2w2qS2bana = "ltr"): KantoSiihaba {
	const siihaba = kf2C2w2qSiihaba(c2w2q);
	const vfok = (soza: Soza): Soza => s2bana === "rtl" ? SOZA_NEKANT2[soza] : soza;
	const sakSaxeni = vfok(siihaba.soza);
	const sakTlakak = vfok(siihaba.psaz);
	return {
		c2w2q,
		s2bana,
		sakKanto: siihaba.sakKanto,
		s2banaKanto: siihaba.s2banaKanto,
		sakSaxeni,
		sakTlakak,
		s2banaSaxeni: siihaba.saxeni,
		s2banaTlakak: siihaba.tlakak,
		s2saboni: siihaba.s2saboni,
	};
}

export function kf2KantoSiihabaKek(
	kantoSiihaba: KantoSiihaba,
	kanto: KantoKek,
	saxeni: SaxeniTlakak,
): Soza {
	if ( kanto === "sak" ) {
		return saxeni === "saxeni" ? kantoSiihaba.sakSaxeni : kantoSiihaba.sakTlakak;
	}
	return saxeni === "saxeni" ? kantoSiihaba.s2banaSaxeni : kantoSiihaba.s2banaTlakak;
}

export function kf2Pal6(kantoSiihaba: KantoSiihaba, sakPal6: number, s2banaPal6: number): Pal6 {
	if ( kantoSiihaba.sakKanto === "tapu" ) {
		return { sefini: sakPal6, l6da: s2banaPal6 };
	}
	return { sefini: s2banaPal6, l6da: sakPal6 };
}

export function kf2Qaqun2(
	kantoSiihaba: KantoSiihaba,
	sakQaqun2: number,
	s2banaQaqun2: number,
): Record<Soza, number> {
	const qaqun2: Record<Soza, number> = {
		soza: s2banaQaqun2,
		psaz: s2banaQaqun2,
		ctamasai: sakQaqun2,
		ptamasai: sakQaqun2,
	};
	qaqun2[kantoSiihaba.sakSaxeni] = sakQaqun2;
	qaqun2[kantoSiihaba.sakTlakak] = sakQaqun2;
	qaqun2[kantoSiihaba.s2banaSaxeni] = s2banaQaqun2;
	qaqun2[kantoSiihaba.s2banaTlakak] = s2banaQaqun2;
	return qaqun2;
}

export function kf2Sefak(
	s2bana: C2w2qS2bana,
	sakSefak: SefakSiihaba,
	s2banaSefak: SefakSiihaba,
): SefakPal6 {
	const vfok = (sefak: SefakSiihaba): SefakSiihaba => {
		if ( s2bana !== "rtl" || sefak === "sost2" ) {
			return sefak;
		}
		return sefak === "saxeni" ? "tlakak" : "saxeni";
	};
	return { sakSefak: vfok(sakSefak), s2banaSefak };
}

export function kf2Tsel2saiK2fe(soza: Soza): string {
	return TSEL2SAI_K2FE[soza];
}

export function kf2Tsel2saiKantoSiihaba(
	kantoSiihaba: KantoSiihaba,
	tsel2sai: Tsel2saiSoza,
): Tsel2saiKantoSiihaba {
	return {
		sakSaxeni: tsel2sai[kantoSiihaba.sakSaxeni],
		sakTlakak: tsel2sai[kantoSiihaba.sakTlakak],
		s2banaSaxeni: tsel2sai[kantoSiihaba.s2banaSaxeni],
		s2banaTlakak: tsel2sai[kantoSiihaba.s2banaTlakak],
	};
}