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
	readonly "1ije": string;
	readonly catu5ekWeh2?: string;
	readonly catu5ekPal6?: string;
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
		"1ije": "16px",
	},
	{
		ksakaLa3os: "qaqun2_sost2",
		pal6: "qaqun2",
		hunani: "12px",
		"1ije": "12px",
	},
	{
		ksakaLa3os: "qaqun2_x2x2q",
		pal6: "qaqun2",
		hunani: "8px",
		"1ije": "8px",
	},
	{
		ksakaLa3os: "qaqun2_m2m2",
		pal6: "qaqun2",
		hunani: "4px",
		"1ije": "4px",
	},
	{
		ksakaLa3os: "maha",
		pal6: "maha",
		hunani: "blur(32px)",
		"1ije": "blur(32px)",
	},
	{
		ksakaLa3os: "ks2bu",
		pal6: "ks2bu",
		hunani: "linear-gradient(var(--tanek_c2c2he), var(--tanek_c2c2he)), linear-gradient(var(--t2l2_w2d2), var(--t2l2_w2d2))",
		"1ije": "linear-gradient(var(--tanek_c2c2he), var(--tanek_c2c2he)), linear-gradient(var(--t2l2_w2d2), var(--t2l2_w2d2))",
	},
	{
		ksakaLa3os: "pse12_sost2",
		pal6: "pse12",
		hunani: "1/2He",
		"1ije": "1/2He",
	},
	{
		ksakaLa3os: "pse12_puf2",
		pal6: "pse12",
		hunani: "1/1He",
		"1ije": "1/1He",
	},
	{
		ksakaLa3os: "pse12_m2m2",
		pal6: "pse12",
		hunani: "1/4He",
		"1ije": "1/4He",
	},
	{
		ksakaLa3os: "1el2sai_soza",
		pal6: "1el2sai",
		hunani: "env(safe-area-inset-top, 0px)",
		"1ije": "env(safe-area-inset-top, 0px)",
	},
	{
		ksakaLa3os: "1el2sai_psaz",
		pal6: "1el2sai",
		hunani: "env(safe-area-inset-bottom, 0px)",
		"1ije": "env(safe-area-inset-bottom, 0px)",
	},
	{
		ksakaLa3os: "1el2sai_ctamasai",
		pal6: "1el2sai",
		hunani: "env(safe-area-inset-left, 0px)",
		"1ije": "env(safe-area-inset-left, 0px)",
	},
	{
		ksakaLa3os: "1el2sai_ptamasai",
		pal6: "1el2sai",
		hunani: "env(safe-area-inset-right, 0px)",
		"1ije": "env(safe-area-inset-right, 0px)",
	},
];

export function b6tem2Qaqun2Pal6(ksakaLa3os: string): number {
	const skexa = HAXE_SKEXA_KIIN_CA1ARA.find((hat) => hat.ksakaLa3os === ksakaLa3os);
	if ( !skexa ) {
		throw new Error("Skexa " + ksakaLa3os);
	}
	return b6tem2SakCa1ara(skexa.hunani)[0o0]!;
}

export function b6tem2MahaPal6(): number {
	const skexa = HAXE_SKEXA_KIIN_CA1ARA.find((hat) => hat.ksakaLa3os === "maha");
	if ( !skexa ) {
		throw new Error("Skexa maha");
	}
	const haxeMaha = /^blur\(([0-9.]+)px\)$/.exec(skexa.hunani.trim());
	if ( !haxeMaha ) {
		throw new Error("Maha " + skexa.hunani);
	}
	return Number(haxeMaha[0o1]);
}

function b6tem2TanekWeh2(haxeGeles: string, haxeTapa: number, haxe1ije: boolean): string {
	const geles = b6tem2Weh2(haxeGeles);
	const alfa = (haxe1ije ? 0x08 : 0x10) + haxeTapa * 0x10;
	const sak = [ geles.wela, geles.lha, geles.c2s2k ].map((hat) => Math.round(hat * 0o377).toString(0o20).padStart(0o2, "0")).join("");
	return "#" + sak + alfa.toString(0o20).padStart(0o2, "0");
}

function b6tem2TanekneWeh2(haxeGeles: string, haxe1ije: boolean): string {
	const geles = b6tem2Weh2(haxeGeles);
	const alfa = haxe1ije ? 0x18 : 0x20;
	const sak = [ geles.wela, geles.lha, geles.c2s2k ].map((hat) => Math.round((0o1 - hat) * 0o377).toString(0o20).padStart(0o2, "0")).join("");
	return "#" + sak + alfa.toString(0o20).padStart(0o2, "0");
}

function b6tem2TanekCa1ara(): HaxeSkexa[] {
	const geles = HAXE_SKEXA_KIIN_CA1ARA.find((hat) => hat.ksakaLa3os === "kef_geles")!;
	const ca1ara: HaxeSkexa[] = [ "tanek_c2c2he", "tanek_sost2", "tanek_3ohe" ].map((ksakaLa3os, haxeTapa) => ({
		ksakaLa3os,
		pal6: "weh2",
		hunani: b6tem2TanekWeh2(geles.hunani, haxeTapa, false),
		"1ije": b6tem2TanekWeh2(geles["1ije"], haxeTapa, true),
	}));
	ca1ara.push({
		ksakaLa3os: "tanek_hunani",
		pal6: "weh2",
		hunani: b6tem2TanekneWeh2(geles.hunani, false),
		"1ije": b6tem2TanekneWeh2(geles["1ije"], true),
	});
	return ca1ara;
}

function b6tem2Catu5ekCa1ara(): HaxeSkexa[] {
	const haxeSefini = b6tem2Qaqun2Pal6("qaqun2_m2m2") / 0o4;
	const ca1ara: Array<[ string, string ]> = [ [ "catu5ek_1", "tanek_sost2" ], [ "catu5ek_2", "tanek_3ohe" ], [ "catu5ek_hunani", "tanek_hunani" ] ];
	return ca1ara.map(([ ksakaLa3os, catu5ekWeh2 ]) => ({
		ksakaLa3os,
		pal6: "catu5ek",
		hunani: "calc(var(--qaqun2_m2m2) / 4) solid var(--" + catu5ekWeh2 + ")",
		"1ije": "calc(var(--qaqun2_m2m2) / 4) solid var(--" + catu5ekWeh2 + ")",
		catu5ekWeh2,
		catu5ekPal6: haxeSefini + "px",
	}));
}

function b6tem2Ka5ikCa1ara(): HaxeSkexa[] {
	const ca1ara: HaxeSkexa[] = [ [ "ka5ik", "1/2 1/4" ], [ "c2q", "1/2 1/2" ] ].map(([ ksakaLa3os, hunani ]) => ({
		ksakaLa3os,
		pal6: "ka5ik",
		hunani,
		"1ije": hunani,
	}));
	return ca1ara;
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

export const HAXE_SKEXA_HAT: ReadonlyMap<string, HaxeSkexa> = new Map(
	HAXE_SKEXA_CA1ARA.map((skexa) => [ skexa.ksakaLa3os, skexa ]),
);

export function b6tem2Catu5ekWeh2(ksakaLa3os: string): string {
	const skexa = HAXE_SKEXA_HAT.get(ksakaLa3os);
	if ( !skexa ) {
		throw new Error("Skexa " + ksakaLa3os);
	}
	return skexa.catu5ekWeh2 ?? "tanek_sost2";
}

export function b6tem2Catu5ekPal6(ksakaLa3os: string): number {
	const skexa = HAXE_SKEXA_HAT.get(ksakaLa3os);
	if ( !skexa ) {
		throw new Error("Skexa " + ksakaLa3os);
	}
	return b6tem2SakCa1ara(skexa.catu5ekPal6 ?? "1px")[0o0]!;
}

const HAXE_KA5IK_KIMEXO: Readonly<Record<string, readonly [ number, number ]>> = {
	ka5ik: [ 0o3, 0o1 ],
	c2q: [ 0o6, 0o6 ],
};

export const HAXE_KA5IK_CA1ARA: ReadonlyArray<HaxeKa5ikCa1ara> = HAXE_SKEXA_CA1ARA
	.filter((skexa) => skexa.pal6 === "ka5ik")
	.map((skexa) => {
		const pal6 = b6tem2Ka5ikPal6(skexa.hunani);
		const haxeTlakak = HAXE_KA5IK_KIMEXO[skexa.ksakaLa3os] ?? HAXE_KA5IK_KIMEXO.ka5ik!;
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

export const HAXE_CSS_S2BANA_CA1ARA: ReadonlyArray<ReadonlyArray<string>> = [
	[
		"ka5ik",
		"c2q",
	],
	[
		"tanek_c2c2he",
		"tanek_sost2",
		"tanek_3ohe",
	],
	[ "tanek_hunani" ],
	[
		"catu5ek_1",
		"catu5ek_2",
	],
	[ "catu5ek_hunani" ],
	[ "t2l2_geles" ],
	[ "t2l2_w2d2" ],
	[
		"kef_geles",
		"kef_sost2",
	],
	[
		"qaqun2_puf2",
		"qaqun2_sost2",
		"qaqun2_x2x2q",
		"qaqun2_m2m2",
	],
	[
		"maha",
		"ks2bu",
	],
	[
		"pse12_sost2",
		"pse12_puf2",
		"pse12_m2m2",
	],
	[
		"1el2sai_soza",
		"1el2sai_psaz",
		"1el2sai_ctamasai",
		"1el2sai_ptamasai",
	],
];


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

export function b6tem2Pse12SakPal6(weh2: string): number {
	const haxeKek = /^([0-9]+)\/([0-9]+)He$/.exec(weh2.trim());
	if ( !haxeKek ) {
		throw new Error("Pse12 " + weh2);
	}
	return (Number(haxeKek[0o1]) * 0x100000000) / (Number(haxeKek[0o2]) * 9192631770);
}
