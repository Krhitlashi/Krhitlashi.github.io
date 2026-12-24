// ⟪ ſɭʞɹ ʌ ſ͕ɭɜ ı],ᴜ ⟅ 🧩 ⟫

import { b6tem2Qaqun2Pal6, HAXE_SKEXA_HAT } from "./ſɭʞɹ j͑ʃƽɔ ı],ᴜ.ts";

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
	readonly kanto?: "row" | "column";
	readonly sefak?: "center" | "stretch" | "flex-start" | "flex-end";
}

export const HAXE_MAHA_S2YOT2BA = 1.125;

export const HAXE_CAN2K = {
	alfa: 0.4375,
	wak: 7,
	l6da: 2,
	pet: 2,
	ka5ik: 1,
} as const;

const HAXE_CA12NA_S2BANA = [ "button", "a", "ca12na" ] as const;

const HAXE_THALA_WEH2_QO = {
	weh2: "tanek_c2c2he",
	kefWeh2: "kef_geles",
	catu5ek: "catu5ek_1",
	ka5ik: "ka5ik",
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
		ksakaLa3os: "ca12na",
		...HAXE_CA12NA_WEH2_QO,
		pal6M2m2S2bana: "56px",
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
		kanto: "row",
		sefak: "center",
	},
	{
		ksakaLa3os: "ksaka",
		weh2: "tanek_c2c2he",
		kefWeh2: "kef_geles",
		catu5ek: "catu5ek_1",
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
		qaqun2SakSaxeni: "qaqun2_x2x2q",
		qaqun2SakTlakak: "qaqun2_x2x2q",
		qaqun2S2banaSaxeni: "qaqun2_x2x2q",
		qaqun2S2banaTlakak: "qaqun2_x2x2q",
		pal6Sak: "32px",
	},
	{
		ksakaLa3os: "sak",
		weh2: "kef_sost2",
		catu5ek: "catu5ek_1",
		ka5ik: "c2q",
		qaqun2SakSaxeni: "qaqun2_m2m2",
		qaqun2SakTlakak: "qaqun2_m2m2",
		qaqun2S2banaSaxeni: "qaqun2_m2m2",
		qaqun2S2banaTlakak: "qaqun2_m2m2",
		pal6Sak: "32px",
		kanto: "row",
		sefak: "center",
	},
	{
		ksakaLa3os: "flak",
		weh2: "tanek_c2c2he",
		kefWeh2: "kef_geles",
		catu5ek: "catu5ek_1",
		ka5ik: "ka5ik",
		qaqun2SakSaxeni: "qaqun2_x2x2q",
		qaqun2SakTlakak: "qaqun2_x2x2q",
		qaqun2S2banaSaxeni: "qaqun2_x2x2q",
		qaqun2S2banaTlakak: "qaqun2_x2x2q",
		qaqun2: "qaqun2_x2x2q",
		kanto: "column",
		sefak: "stretch",
	},
	{
		ksakaLa3os: "sozanu",
		weh2: "tanek_c2c2he",
		kefWeh2: "kef_geles",
		catu5ek: "catu5ek_1",
		ka5ik: "ka5ik",
		qaqun2SakSaxeni: "qaqun2_x2x2q",
		qaqun2SakTlakak: "qaqun2_x2x2q",
		qaqun2S2banaSaxeni: "qaqun2_x2x2q",
		qaqun2S2banaTlakak: "qaqun2_x2x2q",
		qaqun2: "qaqun2_x2x2q",
		maha: "maha",
		kanto: "column",
		sefak: "stretch",
	},
	{
		ksakaLa3os: "cakaxa",
		weh2: "tanek_c2c2he",
		kefWeh2: "kef_geles",
		catu5ek: "catu5ek_1",
		ka5ik: "ka5ik",
		qaqun2SakSaxeni: "qaqun2_x2x2q",
		qaqun2SakTlakak: "qaqun2_x2x2q",
		qaqun2S2banaSaxeni: "qaqun2_x2x2q",
		qaqun2S2banaTlakak: "qaqun2_x2x2q",
		qaqun2: "qaqun2_x2x2q",
		maha: "maha",
		kanto: "row",
		sefak: "center",
	},
	{
		ksakaLa3os: "vem2",
		weh2: "tanek_sost2",
		catu5ek: "catu5ek_1",
		ka5ik: "c2q",
		qaqun2SakSaxeni: "qaqun2_m2m2",
		qaqun2SakTlakak: "qaqun2_m2m2",
		qaqun2S2banaSaxeni: "qaqun2_m2m2",
		qaqun2S2banaTlakak: "qaqun2_m2m2",
		kanto: "row",
		sefak: "center",
	},
	{
		ksakaLa3os: "sukf2qani",
		weh2: "tanek_sost2",
		kefWeh2: "kef_geles",
		catu5ek: "catu5ek_1",
		ka5ik: "ka5ik",
		qaqun2SakSaxeni: "qaqun2_x2x2q",
		qaqun2SakTlakak: "qaqun2_x2x2q",
		qaqun2S2banaSaxeni: "qaqun2_x2x2q",
		qaqun2S2banaTlakak: "qaqun2_x2x2q",
		kanto: "row",
		sefak: "center",
	},
	{
		ksakaLa3os: "weh2",
		weh2: "tanek_sost2",
		catu5ek: "catu5ek_1",
		ka5ik: "ka5ik",
		qaqun2SakSaxeni: "qaqun2_m2m2",
		qaqun2SakTlakak: "qaqun2_m2m2",
		qaqun2S2banaSaxeni: "qaqun2_m2m2",
		qaqun2S2banaTlakak: "qaqun2_m2m2",
		kanto: "row",
		sefak: "center",
	},
	{
		ksakaLa3os: "cab6tem2",
		weh2: "tanek_sost2",
		catu5ek: "catu5ek_1",
		ka5ik: "c2q",
		qaqun2SakSaxeni: "qaqun2_m2m2",
		qaqun2SakTlakak: "qaqun2_m2m2",
		qaqun2S2banaSaxeni: "qaqun2_m2m2",
		qaqun2S2banaTlakak: "qaqun2_m2m2",
		kanto: "row",
		sefak: "center",
	},
	{
		ksakaLa3os: "cab6tem2Kek",
		weh2: "kef_geles",
		catu5ek: "catu5ek_hunani",
		ka5ik: "c2q",
		qaqun2SakSaxeni: "qaqun2_m2m2",
		qaqun2SakTlakak: "qaqun2_m2m2",
		qaqun2S2banaSaxeni: "qaqun2_m2m2",
		qaqun2S2banaTlakak: "qaqun2_m2m2",
		pal6S2bana: "12px",
		kanto: "row",
		sefak: "center",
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
		kanto: "row",
		sefak: "flex-start",
	},
	{
		ksakaLa3os: "thalaN2tase",
		...HAXE_THALA_WEH2_QO,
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

export function kf2HaxeSkexaK2fe(ksakaLa3os: string): string {
	const skexa = HAXE_SKEXA_HAT.get(ksakaLa3os);
	if ( !skexa ) {
		throw new Error("Skexa " + ksakaLa3os);
	}
	return "--" + skexa.ksakaLa3os;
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
	let haxeS2bana: readonly string[] = [ qo.ksakaLa3os ];
	let haxeSaxeni: readonly string[] | null = null;
	let haxeC2x: readonly string[] | null = null;
	if ( qo.ksakaLa3os === "ca12na" ) {
		haxeS2bana = HAXE_CA12NA_S2BANA;
		haxeSaxeni = HAXE_CA12NA_S2BANA.map((haxeS2bana) => haxeS2bana + ":hover");
		haxeC2x = HAXE_CA12NA_S2BANA.map((haxeS2bana) => haxeS2bana + ":active");
	}
	if ( qo.ksakaLa3os === "cat2ba" ) {
		haxeS2bana = [
			"cat2ba[contenteditable=\"plaintext-only\"]",
			"input:not([type=\"checkbox\"]):not([type=\"radio\"]):not([type=\"file\"]):not([type=\"range\"]):not([type=\"color\"])",
			"textarea",
			"p[contenteditable=\"plaintext-only\"]",
		];
		haxeSaxeni = haxeS2bana.map((haxeS2bana) => haxeS2bana + ":hover");
		haxeC2x = haxeSaxeni;
	}
	if ( qo.ksakaLa3os === "ksakaKek" ) {
		haxeS2bana = [ "ksaka button" ];
		haxeSaxeni = [];
		haxeC2x = [];
	}
	if ( qo.ksakaLa3os === "flak" ) haxeS2bana = [ ".flak" ];
	if ( qo.ksakaLa3os === "sozanu" ) haxeS2bana = [ ".sozanu" ];
	if ( qo.ksakaLa3os === "cakaxa" ) haxeS2bana = [ ".cakaxa" ];
	if ( qo.ksakaLa3os === "thalaN2tase" ) haxeS2bana = [ "thala.n2tase" ];
	if ( qo.ksakaLa3os === "weh2" ) haxeS2bana = [ "input[type=\"color\"]" ];
	if ( qo.ksakaLa3os === "vem2" ) haxeS2bana = [ "input[type=\"range\"]" ];
	if ( qo.ksakaLa3os === "sukf2qani" ) haxeS2bana = [ "select" ];
	if ( qo.ksakaLa3os === "cab6tem2Kek" ) haxeS2bana = [ "cab6tem2::before" ];
	if ( qo.ksakaLa3os === "c2w2qkuba" ) haxeS2bana = [ ".c2w2qkuba" ];
	const s2bana = [ ...haxeS2bana ];
	return {
		s2bana,
		saxeni: haxeSaxeni ? [ ...haxeSaxeni ] : s2bana.map((haxeS2bana) => haxeS2bana + ":hover"),
		c2x: haxeC2x ? [ ...haxeC2x ] : s2bana.map((haxeS2bana) => haxeS2bana + ":active"),
	};
}

export function kf2HaxeQoCss(): string {
	const ca1ara: string[] = [];
	const sefakQo: Record<string, string> = {
		center: "center",
		stretch: "stretch",
		"flex-start": "flex-start",
		"flex-end": "flex-end",
	};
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
			hunani.push("align-items: " + sefakQo[qo.sefak] + ";");
		}
		if ( qo.ksakaLa3os === "cat2ba" ) {
			hunani.push("justify-content: center;");
		}
		if ( qo.ksakaLa3os === "ca12na" ) {
			hunani.push("box-sizing: border-box;");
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
			kf2HaxeQoK61e(haxeKefSost2S2bana, "color: " + kf2HaxeQoK2fe(qo.kefSost2Weh2) + ";");
		}
		kf2HaxeQoK61e(s2bana, hunani.join("\n\t"));
	}
	return ca1ara.join("\n");
}
