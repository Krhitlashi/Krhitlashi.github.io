// ⟪ ſɭʞɹ ʌ ſ͕ɭɜ ı],ᴜ ⟅ 🧩 ⟫

import { b6tem2Qaqun2Pal6, b6tem2Skexa } from "./ſɭʞɹ j͑ʃƽɔ ı],ᴜ.ts";

export interface HaxeQo {
	readonly ksakaLa3os: string;
	readonly weh2: string;
	readonly weh2Saxeni?: string;
	readonly weh2C2x?: string;
	readonly kefWeh2?: string;
	readonly kefSost2Weh2?: string;
	readonly catu5ek: string;
	readonly ka5ik: string;
	readonly ka5ikC2x?: string;
	readonly qaqun2SakSaxeni: string;
	readonly qaqun2SakTlakak: string;
	readonly qaqun2S2banaSaxeni: string;
	readonly qaqun2S2banaTlakak: string;
	readonly qaqun2?: string;
	readonly pal6Sak?: string;
	readonly pal6S2bana?: string;
	readonly pal6M2m2Sak?: string;
	readonly pal6M2m2S2bana?: string;
	readonly maha?: string;
	readonly ks2bu?: string;
	readonly s2bana?: readonly string[];
	readonly saxeni?: readonly string[];
	readonly c2x?: readonly string[];
	readonly kanto?: "row" | "column";
	readonly sefak?: "center" | "stretch" | "flex-start" | "flex-end";
	readonly css?: readonly string[];
}

export const HAXE_QO_SKEKIILNA_CA1ARA = [
	"ksakaLa3os",
	"weh2",
	"weh2Saxeni",
	"weh2C2x",
	"kefWeh2",
	"kefSost2Weh2",
	"catu5ek",
	"ka5ik",
	"ka5ikC2x",
	"qaqun2SakSaxeni",
	"qaqun2SakTlakak",
	"qaqun2S2banaSaxeni",
	"qaqun2S2banaTlakak",
	"qaqun2",
	"pal6Sak",
	"pal6S2bana",
	"pal6M2m2Sak",
	"pal6M2m2S2bana",
	"maha",
	"ks2bu",
	"kanto",
	"sefak",
] as const satisfies ReadonlyArray<keyof HaxeQo>;

export type HaxeQoSkekiilnaKek = ( typeof HAXE_QO_SKEKIILNA_CA1ARA )[number];

export const HAXE_MAHA_S2YOT2BA = 1.125;

export const HAXE_CAN2K = {
	w2d2: 0.4375,
	wak: 7,
	l6da: 2,
	pet: 2,
	ka5ik: 1,
} as const;

export const HAXE_KEF_PAL6 = {
	ksaka: 0o60,
	kp6te: 0o50,
	ksakap2sa: 0o36,
	ksakat2xa: 0o25,
	kef: 0o20,
	niitanu: 0o14,
} as const;

export const HAXE_K2F_S2YOT2BA = {
	ca12na: 0.96875,
	flak: 0.9375,
	saxe: 0.875,
	vem2: 1.25,
} as const;

export const HAXE_K2F_KA5IK = [ 0.25, 0.1, 0.25, 1 ] as const;

export const HAXE_K61E_QO = {
	pal6S2yot2ba: 1.55,
	pal6Qaqun2S2yot2ba: 0.25,
	pal6Rawa: 3,
	laqazSefini: 0o320,
	laqazL6da: 320,
	laqazQaqun2: 12,
	ka5ikKanaq: 0.01,
	kutsuqS2yot2ba: 1.75,
	kutsuqXez: 1.25,
	kutsuqRawa: 2,
	kutsuqT2xa: 1.5,
	hagaKek: 0.5,
	hagaKekTapu: 0.75,
	hagaKekP2sa: 0.625,
	hagaKekT2xa: 0.5625,
} as const;

export const HAXE_QO_SOZANU_KANTO_WAK = 3;
export const HAXE_QO_SOZANU_WELA_KEK = 32;

export const HAXE_SIRAQ_KANTO = {
	m2m2: 0o2,
	puf2: 0o4,
	kef: 0o14,
	qaqun2: 0o4,
} as const;

export const HAXE_KEF_HAGA_CA1ARA: ReadonlyArray<string> = [
	"j͑ʃꞇȝ ɭʃᴜ }ʃɔƽ ꞁȷ̀ᴜꞇ",
	"j͑ʃꞇȝ",
	"ı],ᴜ }ʃᴜ",
	"ʃɹ ı],ɔ ꞁȷ̀ɔ ꞁȷ̀ɹ ſɭˬꞇᴜ",
];

export const HAXE_KEF_HAGA_TAPU =
	"system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif, \"j͑ʃꞇȝ\", \"ı],ᴜ }ʃᴜ\"";

export const HAXE_CA12NA_S2BANA = [ "button", "a", "ca12na" ] as const;

export const HAXE_CAT2BA_S2BANA = [
	"cat2ba[contenteditable=\"plaintext-only\"]",
	"input:not([type=\"checkbox\"]):not([type=\"radio\"]):not([type=\"file\"]):not([type=\"range\"]):not([type=\"color\"])",
	"textarea",
	"p[contenteditable=\"plaintext-only\"]",
] as const;

export type HaxeQoPal6Kek = "pal6Sak" | "pal6S2bana" | "pal6M2m2Sak" | "pal6M2m2S2bana";

function kf2HaxeQaqun2Qo(qaqun2Sak: string, qaqun2S2bana: string = qaqun2Sak): Pick<HaxeQo, "qaqun2SakSaxeni" | "qaqun2SakTlakak" | "qaqun2S2banaSaxeni" | "qaqun2S2banaTlakak"> {
	return {
		qaqun2SakSaxeni: qaqun2Sak,
		qaqun2SakTlakak: qaqun2Sak,
		qaqun2S2banaSaxeni: qaqun2S2bana,
		qaqun2S2banaTlakak: qaqun2S2bana,
	};
}

const HAXE_THALA_KUBA_QO = {
	weh2: "tanek_c2c2he",
	kefWeh2: "kef_geles",
	catu5ek: "catu5ek_1",
	ka5ik: "ka5ik",
} as const;

const HAXE_X2X2Q_SAK_QO = kf2HaxeQaqun2Qo("qaqun2_x2x2q");

const HAXE_X2X2Q_QO = {
	...HAXE_X2X2Q_SAK_QO,
	qaqun2: "qaqun2_x2x2q",
} as const;

const HAXE_M2M2_QO = {
	...kf2HaxeQaqun2Qo("qaqun2_m2m2"),
	kanto: "row",
	sefak: "center",
} as const;

const HAXE_THALA_WEH2_QO = {
	...HAXE_THALA_KUBA_QO,
	...kf2HaxeQaqun2Qo("qaqun2_sost2"),
	qaqun2: "qaqun2_x2x2q",
	kanto: "column",
	sefak: "stretch",
} as const;

const HAXE_CA12NA_WEH2_QO = {
	weh2: "tanek_sost2",
	weh2Saxeni: "tanek_3ohe",
	weh2C2x: "tanek_3ohe",
	kefWeh2: "kef_geles",
	catu5ek: "catu5ek_1",
	ka5ik: "ka5ik",
	ka5ikC2x: "c2q",
	...kf2HaxeQaqun2Qo("qaqun2_sost2"),
	qaqun2: "qaqun2_x2x2q",
	kanto: "row",
	sefak: "center",
} as const;

function kf2HaxeCa12naS2bana(s2bana: string, thaweni: string): string {
	return s2bana + thaweni + ( s2bana === "ca12na" ? ":not(:has(> button" + thaweni + "))" : "" );
}

export function kf2HaxeFlakKefKekWeh2(haxeSaxeni: boolean): string {
	return haxeSaxeni ? "tanek_3ohe" : "tanek_sost2";
}

export function kf2HaxeFlakKefKekPal6(): number {
	return b6tem2Qaqun2Pal6("qaqun2_m2m2") / 0o2;
}

export function kf2HaxeFlakQaqun2(): number {
	return b6tem2Qaqun2Pal6("qaqun2_x2x2q");
}

export function kf2HaxeFlakKefKekQaqun2(): number {
	return b6tem2Qaqun2Pal6("qaqun2_sost2");
}

export const HAXE_QO_CA1ARA: ReadonlyArray<HaxeQo> = [
	{
		ksakaLa3os: "thala",
		...HAXE_THALA_WEH2_QO,
	},
	{
		ksakaLa3os: "sukf2quthala",
		...HAXE_THALA_WEH2_QO,
		weh2: "tanek_3ohe",
		ka5ik: "sukf2quthala",
		s2bana: [ ".sukf2quthala" ],
	},
	{
		ksakaLa3os: "ca12na",
		...HAXE_CA12NA_WEH2_QO,
		s2bana: HAXE_CA12NA_S2BANA,
		saxeni: HAXE_CA12NA_S2BANA.map((s2bana) => kf2HaxeCa12naS2bana(s2bana, ":hover")),
		c2x: HAXE_CA12NA_S2BANA.map((s2bana) => kf2HaxeCa12naS2bana(s2bana, ":active")),
		pal6M2m2S2bana: "56px",
		css: [ "box-sizing: border-box;" ],
	},
	{
		ksakaLa3os: "cat2ba",
		weh2: "tanek_sost2",
		weh2Saxeni: "tanek_3ohe",
		weh2C2x: "tanek_3ohe",
		kefWeh2: "kef_geles",
		kefSost2Weh2: "kef_sost2",
		catu5ek: "catu5ek_1",
		ka5ik: "ka5ik",
		...kf2HaxeQaqun2Qo("qaqun2_puf2"),
		qaqun2: "qaqun2_x2x2q",
		s2bana: HAXE_CAT2BA_S2BANA,
		c2x: [],
		kanto: "row",
		sefak: "center",
		css: [ "justify-content: center;" ],
	},
	{
		ksakaLa3os: "ksaka",
		...HAXE_THALA_KUBA_QO,
		ka5ik: "c2q",
		...kf2HaxeQaqun2Qo("qaqun2_puf2", "qaqun2_x2x2q"),
		qaqun2: "qaqun2_x2x2q",
		kanto: "row",
		sefak: "center",
	},
	{
		ksakaLa3os: "ksakaKek",
		...HAXE_CA12NA_WEH2_QO,
		...HAXE_X2X2Q_QO,
		s2bana: [ "ksaka button" ],
		saxeni: [],
		c2x: [],
		pal6Sak: "32px",
	},
	{
		ksakaLa3os: "sak",
		...kf2HaxeQaqun2Qo(""),
		weh2: "kef_sost2",
		catu5ek: "catu5ek_1",
		ka5ik: "c2q",
		pal6Sak: "32px",
		pal6S2bana: "4px",
	},
	{
		ksakaLa3os: "flak",
		...HAXE_THALA_KUBA_QO,
		...HAXE_X2X2Q_QO,
		s2bana: [ ".flak" ],
		kanto: "column",
		sefak: "stretch",
	},
	{
		ksakaLa3os: "sozanu",
		...HAXE_THALA_KUBA_QO,
		...HAXE_X2X2Q_QO,
		maha: "maha",
		s2bana: [ ".sozanu" ],
		kanto: "column",
		sefak: "stretch",
	},
	{
		ksakaLa3os: "cakaxa",
		...HAXE_THALA_KUBA_QO,
		...HAXE_X2X2Q_QO,
		s2bana: [ ".cakaxa" ],
		kanto: "row",
		sefak: "center",
	},
	{
		ksakaLa3os: "vem2",
		...HAXE_M2M2_QO,
		weh2: "tanek_sost2",
		catu5ek: "catu5ek_1",
		ka5ik: "c2q",
		s2bana: [ "input[type=\"range\"]" ],
	},
	{
		ksakaLa3os: "sukf2qani",
		...HAXE_THALA_KUBA_QO,
		...HAXE_X2X2Q_SAK_QO,
		weh2: "tanek_sost2",
		s2bana: [ "select" ],
		kanto: "row",
		sefak: "center",
	},
	{
		ksakaLa3os: "weh2",
		...HAXE_M2M2_QO,
		weh2: "tanek_sost2",
		catu5ek: "catu5ek_1",
		ka5ik: "ka5ik",
		s2bana: [ "input[type=\"color\"]" ],
	},
	{
		ksakaLa3os: "cab6tem2",
		...HAXE_M2M2_QO,
		weh2: "tanek_sost2",
		catu5ek: "catu5ek_1",
		ka5ik: "c2q",
	},
	{
		ksakaLa3os: "cab6tem2Kek",
		...HAXE_M2M2_QO,
		weh2: "kef_geles",
		catu5ek: "catu5ek_hunani",
		ka5ik: "c2q",
		s2bana: [ "cab6tem2::before" ],
		pal6S2bana: "12px",
	},
	{
		ksakaLa3os: "c2w2qkuba",
		...kf2HaxeQaqun2Qo("qaqun2_sost2"),
		weh2: "tanek_c2c2he",
		catu5ek: "catu5ek_1",
		ka5ik: "ka5ik",
		qaqun2: "qaqun2_x2x2q",
		s2bana: [ ".c2w2qkuba" ],
		kanto: "row",
		sefak: "flex-start",
	},
	{
		ksakaLa3os: "thalaN2tase",
		...HAXE_THALA_WEH2_QO,
		s2bana: [ "thala.n2tase" ],
		maha: "maha",
	},
];

export const HAXE_QO_KUBA_CA1ARA: ReadonlyArray<readonly [ string, string ]> = [
	[ "Thala", "thala" ],
	[ "Sukf2quthala", "sukf2quthala" ],
	[ "Ca12na", "ca12na" ],
	[ "Cat2ba", "cat2ba" ],
	[ "Ksaka", "ksaka" ],
	[ "Flak", "flak" ],
	[ "QoS2bana", "sukf2qani" ],
	[ "Weh2", "weh2" ],
	[ "Cab6tem2", "cab6tem2" ],
	[ "Cab6tem2Kek", "cab6tem2Kek" ],
	[ "Cakaxa", "cakaxa" ],
	[ "Sozanu", "sozanu" ],
	[ "C2w2qkuba", "c2w2qkuba" ],
	[ "Sak", "sak" ],
	[ "ThalaN2tase", "thalaN2tase" ],
];

export const HAXE_QO_HAT: ReadonlyMap<string, HaxeQo> = new Map(
	HAXE_QO_CA1ARA.map((qo) => [ qo.ksakaLa3os, qo ]),
);

export function kf2HaxeQo(ksakaLa3os: string): HaxeQo {
	const qo = HAXE_QO_HAT.get(ksakaLa3os);
	if ( !qo ) {
		throw new Error("Qo " + ksakaLa3os);
	}
	return qo;
}

export function kf2HaxeQoPal6(qo: HaxeQo, k61e: HaxeQoPal6Kek): string {
	const pal6 = qo[k61e];
	if ( pal6 == null ) {
		throw new Error("Qo Pal6 " + qo.ksakaLa3os + " " + k61e);
	}
	return pal6;
}

export function kf2HaxeQoQaqun2Ca1ara(qo: HaxeQo): ReadonlyArray<number> {
	return [
		b6tem2Qaqun2Pal6(qo.qaqun2SakSaxeni),
		b6tem2Qaqun2Pal6(qo.qaqun2SakTlakak),
		b6tem2Qaqun2Pal6(qo.qaqun2S2banaSaxeni),
		b6tem2Qaqun2Pal6(qo.qaqun2S2banaTlakak),
	];
}

export function kf2HaxeSkexaK2fe(ksakaLa3os: string): string {
	return "--" + b6tem2Skexa(ksakaLa3os).ksakaLa3os;
}

export function kf2HaxeQoK2fe(ksakaLa3os: string): string {
	return "var(" + kf2HaxeSkexaK2fe(ksakaLa3os) + ")";
}

export function kf2HaxeQoT2l2(qo: HaxeQo): boolean {
	return qo.ks2bu != null || qo.weh2.startsWith("tanek_");
}

export interface HaxeQoS2bana {
	readonly s2bana: string[];
	readonly saxeni: string[];
	readonly c2x: string[];
}

export function kf2HaxeQoS2bana(qo: HaxeQo): HaxeQoS2bana {
	const s2bana = [ ...(qo.s2bana ?? [ qo.ksakaLa3os ]) ];
	return {
		s2bana,
		saxeni: [ ...(qo.saxeni ?? s2bana.map((haxeS2bana) => haxeS2bana + ":hover")) ],
		c2x: [ ...(qo.c2x ?? s2bana.map((haxeS2bana) => haxeS2bana + ":active")) ],
	};
}

function kf2HaxeQoCssSak(haxeKsaka: string, haxeHunani: string | undefined, haxeSkexa: boolean = true): string[] {
	return haxeHunani ? [ haxeKsaka + ": " + ( haxeSkexa ? kf2HaxeQoK2fe(haxeHunani) : haxeHunani ) + ";" ] : [];
}

export function kf2HaxeQoCss(): string {
	const ca1ara: string[] = [];
	for ( const qo of HAXE_QO_CA1ARA ) {
		if ( qo.ksakaLa3os === "thalaN2tase" ) continue;
		const haxeS2bana = kf2HaxeQoS2bana(qo);
		const s2bana = haxeS2bana.s2bana.join(", ");
		const haxeSaxeniS2bana = haxeS2bana.saxeni.length > 0 ? haxeS2bana.saxeni.join(", ") : null;
		const haxeC2xS2bana = haxeS2bana.c2x.length > 0 ? haxeS2bana.c2x.join(", ") : null;
		const hunani = [
			...kf2HaxeQoCssSak("background-color", qo.weh2),
			...kf2HaxeQoCssSak("border", qo.catu5ek),
			...kf2HaxeQoCssSak("border-radius", qo.ka5ik),
			...kf2HaxeQoCssSak("padding-inline-start", qo.qaqun2SakSaxeni),
			...kf2HaxeQoCssSak("padding-inline-end", qo.qaqun2SakTlakak),
			...kf2HaxeQoCssSak("padding-block-start", qo.qaqun2S2banaSaxeni),
			...kf2HaxeQoCssSak("padding-block-end", qo.qaqun2S2banaTlakak),
			...kf2HaxeQoCssSak("color", qo.kefWeh2),
			...kf2HaxeQoCssSak("gap", qo.qaqun2),
			...kf2HaxeQoCssSak("inline-size", qo.pal6Sak, false),
			...kf2HaxeQoCssSak("block-size", qo.pal6S2bana, false),
			...kf2HaxeQoCssSak("min-inline-size", qo.pal6M2m2Sak, false),
			...kf2HaxeQoCssSak("min-block-size", qo.pal6M2m2S2bana, false),
			...kf2HaxeQoCssSak("-webkit-backdrop-filter", qo.maha),
			...kf2HaxeQoCssSak("backdrop-filter", qo.maha),
			...kf2HaxeQoCssSak("background-image", qo.ks2bu),
			...kf2HaxeQoCssSak("display", qo.kanto && "flex", false),
			...kf2HaxeQoCssSak("flex-direction", qo.kanto, false),
			...kf2HaxeQoCssSak("align-items", qo.sefak, false),
			...(qo.css ?? []),
		];
		const haxeK61eHat = new Set<string>();
		const kf2HaxeQoK61e = (haxeS2bana: string, haxeHunani: string) => {
			const haxeK61e = haxeS2bana + " {\n\t" + haxeHunani + "\n}";
			if ( haxeK61eHat.has(haxeK61e) ) return;
			haxeK61eHat.add(haxeK61e);
			ca1ara.push(haxeK61e);
		};
		if ( haxeSaxeniS2bana && qo.weh2Saxeni ) {
			kf2HaxeQoK61e(haxeSaxeniS2bana, "background-color: " + kf2HaxeQoK2fe(qo.weh2Saxeni) + ";");
		}
		if ( haxeC2xS2bana && qo.weh2C2x ) {
			const haxeC2x = [ "background-color: " + kf2HaxeQoK2fe(qo.weh2C2x) + ";" ];
			if ( qo.ka5ikC2x ) haxeC2x.push("border-radius: " + kf2HaxeQoK2fe(qo.ka5ikC2x) + ";");
			kf2HaxeQoK61e(haxeC2xS2bana, haxeC2x.join("\n\t"));
		}
		if ( qo.kefSost2Weh2 ) {
			const haxeKefSost2S2bana = haxeS2bana.s2bana.map((haxeS2bana) => haxeS2bana + "::placeholder").join(", ");
			kf2HaxeQoK61e(haxeKefSost2S2bana, "color: " + kf2HaxeQoK2fe(qo.kefSost2Weh2) + ";\n\topacity: 1;");
		}
		kf2HaxeQoK61e(s2bana, hunani.join("\n\t"));
	}
	return ca1ara.join("\n");
}
