// ⟪ ſɭʞɹ ʌ ſ͕ɭɜ ı],ᴜ ⟅ 🧩 ⟫

import { b6tem2Qaqun2Pal6, b6tem2Skexa } from "./ſɭʞɹ j͑ʃƽɔ ı],ᴜ.ts";

export interface Hac0zani {
	readonly ksakaLa3os: string;
	readonly saxeHac0zani?: string;
	readonly weh2: string;
	readonly weh2Saxeni?: string;
	readonly weh2C2x?: string;
	readonly kefWeh2?: string;
	readonly kefWeh2C2x?: string;
	readonly kefSost2Weh2?: string;
	readonly catu5ek: string;
	readonly catu5ekC2x?: string;
	readonly iitbe: string;
	readonly iitbeC2x?: string;
	readonly qaqun2SakSaxeni: string;
	readonly qaqun2SakTlakak: string;
	readonly qaqun2S2banaSaxeni: string;
	readonly qaqun2S2banaTlakak: string;
	readonly qaqun2?: string;
	readonly pal6Sak?: string;
	readonly pal6S2bana?: string;
	readonly pal6M2m2Sak?: string;
	readonly pal6M2m2S2bana?: string;
	readonly ch2ni?: string;
	readonly ch2niWeh2?: string;
	readonly s2bana?: readonly string[];
	readonly saxeni?: readonly string[];
	readonly c2x?: readonly string[];
	readonly kanto?: "row" | "column";
	readonly sefak?: "center" | "stretch" | "flex-start" | "flex-end";
	readonly css?: readonly string[];
}

export const HAC0ZANI_SKEKIILNA_CSARA = [
	"ksakaLa3os",
	"weh2",
	"weh2Saxeni",
	"weh2C2x",
	"kefWeh2",
	"kefWeh2C2x",
	"kefSost2Weh2",
	"catu5ek",
	"catu5ekC2x",
	"iitbe",
	"iitbeC2x",
	"qaqun2SakSaxeni",
	"qaqun2SakTlakak",
	"qaqun2S2banaSaxeni",
	"qaqun2S2banaTlakak",
	"qaqun2",
	"pal6Sak",
	"pal6S2bana",
	"pal6M2m2Sak",
	"pal6M2m2S2bana",
	"ch2ni",
	"ch2niWeh2",
	"kanto",
	"sefak",
] as const satisfies ReadonlyArray<keyof Hac0zani>;

export type Hac0zaniSkekiilna = ( typeof HAC0ZANI_SKEKIILNA_CSARA )[number];

export const CH2NI_S2YOT2BA = 1.125;

export const CAN2K = {
	w2d2: 0.4375,
	wak: 7,
	l6da: 2,
	pet: 2,
	iitbe: 1,
} as const;

export const KEF_PAL6 = {
	ksaka: 0o60,
	kp6te: 0o50,
	ksakap2sa: 0o36,
	ksakat2xa: 0o25,
	kef: 0o20,
	niitanu: 0o14,
} as const;

export const K2F_S2YOT2BA = {
	ca12na: 0.96875,
	flak: 0.9375,
	saxe: 0.875,
	vem2: 1.25,
} as const;

export const K2F_FKABE = [ 0.25, 0.1, 0.25, 1 ] as const;

export const K61E_SIIHABA = {
	pal6S2yot2ba: 1.55,
	pal6Qaqun2S2yot2ba: 0.25,
	pal6Rawa: 3,
	laqazSefini: 0o320,
	laqazL6da: 320,
	laqazQaqun2: 12,
	pse12Qun2: 0.01,
	catu5ekPal6: 0o3 / 0o2,
	kutsuqS2yot2ba: 1.75,
	kutsuqXez: 1.25,
	kutsuqRawa: 2,
	kutsuqT2xa: 1.5,
	hagaKek: 0.5,
	hagaKekTapu: 0.75,
	hagaKekP2sa: 0.625,
	hagaKekT2xa: 0.5625,
} as const;

export const CA12NA_KANTO_PAL6 = 3;
export const CA12NA_PAL6 = 0o70;
export const SOZANU_WELA_KEK = 32;
export const ARIIBA_M2M2 = 0o460;

export const SIRAQ_KANTO = {
	m2m2: 0o2,
	puf2: 0o4,
	kef: 0o14,
	qaqun2: 0o4,
} as const;

export const KEF_HAGA_CSARA: ReadonlyArray<string> = [
	"j͑ʃꞇȝ ɭʃᴜ }ʃɔƽ ꞁȷ̀ᴜꞇ",
	"j͑ʃꞇȝ",
	"ı],ᴜ }ʃᴜ",
	"ʃɹ ı],ɔ ꞁȷ̀ɔ ꞁȷ̀ɹ ſɭˬꞇᴜ",
];

export const KEF_HAGA_TAPU =
	"system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif, \"j͑ʃꞇȝ\", \"ı],ᴜ }ʃᴜ\"";

export const CA12NA_S2BANA = [ "button", "a", "ca12na" ] as const;

export const CAT2BA_S2BANA = [
	"cat2ba[contenteditable=\"plaintext-only\"]",
	"input:not([type=\"checkbox\"]):not([type=\"radio\"]):not([type=\"file\"]):not([type=\"range\"]):not([type=\"color\"])",
	"textarea",
	"p[contenteditable=\"plaintext-only\"]",
] as const;

export type Hac0zaniPal6Kek = "pal6Sak" | "pal6S2bana" | "pal6M2m2Sak" | "pal6M2m2S2bana";

function kf2Qaqun2Siihaba(qaqun2Sak: string, qaqun2S2bana: string = qaqun2Sak): Pick<Hac0zani, "qaqun2SakSaxeni" | "qaqun2SakTlakak" | "qaqun2S2banaSaxeni" | "qaqun2S2banaTlakak"> {
	return {
		qaqun2SakSaxeni: qaqun2Sak,
		qaqun2SakTlakak: qaqun2Sak,
		qaqun2S2banaSaxeni: qaqun2S2bana,
		qaqun2S2banaTlakak: qaqun2S2bana,
	};
}

const THALA_KUBA_HAC0ZANI = {
	weh2: "tanek_c2c2he",
	kefWeh2: "kp6te_sweweh2",
	catu5ek: "catu5ek_xaqa",
	iitbe: "iitbe",
} as const;

const X2X2Q_SAK_HAC0ZANI = kf2Qaqun2Siihaba("qaqun2_x2x2q");

const X2X2Q_HAC0ZANI = {
	...X2X2Q_SAK_HAC0ZANI,
	qaqun2: "qaqun2_x2x2q",
} as const;

const M2M2_HAC0ZANI = {
	...kf2Qaqun2Siihaba("qaqun2_m2m2"),
	kanto: "row",
	sefak: "center",
} as const;

const THALA_WEH2_HAC0ZANI = {
	...THALA_KUBA_HAC0ZANI,
	...kf2Qaqun2Siihaba("qaqun2_sost2"),
	qaqun2: "qaqun2_x2x2q",
	kanto: "column",
	sefak: "stretch",
} as const;

const KSAKA_HAC0ZANI = {
	...THALA_KUBA_HAC0ZANI,
	iitbe: "iitbe_c2q",
	...kf2Qaqun2Siihaba("qaqun2_puf2", "qaqun2_x2x2q"),
	qaqun2: "qaqun2_x2x2q",
	kanto: "row",
	sefak: "center",
} as const;

const CA12NA_WEH2_HAC0ZANI = {
	weh2: "tanek_sost2",
	weh2Saxeni: "tanek_3ohe",
	weh2C2x: "tanek_3ohe",
	kefWeh2: "kp6te_sweweh2",
	catu5ek: "catu5ek_xaqa",
	iitbe: "iitbe",
	iitbeC2x: "iitbe_c2q",
	...kf2Qaqun2Siihaba("qaqun2_sost2"),
	qaqun2: "qaqun2_x2x2q",
	kanto: "row",
	sefak: "center",
} as const;

function kf2Ca12naS2bana(s2bana: string, thaweni: string): string {
	return s2bana + thaweni + ( s2bana.startsWith("ca12na") ? ":not(:has(> button" + thaweni + "))" : "" );
}

export function kf2Ca12naC2xKek(kek: string = ""): string[] {
	return CA12NA_S2BANA.map((s2bana) => kf2Ca12naS2bana(s2bana + kek, ":active"));
}

function kf2Ca12naC2x(kek: string): string[] {
	return [ ...kf2Ca12naC2xKek(kek), ...CA12NA_S2BANA.map((s2bana) => s2bana + kek + "[aria-pressed=\"true\"]") ];
}

export function kf2FlakKefKekWeh2(saxeni: boolean): string {
	return saxeni ? "tanek_3ohe" : "tanek_sost2";
}

export function kf2FlakKefKekPal6(): number {
	return b6tem2Qaqun2Pal6("qaqun2_m2m2") / 0o2;
}

export function kf2FlakQaqun2(): number {
	return b6tem2Qaqun2Pal6("qaqun2_x2x2q");
}

export function kf2FlakKefKekQaqun2(): number {
	return b6tem2Qaqun2Pal6("qaqun2_sost2");
}

export const HAC0ZANI_CSARA: ReadonlyArray<Hac0zani> = [
	{
		ksakaLa3os: "thala",
		...THALA_WEH2_HAC0ZANI,
	},
	{
		ksakaLa3os: "sukf2qu_thala",
		...THALA_WEH2_HAC0ZANI,
		weh2: "tanek_3ohe",
		iitbe: "sukf2qu_thala",
		s2bana: [ ".sukf2qu_thala" ],
	},
	{
		ksakaLa3os: "ca12na",
		...CA12NA_WEH2_HAC0ZANI,
		s2bana: CA12NA_S2BANA,
		saxeni: CA12NA_S2BANA.map((s2bana) => kf2Ca12naS2bana(s2bana, ":hover")),
		c2x: [ ...kf2Ca12naC2x(""), "button[aria-selected=\"true\"]" ],
		pal6M2m2S2bana: CA12NA_PAL6 + "px",
		css: [ "box-sizing: border-box;" ],
	},
	{
		ksakaLa3os: "ca12naNetanek",
		saxeHac0zani: "ca12na",
		...CA12NA_WEH2_HAC0ZANI,
		weh2C2x: "kp6te_sweweh2",
		kefWeh2C2x: "t2l2_geles",
		catu5ekC2x: "catu5ek_netanek",
		s2bana: CA12NA_S2BANA.map((s2bana) => s2bana + ".netanek"),
		c2x: kf2Ca12naC2x(".netanek"),
		pal6M2m2S2bana: CA12NA_PAL6 + "px",
	},
	{
		ksakaLa3os: "cat2ba",
		weh2: "tanek_sost2",
		weh2Saxeni: "tanek_3ohe",
		weh2C2x: "tanek_3ohe",
		kefWeh2: "kp6te_sweweh2",
		kefSost2Weh2: "kp6te_sost2",
		catu5ek: "catu5ek_xaqa",
		iitbe: "iitbe",
		...kf2Qaqun2Siihaba("qaqun2_puf2"),
		qaqun2: "qaqun2_x2x2q",
		s2bana: CAT2BA_S2BANA,
		c2x: [],
		kanto: "row",
		sefak: "center",
		css: [ "justify-content: center;" ],
	},
	{
		ksakaLa3os: "ksaka",
		...KSAKA_HAC0ZANI,
	},
	{
		ksakaLa3os: "ksakaKek",
		...CA12NA_WEH2_HAC0ZANI,
		...X2X2Q_HAC0ZANI,
		s2bana: [ "ksaka button" ],
		saxeni: [],
		c2x: [],
		pal6Sak: "32px",
	},
	{
		ksakaLa3os: "ksakaN2tase",
		...KSAKA_HAC0ZANI,
		s2bana: [ "ksaka.n2tase" ],
		ch2ni: "ch2ni",
	},
	{
		ksakaLa3os: "sak",
		...kf2Qaqun2Siihaba(""),
		weh2: "kp6te_sost2",
		catu5ek: "catu5ek_w2d2",
		iitbe: "iitbe_c2q",
		pal6Sak: "32px",
		pal6S2bana: "4px",
	},
	{
		ksakaLa3os: "flak",
		...THALA_KUBA_HAC0ZANI,
		...X2X2Q_HAC0ZANI,
		iitbe: "iitbe_flak",
		iitbeC2x: "iitbe_c2q",
		s2bana: [ ".flak" ],
		kanto: "column",
		sefak: "stretch",
	},
	{
		ksakaLa3os: "sozanu",
		...THALA_KUBA_HAC0ZANI,
		...X2X2Q_HAC0ZANI,
		ch2ni: "ch2ni",
		s2bana: [ ".sozanu" ],
		kanto: "column",
		sefak: "stretch",
	},
	{
		ksakaLa3os: "cakaxa",
		...THALA_KUBA_HAC0ZANI,
		...X2X2Q_HAC0ZANI,
		s2bana: [ ".cakaxa" ],
		kanto: "row",
		sefak: "center",
	},
	{
		ksakaLa3os: "vem2",
		...M2M2_HAC0ZANI,
		weh2: "tanek_sost2",
		catu5ek: "catu5ek_xaqa",
		iitbe: "iitbe_c2q",
		s2bana: [ "input[type=\"range\"]" ],
	},
	{
		ksakaLa3os: "sukf2qani",
		...THALA_KUBA_HAC0ZANI,
		...X2X2Q_SAK_HAC0ZANI,
		weh2: "tanek_sost2",
		s2bana: [ "select" ],
		kanto: "row",
		sefak: "center",
	},
	{
		ksakaLa3os: "weh2",
		...M2M2_HAC0ZANI,
		weh2: "tanek_sost2",
		catu5ek: "catu5ek_xaqa",
		iitbe: "iitbe",
		s2bana: [ "input[type=\"color\"]" ],
	},
	{
		ksakaLa3os: "cab6tem2",
		...M2M2_HAC0ZANI,
		weh2: "tanek_sost2",
		catu5ek: "catu5ek_xaqa",
		iitbe: "iitbe_c2q",
	},
	{
		ksakaLa3os: "cab6tem2Kek",
		...M2M2_HAC0ZANI,
		weh2: "kp6te_sweweh2",
		catu5ek: "catu5ek_w2d2",
		iitbe: "iitbe_c2q",
		s2bana: [ "cab6tem2::before" ],
		pal6S2bana: "12px",
	},
	{
		ksakaLa3os: "c2w2qkuba",
		...kf2Qaqun2Siihaba("qaqun2_sost2"),
		weh2: "tanek_c2c2he",
		catu5ek: "catu5ek_xaqa",
		iitbe: "iitbe",
		qaqun2: "qaqun2_x2x2q",
		s2bana: [ ".c2w2qkuba" ],
		kanto: "row",
		sefak: "flex-start",
	},
	{
		ksakaLa3os: "thalaN2tase",
		...THALA_WEH2_HAC0ZANI,
		s2bana: [ "thala.n2tase" ],
		ch2ni: "ch2ni",
	},
];

export const HAC0ZANI_KUBA_CSARA: ReadonlyArray<readonly [ string, string ]> = [
	[ "Thala", "thala" ],
	[ "Sukf2quThala", "sukf2qu_thala" ],
	[ "Ca12na", "ca12na" ],
	[ "Ca12naNetanek", "ca12naNetanek" ],
	[ "Cat2ba", "cat2ba" ],
	[ "Ksaka", "ksaka" ],
	[ "Flak", "flak" ],
	[ "Sukf2qani", "sukf2qani" ],
	[ "Weh2", "weh2" ],
	[ "Cab6tem2", "cab6tem2" ],
	[ "Cab6tem2Kek", "cab6tem2Kek" ],
	[ "Cakaxa", "cakaxa" ],
	[ "Sozanu", "sozanu" ],
	[ "C2w2qkuba", "c2w2qkuba" ],
	[ "Sak", "sak" ],
	[ "ThalaN2tase", "thalaN2tase" ],
	[ "KsakaN2tase", "ksakaN2tase" ],
];

export const HAC0ZANI_HAT: ReadonlyMap<string, Hac0zani> = new Map(
	HAC0ZANI_CSARA.map((hac0zani) => [ hac0zani.ksakaLa3os, hac0zani ]),
);

export function kf2Hac0zani(ksakaLa3os: string): Hac0zani {
	const hac0zani = HAC0ZANI_HAT.get(ksakaLa3os);
	if ( !hac0zani ) {
		throw new Error("Hac0zani " + ksakaLa3os);
	}
	return hac0zani;
}

export function kf2Hac0zaniPal6(hac0zani: Hac0zani, k61e: Hac0zaniPal6Kek): string {
	const pal6 = hac0zani[k61e];
	if ( pal6 == null ) {
		throw new Error("Hac0zani Pal6 " + hac0zani.ksakaLa3os + " " + k61e);
	}
	return pal6;
}

export function kf2Hac0zaniQaqun2Csara(hac0zani: Hac0zani): ReadonlyArray<number> {
	return [
		b6tem2Qaqun2Pal6(hac0zani.qaqun2SakSaxeni),
		b6tem2Qaqun2Pal6(hac0zani.qaqun2SakTlakak),
		b6tem2Qaqun2Pal6(hac0zani.qaqun2S2banaSaxeni),
		b6tem2Qaqun2Pal6(hac0zani.qaqun2S2banaTlakak),
	];
}

export function kf2SkexaK2fe(ksakaLa3os: string): string {
	return "--" + b6tem2Skexa(ksakaLa3os).ksakaLa3os;
}

export function kf2Hac0zaniK2fe(ksakaLa3os: string): string {
	return "var(" + kf2SkexaK2fe(ksakaLa3os) + ")";
}

export function kf2Hac0zaniN2tase(ksaka: string): boolean {
	return ksaka.endsWith("N2tase");
}

export function kf2Hac0zaniT2l2(hac0zani: Hac0zani): boolean {
	return hac0zani.ch2niWeh2 != null || hac0zani.weh2.startsWith("tanek_");
}

export interface Hac0zaniS2bana {
	readonly s2bana: string[];
	readonly saxeni: string[];
	readonly c2x: string[];
}

export function kf2Hac0zaniS2bana(hac0zani: Hac0zani): Hac0zaniS2bana {
	const s2bana = [ ...(hac0zani.s2bana ?? [ hac0zani.ksakaLa3os ]) ];
	return {
		s2bana,
		saxeni: [ ...(hac0zani.saxeni ?? s2bana.map((s2banaKek) => s2banaKek + ":hover")) ],
		c2x: [ ...(hac0zani.c2x ?? s2bana.map((s2banaKek) => s2banaKek + ":active")) ],
	};
}

function kf2Hac0zaniCssSak(ksaka: string, hunani: string | undefined, skexa: boolean = true): string[] {
	return hunani ? [ ksaka + ": " + ( skexa ? kf2Hac0zaniK2fe(hunani) : hunani ) + ";" ] : [];
}

export function kf2Hac0zaniCss(): string {
	const csara: string[] = [];
	for ( const hac0zani of HAC0ZANI_CSARA ) {
		if ( kf2Hac0zaniN2tase(hac0zani.ksakaLa3os) ) continue;
		const s2banaKek = kf2Hac0zaniS2bana(hac0zani);
		const s2bana = s2banaKek.s2bana.join(", ");
		const saxeniS2bana = s2banaKek.saxeni.length > 0 ? s2banaKek.saxeni.join(", ") : null;
		const c2xS2bana = s2banaKek.c2x.length > 0 ? s2banaKek.c2x.join(", ") : null;
		const saxeHac0zani = hac0zani.saxeHac0zani == null ? null : kf2Hac0zani(hac0zani.saxeHac0zani);
		const hunani = saxeHac0zani ? [] : [
			...kf2Hac0zaniCssSak("background-color", hac0zani.weh2),
			...kf2Hac0zaniCssSak("border", hac0zani.catu5ek),
			...kf2Hac0zaniCssSak("border-radius", hac0zani.iitbe),
			...kf2Hac0zaniCssSak("padding-inline-start", hac0zani.qaqun2SakSaxeni),
			...kf2Hac0zaniCssSak("padding-inline-end", hac0zani.qaqun2SakTlakak),
			...kf2Hac0zaniCssSak("padding-block-start", hac0zani.qaqun2S2banaSaxeni),
			...kf2Hac0zaniCssSak("padding-block-end", hac0zani.qaqun2S2banaTlakak),
			...kf2Hac0zaniCssSak("color", hac0zani.kefWeh2),
			...kf2Hac0zaniCssSak("gap", hac0zani.qaqun2),
			...kf2Hac0zaniCssSak("inline-size", hac0zani.pal6Sak, false),
			...kf2Hac0zaniCssSak("block-size", hac0zani.pal6S2bana, false),
			...kf2Hac0zaniCssSak("min-inline-size", hac0zani.pal6M2m2Sak, false),
			...kf2Hac0zaniCssSak("min-block-size", hac0zani.pal6M2m2S2bana, false),
			...kf2Hac0zaniCssSak("-webkit-backdrop-filter", hac0zani.ch2ni),
			...kf2Hac0zaniCssSak("backdrop-filter", hac0zani.ch2ni),
			...kf2Hac0zaniCssSak("background-image", hac0zani.ch2niWeh2),
			...kf2Hac0zaniCssSak("display", hac0zani.kanto && "flex", false),
			...kf2Hac0zaniCssSak("flex-direction", hac0zani.kanto, false),
			...kf2Hac0zaniCssSak("align-items", hac0zani.sefak, false),
			...(hac0zani.css ?? []),
		];
		const k61eHat = new Set<string>();
		const kf2K61e = (s2banaKek: string, hunaniKek: string) => {
			const k61e = s2banaKek + " {\n\t" + hunaniKek + "\n}";
			if ( k61eHat.has(k61e) ) return;
			k61eHat.add(k61e);
			csara.push(k61e);
		};
		if ( saxeniS2bana && hac0zani.weh2Saxeni && !saxeHac0zani ) {
			kf2K61e(saxeniS2bana, "background-color: " + kf2Hac0zaniK2fe(hac0zani.weh2Saxeni) + ";");
		}
		if ( c2xS2bana && hac0zani.weh2C2x ) {
			const c2x = [ "background-color: " + kf2Hac0zaniK2fe(hac0zani.weh2C2x) + ";" ];
			if ( hac0zani.iitbeC2x ) c2x.push("border-radius: " + kf2Hac0zaniK2fe(hac0zani.iitbeC2x) + ";");
			if ( hac0zani.catu5ekC2x ) c2x.push("border: " + kf2Hac0zaniK2fe(hac0zani.catu5ekC2x) + ";");
			kf2K61e(c2xS2bana, c2x.join("\n\t"));
			if ( hac0zani.kefWeh2C2x ) kf2K61e(":is(" + c2xS2bana + "), :is(" + c2xS2bana + ") *", "color: " + kf2Hac0zaniK2fe(hac0zani.kefWeh2C2x) + ";");
		}
		if ( hac0zani.kefSost2Weh2 ) {
			const kefSost2S2bana = s2banaKek.s2bana.map((s2banaKek) => s2banaKek + "::placeholder").join(", ");
			kf2K61e(kefSost2S2bana, "color: " + kf2Hac0zaniK2fe(hac0zani.kefSost2Weh2) + ";\n\topacity: 1;");
		}
		if ( hunani.length > 0 ) kf2K61e(s2bana, hunani.join("\n\t"));
	}
	return csara.join("\n");
}
