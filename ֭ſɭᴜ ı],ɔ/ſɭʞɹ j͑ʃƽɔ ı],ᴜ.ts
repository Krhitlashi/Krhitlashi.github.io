// ſɭɹ ſᶘɔ ʌ ſᶘꞇȝ ⟅

export type SkexaPal6 =
	| "weh2"
	| "catu5ek"
	| "iitbe"
	| "qaqun2"
	| "ch2ni"
	| "ch2niWeh2"
	| "pse12"
	| "tsel2sai";

export interface Skexa {
	readonly ksakaLa3os: string;
	readonly pal6: SkexaPal6;
	readonly hunani: string;
	readonly "tsije"?: string;
	readonly catu5ekWeh2?: string;
	readonly catu5ekPal6?: string;
	readonly vakokala?: readonly [ number, number ];
}

export interface IitbeCsara {
	readonly ksakaLa3os: string;
	readonly wela: number;
	readonly lha: number;
	readonly vakokalaWela: number;
	readonly vakokalaLha: number;
}

export const TBO_CSARA: ReadonlyArray<readonly [ string, string ]> = [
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

export interface Weh2 {
	readonly wela: number;
	readonly lha: number;
	readonly c2s2k: number;
	readonly w2d2: number;
}

export const CH2NI_PAL6 = 0o40;

export const PSE12_S2YOT2BA = 0x100000000;
export const PSE12_HE = 9192631770;

const SKEXA_KIIN_CSARA: ReadonlyArray<Skexa> = [
	{
		ksakaLa3os: "t2l2_geles",
		pal6: "weh2",
		hunani: "#000",
		"tsije": "#fff",
	},
	{
		ksakaLa3os: "t2l2_w2d2",
		pal6: "weh2",
		hunani: "#000000a0",
		"tsije": "#ffffffa0",
	},
	{
		ksakaLa3os: "kp6te_sweweh2",
		pal6: "weh2",
		hunani: "#fff",
		"tsije": "#000",
	},
	{
		ksakaLa3os: "kp6te_sost2",
		pal6: "weh2",
		hunani: "#c8c8c8",
		"tsije": "#484848",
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
		ksakaLa3os: "ch2ni",
		pal6: "ch2ni",
		hunani: "blur(" + CH2NI_PAL6 + "px)",
	},
	{
		ksakaLa3os: "ch2ni_weh2",
		pal6: "ch2niWeh2",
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
		ksakaLa3os: "tsel2sai_soza",
		pal6: "tsel2sai",
		hunani: "env(safe-area-inset-top, 0px)",
	},
	{
		ksakaLa3os: "tsel2sai_psaz",
		pal6: "tsel2sai",
		hunani: "env(safe-area-inset-bottom, 0px)",
	},
	{
		ksakaLa3os: "tsel2sai_ctamasai",
		pal6: "tsel2sai",
		hunani: "env(safe-area-inset-left, 0px)",
	},
	{
		ksakaLa3os: "tsel2sai_ptamasai",
		pal6: "tsel2sai",
		hunani: "env(safe-area-inset-right, 0px)",
	},
];

const SKEXA_KIIN_HAT: ReadonlyMap<string, Skexa> = new Map(
	SKEXA_KIIN_CSARA.map((skexa) => [ skexa.ksakaLa3os, skexa ]),
);
const SKEXA_HAT_SII: Map<string, Skexa> = new Map(SKEXA_KIIN_HAT);

export function b6tem2Skexa1ije(skexa: Skexa): string {
	return skexa["tsije"] ?? skexa.hunani;
}

export function b6tem2Skexa(ksakaLa3os: string): Skexa {
	const skexa = SKEXA_HAT_SII.get(ksakaLa3os);
	if ( !skexa ) {
		throw new Error("Skexa " + ksakaLa3os);
	}
	return skexa;
}

export function b6tem2Qaqun2Pal6(ksakaLa3os: string): number {
	return b6tem2SakCsara(b6tem2Skexa(ksakaLa3os).hunani)[0o0]!;
}

export function b6tem2Ch2niPal6(): number {
	return CH2NI_PAL6;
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

function b6tem2TanekWeh2(weh2: string, n2k: number, tsije: boolean): string {
	const geles = b6tem2Weh2(weh2);
	const w2d2 = tsije ? Math.max(0x08, n2k * 0x10) : 0x10 + n2k * 0x10;
	const sak = [ geles.wela, geles.lha, geles.c2s2k ].map((hat) => b6tem2K61e8(b6tem2Sak8(hat))).join("");
	return "#" + sak + b6tem2K61e8(w2d2);
}

function b6tem2TanekCsara(): Skexa[] {
	const geles = SKEXA_KIIN_HAT.get("kp6te_sweweh2")!;
	const csara: Skexa[] = [ "tanek_c2c2he", "tanek_sost2", "tanek_3ohe" ].map((ksakaLa3os, n2k) => ({
		ksakaLa3os,
		pal6: "weh2",
		hunani: b6tem2TanekWeh2(geles.hunani, n2k, false),
		"tsije": b6tem2TanekWeh2(b6tem2Skexa1ije(geles), n2k, true),
	}));
	csara.push({
		ksakaLa3os: "netanek",
		pal6: "weh2",
		hunani: b6tem2TanekWeh2(b6tem2Skexa1ije(geles), 0o1, true),
		"tsije": b6tem2TanekWeh2(geles.hunani, 0o1, false),
	});
	return csara;
}

function b6tem2Catu5ekCsara(): Skexa[] {
	const kek = 0o4;
	const sefini = b6tem2Qaqun2Pal6("qaqun2_m2m2") / kek;
	const csara: Array<[ string, string ]> = [ [ "catu5ek_xaqa", "tanek_sost2" ], [ "catu5ek_p2sa", "tanek_3ohe" ], [ "catu5ek_netanek", "netanek" ], [ "catu5ek_w2d2", "t2l2_w2d2" ] ];
	return csara.map(([ ksakaLa3os, catu5ekWeh2 ]) => {
		const hunani = "calc(var(--qaqun2_m2m2) / " + kek + ") solid var(--" + catu5ekWeh2 + ")";
		return {
			ksakaLa3os,
			pal6: "catu5ek",
			hunani,
			"tsije": hunani,
			catu5ekWeh2,
			catu5ekPal6: sefini + "px",
		};
	});
}

function b6tem2IitbeCsara(): Skexa[] {
	const csara: Array<[ string, string, readonly [ number, number ] ]> = [
		[ "iitbe", "1/2 1/4", [ 0o3, 0o1 ] ],
		[ "iitbe_c2q", "1/2 1/2", [ 0o6, 0o6 ] ],
		[ "sukf2qu_thala", "1/2 1/2", [ 0o3, 0o3 ] ],
		[ "iitbe_flak", "1/2 3/8", [ 0o34 / 0o10, 0o14 / 0o10 ] ],
	];
	return csara.map(([ ksakaLa3os, hunani, vakokala ]) => ({
		ksakaLa3os,
		pal6: "iitbe",
		hunani,
		vakokala,
	}));
}

export function b6tem2IitbePal6(hunani: string): number[] {
	return hunani.trim().split(/\s+/).map((hat) => {
		const sak = hat.split("/");
		return sak.length === 0o2 ? Number(sak[0o0]) / Number(sak[0o1]) : Number(hat);
	});
}

export const SKEXA_CSARA: ReadonlyArray<Skexa> = [
	...SKEXA_KIIN_CSARA,
	...b6tem2TanekCsara(),
	...b6tem2Catu5ekCsara(),
	...b6tem2IitbeCsara(),
];

for ( const skexa of SKEXA_CSARA ) {
	SKEXA_HAT_SII.set(skexa.ksakaLa3os, skexa);
}

export const SKEXA_HAT: ReadonlyMap<string, Skexa> = SKEXA_HAT_SII;

export function b6tem2SkexaHunani(skexa: Skexa, tsijesai: boolean): string {
	return tsijesai ? b6tem2Skexa1ije(skexa) : skexa.hunani;
}

export function b6tem2SkexaCsara(pal6: SkexaPal6, k2fe: (skexa: Skexa) => string): string[] {
	return SKEXA_CSARA.filter((skexa) => skexa.pal6 === pal6).map(k2fe);
}

export function b6tem2Catu5ekWeh2(ksakaLa3os: string): string {
	return b6tem2Skexa(ksakaLa3os).catu5ekWeh2 ?? "tanek_sost2";
}

export function b6tem2Catu5ekPal6(ksakaLa3os: string): number {
	return b6tem2SakCsara(b6tem2Skexa(ksakaLa3os).catu5ekPal6 ?? "1px")[0o0]!;
}

export const IITBE_CSARA: ReadonlyArray<IitbeCsara> = SKEXA_CSARA
	.filter((skexa) => skexa.pal6 === "iitbe")
	.map((skexa) => {
		const pal6 = b6tem2IitbePal6(skexa.hunani);
		const tlakak = skexa.vakokala!;
		return {
			ksakaLa3os: skexa.ksakaLa3os,
			wela: pal6[0o0]!,
			lha: pal6.length > 0o1 ? pal6[0o1]! : pal6[0o0]!,
			vakokalaWela: tlakak[0o0],
			vakokalaLha: tlakak[0o1],
		};
	});

export const IITBE_HAT: ReadonlyMap<string, IitbeCsara> = new Map(
	IITBE_CSARA.map((hat) => [ hat.ksakaLa3os, hat ]),
);

const CSS_S2BANA_KANTO: ReadonlyArray<(skexa: Skexa) => boolean> = [
	(skexa: Skexa) => skexa.pal6 === "iitbe",
	(skexa: Skexa) => skexa.pal6 === "weh2" && skexa.ksakaLa3os.startsWith("tanek_") && skexa.ksakaLa3os !== "netanek",
	(skexa: Skexa) => skexa.ksakaLa3os === "netanek",
	(skexa: Skexa) => skexa.pal6 === "catu5ek" && skexa.ksakaLa3os !== "catu5ek_netanek",
	(skexa: Skexa) => skexa.ksakaLa3os === "catu5ek_netanek",
	(skexa: Skexa) => skexa.ksakaLa3os === "t2l2_geles",
	(skexa: Skexa) => skexa.ksakaLa3os === "t2l2_w2d2",
	(skexa: Skexa) => skexa.pal6 === "weh2" && skexa.ksakaLa3os.startsWith("kp6te_"),
	(skexa: Skexa) => skexa.pal6 === "qaqun2",
	(skexa: Skexa) => skexa.pal6 === "ch2ni" || skexa.pal6 === "ch2niWeh2",
	(skexa: Skexa) => skexa.pal6 === "pse12",
	(skexa: Skexa) => skexa.pal6 === "tsel2sai",
];

export const CSS_S2BANA_CSARA: ReadonlyArray<ReadonlyArray<Skexa>> = CSS_S2BANA_KANTO.map(
	(s2banaKanto) => SKEXA_CSARA.filter(s2banaKanto),
);

export function b6tem2Weh2(weh2: string): Weh2 {
	const k61e = weh2.trim().replace(/^#/, "");
	let pal6 = k61e;
	if ( k61e.length === 0o3 ) {
		pal6 = k61e.split("").map((k61eKek) => k61eKek + k61eKek).join("");
	}
	if ( pal6.length === 0o6 ) {
		pal6 += "ff";
	}
	if ( pal6.length !== 0o10 ) {
		throw new Error("Weh2 " + weh2);
	}
	const sakCsara = [ 0o0, 0o2, 0o4, 0o6 ].map((k6h6) => Number.parseInt(pal6.slice(k6h6, k6h6 + 0o2), 0o20));
	return {
		wela: sakCsara[0o0]! / 0o377,
		lha: sakCsara[0o1]! / 0o377,
		c2s2k: sakCsara[0o2]! / 0o377,
		w2d2: sakCsara[0o3]! / 0o377,
	};
}

export function b6tem2SakCsara(pal6: string): number[] {
	return [ ...pal6.matchAll(/-?\d+(?:\.\d+)?/g) ].map((hat) => Number(hat[0o0]));
}

function b6tem2Pse12Csara(weh2: string): readonly [ string, string ] {
	const kek = /^([0-9]+)\/([0-9]+)He$/.exec(weh2.trim());
	if ( !kek ) {
		throw new Error("Pse12 " + weh2);
	}
	return [ kek[0o1]!, kek[0o2]! ];
}

export function b6tem2Pse12SakPal6(weh2: string): number {
	const [ soza, psaz ] = b6tem2Pse12Csara(weh2);
	return (Number(soza) * PSE12_S2YOT2BA) / (Number(psaz) * PSE12_HE);
}
