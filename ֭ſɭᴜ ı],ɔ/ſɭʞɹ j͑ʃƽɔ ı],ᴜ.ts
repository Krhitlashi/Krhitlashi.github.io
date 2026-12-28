// ſɭɹ ſᶘɔ ʌ ſᶘꞇȝ ⟅

export type HaxeSkexaPal6 =
	| "weh2"
	| "catu5ek"
	| "ka5ik"
	| "qaqun2"
	| "maha"
	| "ks2bu"
	| "pse12"
	| "1el2sai";

export interface HaxeSkexa {
	readonly ksakaLa3os: string;
	readonly pal6: HaxeSkexaPal6;
	readonly hunani: string;
	readonly "1ije"?: string;
	readonly catu5ekWeh2?: string;
	readonly catu5ekPal6?: string;
	readonly kimexo?: readonly [ number, number ];
}

export interface HaxeKa5ikCa1ara {
	readonly ksakaLa3os: string;
	readonly wela: number;
	readonly lha: number;
	readonly kimexoWela: number;
	readonly kimexoLha: number;
}

export const HAXE_TBO_CA1ARA: ReadonlyArray<readonly [ string, string ]> = [
	[ "ſן", "ſꞁ" ],
	[ "֭ſɭ", "ſͅɭ" ],
	[ "ͷ̗", "ᴎ̗" ],
	[ "ⰱ", "w̮" ],
	[ "ⱷ̮̀", "ɛ̀" ],
	[ "п́", "ń" ],
	[ "э", "ꜿ" ],
	[ "ц", "𝼐" ],
	[ "ԏ͕", "ɿ͕" ],
	[ "ⲝ", "ᵶ" ],
];

export interface HaxeWeh2 {
	readonly wela: number;
	readonly lha: number;
	readonly c2s2k: number;
	readonly w2d2: number;
}

export const HAXE_MAHA_PAL6 = 0o40;

export const HAXE_PSE12_S2YOT2BA = 0x100000000;
export const HAXE_PSE12_HE = 9192631770;

const HAXE_SKEXA_KIIN_CA1ARA: ReadonlyArray<HaxeSkexa> = [
	{
		ksakaLa3os: "t2l2_geles",
		pal6: "weh2",
		hunani: "#000",
		"1ije": "#fff",
	},
	{
		ksakaLa3os: "t2l2_w2d2",
		pal6: "weh2",
		hunani: "#000000a0",
		"1ije": "#ffffffa0",
	},
	{
		ksakaLa3os: "kef_geles",
		pal6: "weh2",
		hunani: "#fff",
		"1ije": "#000",
	},
	{
		ksakaLa3os: "kef_sost2",
		pal6: "weh2",
		hunani: "#c8c8c8",
		"1ije": "#484848",
	},
	{
		ksakaLa3os: "qaqun2_puf2",
		pal6: "qaqun2",
		hunani: "16px",
	},
	{
		ksakaLa3os: "qaqun2_sost2",
		pal6: "qaqun2",
		hunani: "12px",
	},
	{
		ksakaLa3os: "qaqun2_x2x2q",
		pal6: "qaqun2",
		hunani: "8px",
	},
	{
		ksakaLa3os: "qaqun2_m2m2",
		pal6: "qaqun2",
		hunani: "4px",
	},
	{
		ksakaLa3os: "maha",
		pal6: "maha",
		hunani: "blur(" + HAXE_MAHA_PAL6 + "px)",
	},
	{
		ksakaLa3os: "ks2bu",
		pal6: "ks2bu",
		hunani: "linear-gradient(var(--tanek_c2c2he), var(--tanek_c2c2he)), linear-gradient(var(--t2l2_w2d2), var(--t2l2_w2d2))",
	},
	{
		ksakaLa3os: "pse12_sost2",
		pal6: "pse12",
		hunani: "1/2He",
	},
	{
		ksakaLa3os: "pse12_puf2",
		pal6: "pse12",
		hunani: "1/1He",
	},
	{
		ksakaLa3os: "pse12_m2m2",
		pal6: "pse12",
		hunani: "1/4He",
	},
	{
		ksakaLa3os: "1el2sai_soza",
		pal6: "1el2sai",
		hunani: "env(safe-area-inset-top, 0px)",
	},
	{
		ksakaLa3os: "1el2sai_psaz",
		pal6: "1el2sai",
		hunani: "env(safe-area-inset-bottom, 0px)",
	},
	{
		ksakaLa3os: "1el2sai_ctamasai",
		pal6: "1el2sai",
		hunani: "env(safe-area-inset-left, 0px)",
	},
	{
		ksakaLa3os: "1el2sai_ptamasai",
		pal6: "1el2sai",
		hunani: "env(safe-area-inset-right, 0px)",
	},
];

const HAXE_SKEXA_KIIN_HAT: ReadonlyMap<string, HaxeSkexa> = new Map(
	HAXE_SKEXA_KIIN_CA1ARA.map((skexa) => [ skexa.ksakaLa3os, skexa ]),
);
const HAXE_SKEXA_HAT_SII: Map<string, HaxeSkexa> = new Map(HAXE_SKEXA_KIIN_HAT);

export function b6tem2Skexa1ije(skexa: HaxeSkexa): string {
	return skexa["1ije"] ?? skexa.hunani;
}

export function b6tem2Skexa(ksakaLa3os: string): HaxeSkexa {
	const skexa = HAXE_SKEXA_HAT_SII.get(ksakaLa3os);
	if ( !skexa ) {
		throw new Error("Skexa " + ksakaLa3os);
	}
	return skexa;
}

export function b6tem2Qaqun2Pal6(ksakaLa3os: string): number {
	return b6tem2SakCa1ara(b6tem2Skexa(ksakaLa3os).hunani)[0o0]!;
}

export function b6tem2MahaPal6(): number {
	return HAXE_MAHA_PAL6;
}

function b6tem2Sak8(hat: number): number {
	return Math.round(hat * 0o377);
}

function b6tem2K61e8(sak: number): string {
	return sak.toString(0o20).padStart(0o2, "0");
}

export function b6tem2Weh2Sak8(weh2: string): number[] {
	const geles = b6tem2Weh2(weh2);
	return [ geles.w2d2, geles.wela, geles.lha, geles.c2s2k ].map(b6tem2Sak8);
}

export function b6tem2ArgbWeh2(weh2: string): string {
	return b6tem2Weh2Sak8(weh2).map((sak) => b6tem2K61e8(sak).toUpperCase()).join("");
}

function b6tem2TanekWeh2(haxeGeles: string, haxeTapa: number, haxe1ije: boolean): string {
	const geles = b6tem2Weh2(haxeGeles);
	const w2d2 = haxe1ije ? Math.max(0x08, haxeTapa * 0x10) : 0x10 + haxeTapa * 0x10;
	const sak = [ geles.wela, geles.lha, geles.c2s2k ].map((hat) => b6tem2K61e8(b6tem2Sak8(hat))).join("");
	return "#" + sak + b6tem2K61e8(w2d2);
}

function b6tem2TanekneWeh2(haxeGeles: string, haxe1ije: boolean): string {
	const geles = b6tem2Weh2(haxeGeles);
	const w2d2 = haxe1ije ? 0x18 : 0x20;
	const sak = [ geles.wela, geles.lha, geles.c2s2k ].map((hat) => b6tem2K61e8(b6tem2Sak8(0o1 - hat))).join("");
	return "#" + sak + b6tem2K61e8(w2d2);
}

function b6tem2TanekCa1ara(): HaxeSkexa[] {
	const geles = HAXE_SKEXA_KIIN_HAT.get("kef_geles")!;
	const ca1ara: HaxeSkexa[] = [ "tanek_c2c2he", "tanek_sost2", "tanek_3ohe" ].map((ksakaLa3os, haxeTapa) => ({
		ksakaLa3os,
		pal6: "weh2",
		hunani: b6tem2TanekWeh2(geles.hunani, haxeTapa, false),
		"1ije": b6tem2TanekWeh2(b6tem2Skexa1ije(geles), haxeTapa, true),
	}));
	ca1ara.push({
		ksakaLa3os: "tanek_hunani",
		pal6: "weh2",
		hunani: b6tem2TanekneWeh2(geles.hunani, false),
		"1ije": b6tem2TanekneWeh2(b6tem2Skexa1ije(geles), true),
	});
	return ca1ara;
}

function b6tem2Catu5ekCa1ara(): HaxeSkexa[] {
	const haxeKek = 0o4;
	const haxeSefini = b6tem2Qaqun2Pal6("qaqun2_m2m2") / haxeKek;
	const ca1ara: Array<[ string, string ]> = [ [ "catu5ek_1", "tanek_sost2" ], [ "catu5ek_2", "tanek_3ohe" ], [ "catu5ek_hunani", "tanek_hunani" ] ];
	return ca1ara.map(([ ksakaLa3os, catu5ekWeh2 ]) => {
		const hunani = "calc(var(--qaqun2_m2m2) / " + haxeKek + ") solid var(--" + catu5ekWeh2 + ")";
		return {
			ksakaLa3os,
			pal6: "catu5ek",
			hunani,
			"1ije": hunani,
			catu5ekWeh2,
			catu5ekPal6: haxeSefini + "px",
		};
	});
}

function b6tem2Ka5ikCa1ara(): HaxeSkexa[] {
	const ca1ara: Array<[ string, string, readonly [ number, number ] ]> = [
		[ "ka5ik", "1/2 1/4", [ 0o3, 0o1 ] ],
		[ "c2q", "1/2 1/2", [ 0o6, 0o6 ] ],
		[ "sukf2quthala", "1/2 1/2", [ 0o3, 0o3 ] ],
	];
	return ca1ara.map(([ ksakaLa3os, hunani, kimexo ]) => ({
		ksakaLa3os,
		pal6: "ka5ik",
		hunani,
		kimexo,
	}));
}

export function b6tem2Ka5ikPal6(hunani: string): number[] {
	return hunani.trim().split(/\s+/).map((hat) => {
		const sak = hat.split("/");
		return sak.length === 0o2 ? Number(sak[0o0]) / Number(sak[0o1]) : Number(hat);
	});
}

export const HAXE_SKEXA_CA1ARA: ReadonlyArray<HaxeSkexa> = [
	...HAXE_SKEXA_KIIN_CA1ARA,
	...b6tem2TanekCa1ara(),
	...b6tem2Catu5ekCa1ara(),
	...b6tem2Ka5ikCa1ara(),
];

for ( const skexa of HAXE_SKEXA_CA1ARA ) {
	HAXE_SKEXA_HAT_SII.set(skexa.ksakaLa3os, skexa);
}

export const HAXE_SKEXA_HAT: ReadonlyMap<string, HaxeSkexa> = HAXE_SKEXA_HAT_SII;

export function b6tem2SkexaHunani(skexa: HaxeSkexa, haxe1ijesai: boolean): string {
	return haxe1ijesai ? b6tem2Skexa1ije(skexa) : skexa.hunani;
}

export function b6tem2SkexaCa1ara(pal6: HaxeSkexaPal6, k2fe: (skexa: HaxeSkexa) => string): string[] {
	return HAXE_SKEXA_CA1ARA.filter((skexa) => skexa.pal6 === pal6).map(k2fe);
}

export function b6tem2Catu5ekWeh2(ksakaLa3os: string): string {
	return b6tem2Skexa(ksakaLa3os).catu5ekWeh2 ?? "tanek_sost2";
}

export function b6tem2Catu5ekPal6(ksakaLa3os: string): number {
	return b6tem2SakCa1ara(b6tem2Skexa(ksakaLa3os).catu5ekPal6 ?? "1px")[0o0]!;
}

export const HAXE_KA5IK_CA1ARA: ReadonlyArray<HaxeKa5ikCa1ara> = HAXE_SKEXA_CA1ARA
	.filter((skexa) => skexa.pal6 === "ka5ik")
	.map((skexa) => {
		const pal6 = b6tem2Ka5ikPal6(skexa.hunani);
		const haxeTlakak = skexa.kimexo!;
		return {
			ksakaLa3os: skexa.ksakaLa3os,
			wela: pal6[0o0]!,
			lha: pal6.length > 0o1 ? pal6[0o1]! : pal6[0o0]!,
			kimexoWela: haxeTlakak[0o0],
			kimexoLha: haxeTlakak[0o1],
		};
	});

export const HAXE_KA5IK_HAT: ReadonlyMap<string, HaxeKa5ikCa1ara> = new Map(
	HAXE_KA5IK_CA1ARA.map((hat) => [ hat.ksakaLa3os, hat ]),
);

const HAXE_CSS_S2BANA_KANTO: ReadonlyArray<(skexa: HaxeSkexa) => boolean> = [
	(skexa: HaxeSkexa) => skexa.pal6 === "ka5ik",
	(skexa: HaxeSkexa) => skexa.pal6 === "weh2" && skexa.ksakaLa3os.startsWith("tanek_") && skexa.ksakaLa3os !== "tanek_hunani",
	(skexa: HaxeSkexa) => skexa.ksakaLa3os === "tanek_hunani",
	(skexa: HaxeSkexa) => skexa.pal6 === "catu5ek" && skexa.ksakaLa3os !== "catu5ek_hunani",
	(skexa: HaxeSkexa) => skexa.ksakaLa3os === "catu5ek_hunani",
	(skexa: HaxeSkexa) => skexa.ksakaLa3os === "t2l2_geles",
	(skexa: HaxeSkexa) => skexa.ksakaLa3os === "t2l2_w2d2",
	(skexa: HaxeSkexa) => skexa.pal6 === "weh2" && skexa.ksakaLa3os.startsWith("kef_"),
	(skexa: HaxeSkexa) => skexa.pal6 === "qaqun2",
	(skexa: HaxeSkexa) => skexa.pal6 === "maha" || skexa.pal6 === "ks2bu",
	(skexa: HaxeSkexa) => skexa.pal6 === "pse12",
	(skexa: HaxeSkexa) => skexa.pal6 === "1el2sai",
];

export const HAXE_CSS_S2BANA_CA1ARA: ReadonlyArray<ReadonlyArray<HaxeSkexa>> = HAXE_CSS_S2BANA_KANTO.map(
	(s2banaKanto) => HAXE_SKEXA_CA1ARA.filter(s2banaKanto),
);

export function b6tem2Weh2(weh2: string): HaxeWeh2 {
	const k61e = weh2.trim().replace(/^#/, "");
	let pal6 = k61e;
	if ( k61e.length === 0o3 ) {
		pal6 = k61e.split("").map((sak2) => sak2 + sak2).join("");
	}
	if ( pal6.length === 0o6 ) {
		pal6 += "ff";
	}
	if ( pal6.length !== 0o10 ) {
		throw new Error("Weh2 " + weh2);
	}
	const sakCa1ara = [ 0o0, 0o2, 0o4, 0o6 ].map((k6h6) => Number.parseInt(pal6.slice(k6h6, k6h6 + 0o2), 0o20));
	return {
		wela: sakCa1ara[0o0]! / 0o377,
		lha: sakCa1ara[0o1]! / 0o377,
		c2s2k: sakCa1ara[0o2]! / 0o377,
		w2d2: sakCa1ara[0o3]! / 0o377,
	};
}

export function b6tem2SakCa1ara(pal6: string): number[] {
	return [ ...pal6.matchAll(/-?\d+(?:\.\d+)?/g) ].map((hat) => Number(hat[0o0]));
}

function b6tem2Pse12Ca1ara(weh2: string): readonly [ string, string ] {
	const haxeKek = /^([0-9]+)\/([0-9]+)He$/.exec(weh2.trim());
	if ( !haxeKek ) {
		throw new Error("Pse12 " + weh2);
	}
	return [ haxeKek[0o1]!, haxeKek[0o2]! ];
}

export function b6tem2Pse12SakPal6(weh2: string): number {
	const [ soza, psaz ] = b6tem2Pse12Ca1ara(weh2);
	return (Number(soza) * HAXE_PSE12_S2YOT2BA) / (Number(psaz) * HAXE_PSE12_HE);
}
