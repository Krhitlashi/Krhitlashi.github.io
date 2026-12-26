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
	alfa: 0.4375,
	wak: 7,
	l6da: 2,
	pet: 2,
	ka5ik: 1,
} as const;

export const HAXE_K61E_QO = {
	pal6: 16,
	pal6Niitanu: 12,
	pal6S2yot2ba: 1.55,
	pal6Qaqun2S2yot2ba: 0.25,
	pal6Rawa: 3,
	laqazSefini: 160,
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
export const HAXE_QO_SOZANU_KANTO_SEFINI = 7;
export const HAXE_QO_SOZANU_QAQUN2_KEK = 5;
export const HAXE_QO_SOZANU_WELA_KEK = 32;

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

const HAXE_PANEL_WEH2_QO = {
	weh2: "tanek_c2c2he",
	kefWeh2: "kef_geles",
	catu5ek: "catu5ek_1",
	ka5ik: "ka5ik",
} as const;

const HAXE_X2X2Q_SAK_QO = {
	qaqun2SakSaxeni: "qaqun2_x2x2q",
	qaqun2SakTlakak: "qaqun2_x2x2q",
	qaqun2S2banaSaxeni: "qaqun2_x2x2q",
	qaqun2S2banaTlakak: "qaqun2_x2x2q",
} as const;

const HAXE_X2X2Q_QO = {
	...HAXE_X2X2Q_SAK_QO,
	qaqun2: "qaqun2_x2x2q",
} as const;

const HAXE_M2M2_QO = {
	qaqun2SakSaxeni: "qaqun2_m2m2",
	qaqun2SakTlakak: "qaqun2_m2m2",
	qaqun2S2banaSaxeni: "qaqun2_m2m2",
	qaqun2S2banaTlakak: "qaqun2_m2m2",
	kanto: "row",
	sefak: "center",
} as const;

const HAXE_THALA_WEH2_QO = {
	...HAXE_PANEL_WEH2_QO,
	qaqun2SakSaxeni: "qaqun2_sost2",
	qaqun2SakTlakak: "qaqun2_sost2",
	qaqun2S2banaSaxeni: "qaqun2_sost2",
	qaqun2S2banaTlakak: "qaqun2_sost2",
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
	qaqun2SakSaxeni: "qaqun2_sost2",
	qaqun2SakTlakak: "qaqun2_sost2",
	qaqun2S2banaSaxeni: "qaqun2_sost2",
	qaqun2S2banaTlakak: "qaqun2_sost2",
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
		qaqun2SakSaxeni: "qaqun2_puf2",
		qaqun2SakTlakak: "qaqun2_puf2",
		qaqun2S2banaSaxeni: "qaqun2_puf2",
		qaqun2S2banaTlakak: "qaqun2_puf2",
		qaqun2: "qaqun2_x2x2q",
		s2bana: HAXE_CAT2BA_S2BANA,
		c2x: [],
		kanto: "row",
		sefak: "center",
		css: [ "justify-content: center;" ],
	},
	{
		ksakaLa3os: "ksaka",
		...HAXE_PANEL_WEH2_QO,
		ka5ik: "c2q",
		qaqun2SakSaxeni: "qaqun2_puf2",
		qaqun2SakTlakak: "qaqun2_puf2",
		qaqun2S2banaSaxeni: "qaqun2_x2x2q",
		qaqun2S2banaTlakak: "qaqun2_x2x2q",
		qaqun2: "qaqun2_x2x2q",
		maha: "maha",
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
		...HAXE_M2M2_QO,
		weh2: "kef_sost2",
		catu5ek: "catu5ek_1",
		ka5ik: "c2q",
		pal6Sak: "32px",
	},
	{
		ksakaLa3os: "flak",
		...HAXE_PANEL_WEH2_QO,
		...HAXE_X2X2Q_QO,
		s2bana: [ ".flak" ],
		kanto: "column",
		sefak: "stretch",
	},
	{
		ksakaLa3os: "sozanu",
		...HAXE_PANEL_WEH2_QO,
		...HAXE_X2X2Q_QO,
		maha: "maha",
		s2bana: [ ".sozanu" ],
		kanto: "column",
		sefak: "stretch",
	},
	{
		ksakaLa3os: "cakaxa",
		...HAXE_PANEL_WEH2_QO,
		...HAXE_X2X2Q_QO,
		maha: "maha",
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
		...HAXE_PANEL_WEH2_QO,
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
		weh2: "tanek_c2c2he",
		catu5ek: "catu5ek_1",
		ka5ik: "ka5ik",
		qaqun2SakSaxeni: "qaqun2_sost2",
		qaqun2SakTlakak: "qaqun2_sost2",
		qaqun2S2banaSaxeni: "qaqun2_sost2",
		qaqun2S2banaTlakak: "qaqun2_sost2",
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

export function kf2HaxeQoCss(): string {
	const ca1ara: string[] = [];
	for ( const qo of HAXE_QO_CA1ARA ) {
		const haxeS2bana = kf2HaxeQoS2bana(qo);
		const s2bana = haxeS2bana.s2bana.join(", ");
		const haxeSaxeniS2bana = haxeS2bana.saxeni.length > 0 ? haxeS2bana.saxeni.join(", ") : null;
		const haxeC2xS2bana = haxeS2bana.c2x.length > 0 ? haxeS2bana.c2x.join(", ") : null;
		const hunani: string[] = [
			"background-color: " + kf2HaxeQoK2fe(qo.weh2) + ";",
			"border: " + kf2HaxeQoK2fe(qo.catu5ek) + ";",
			"border-radius: " + kf2HaxeQoK2fe(qo.ka5ik) + ";",
			"padding-inline-start: " + kf2HaxeQoK2fe(qo.qaqun2SakSaxeni) + ";",
			"padding-inline-end: " + kf2HaxeQoK2fe(qo.qaqun2SakTlakak) + ";",
			"padding-block-start: " + kf2HaxeQoK2fe(qo.qaqun2S2banaSaxeni) + ";",
			"padding-block-end: " + kf2HaxeQoK2fe(qo.qaqun2S2banaTlakak) + ";",
		];
		if ( qo.kefWeh2 ) {
			hunani.push("color: " + kf2HaxeQoK2fe(qo.kefWeh2) + ";");
		}
		if ( qo.qaqun2 ) {
			hunani.push("gap: " + kf2HaxeQoK2fe(qo.qaqun2) + ";");
		}
		if ( qo.pal6Sak ) {
			hunani.push("inline-size: " + qo.pal6Sak + ";");
		}
		if ( qo.pal6S2bana ) {
			hunani.push("block-size: " + qo.pal6S2bana + ";");
		}
		if ( qo.pal6M2m2Sak ) {
			hunani.push("min-inline-size: " + qo.pal6M2m2Sak + ";");
		}
		if ( qo.pal6M2m2S2bana ) {
			hunani.push("min-block-size: " + qo.pal6M2m2S2bana + ";");
		}
		if ( qo.maha ) {
			hunani.push("-webkit-backdrop-filter: " + kf2HaxeQoK2fe(qo.maha) + ";");
			hunani.push("backdrop-filter: " + kf2HaxeQoK2fe(qo.maha) + ";");
		}
		if ( qo.ks2bu ) {
			hunani.push("background-image: " + kf2HaxeQoK2fe(qo.ks2bu) + ";");
		}
		if ( qo.kanto ) {
			hunani.push("display: flex;");
			hunani.push("flex-direction: " + qo.kanto + ";");
		}
		if ( qo.sefak ) {
			hunani.push("align-items: " + qo.sefak + ";");
		}
		if ( qo.css ) {
			hunani.push(...qo.css);
		}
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
