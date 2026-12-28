import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
// ⟪ ſɭʞɹ ʌ ſᶘꞇȝ ⟅ 🎨 ⟫

import {
	b6tem2Pse12SakPal6,
	b6tem2Qaqun2Pal6,
	b6tem2Skexa1ije,
	b6tem2SkexaHunani,
	HAXE_CSS_S2BANA_CA1ARA,
	HAXE_KA5IK_HAT,
	HAXE_SKEXA_HAT,
	type HaxeSkexa,
} from "../ſɭʞɹ j͑ʃƽɔ ı],ᴜ.ts";
import {
	HAXE_MAHA_S2YOT2BA,
	HAXE_QO_CA1ARA,
	HAXE_CAN2K,
	HAXE_K61E_QO,
	HAXE_QO_SOZANU_KANTO_WAK,
	HAXE_QO_SOZANU_WELA_KEK,
	HAXE_KEF_HAGA_CA1ARA,
	HAXE_KEF_HAGA_TAPU,
	kf2HaxeFlakKefKekWeh2,
	kf2HaxeQo,
	kf2HaxeQoCss,
	kf2HaxeQoK2fe,
	HAXE_K2F_S2YOT2BA,
	HAXE_KEF_PAL6,
	kf2HaxeQoPal6,
	kf2HaxeQoS2bana,
	kf2HaxeQoT2l2,
} from "../ſɭʞɹ ſ͕ɭɜ ı],ᴜ.ts";

const haxeCa12naS2bana = kf2HaxeQoS2bana(kf2HaxeQo("ca12na"));
const haxeCa12na = haxeCa12naS2bana.s2bana.join(", ");
const haxeCa12naC2x = haxeCa12naS2bana.c2x.join(", ");
const haxeCa12naC2xKek = haxeCa12naS2bana.s2bana.map((haxeS2bana) => haxeS2bana + "[aria-pressed=\"true\"]").join(", ");
const haxeCa12naC2xKekCaku1o = haxeCa12naS2bana.s2bana.map((haxeS2bana) => haxeS2bana + "[aria-pressed=\"true\"].caku1o").join(", ");
const haxeCa12naC2xKekCaku1oKek = haxeCa12naS2bana.s2bana.map((haxeS2bana) => haxeS2bana + "[aria-pressed=\"true\"].caku1o *").join(", ");

const HAXE_CSS_KSAKA_CA1ARA: ReadonlyArray<readonly [ string, string ]> = [
	[ "អិត្ភេពឺ", "ka5ik" ],
	[ "អិត្ភេ", "ka5ik" ],
	[ "អិត្ភេចិ", "ka5ik" ],
	[ "អិត្ភេមិ", "ka5ik" ],
	[ "ចិង", "c2q" ],
	[ "តានេកខេលេ", "tanek_c2c2he" ],
	[ "តានេក", "tanek_sost2" ],
	[ "តានេក២", "tanek_3ohe" ],
	[ "តានេកនេ១", "tanek_hunani" ],
	[ "សាកព៏", "catu5ek_1" ],
	[ "សាកព៏២", "catu5ek_2" ],
	[ "សាកព៏នេ១", "catu5ek_hunani" ],
	[ "អិតិល", "t2l2_geles" ],
	[ "អិតិលច្ហិ", "t2l2_w2d2" ],
	[ "ក្ព៏", "kef_geles" ],
	[ "ក្ព៏២", "kef_sost2" ],
	[ "អារេងព៏", "qaqun2_puf2" ],
	[ "អារេងចិ", "qaqun2_sost2" ],
	[ "អារេង", "qaqun2_x2x2q" ],
	[ "អារេងមិ", "qaqun2_m2m2" ],
	[ "ច្ហិនី", "maha" ],
	[ "ច្ហិវេហិ", "ks2bu" ],
	[ "ព្សេត្សិ", "pse12_sost2" ],
	[ "ព្សេត្សិព៏", "pse12_puf2" ],
	[ "ព្សេត្សិមិ", "pse12_m2m2" ],
	[ "សុហ្រា", "1el2sai_soza" ],
	[ "ព្សារ", "1el2sai_psaz" ],
	[ "ច្តាមា", "1el2sai_ctamasai" ],
	[ "ព្តាមា", "1el2sai_ptamasai" ],
];

function kf2HaxeCssSak2(skexa: HaxeSkexa): string {
	let weh2 = b6tem2SkexaHunani(skexa, false);
	const haxe1ijeWeh2 = b6tem2SkexaHunani(skexa, true);
	if ( weh2 !== haxe1ijeWeh2 ) weh2 = "light-dark(" + haxe1ijeWeh2 + ", " + weh2 + ")";
	if ( skexa.pal6 === "pse12" ) {
		weh2 = Number(b6tem2Pse12SakPal6(weh2).toFixed(0o6)) + "s";
	} else if ( skexa.pal6 === "ka5ik" ) {
		const haxeKa5ik = HAXE_KA5IK_HAT.get(skexa.ksakaLa3os);
		if ( !haxeKa5ik ) {
			throw new Error("Ka5ik " + skexa.ksakaLa3os);
		}
		const haxePuf2 = b6tem2Qaqun2Pal6("qaqun2_puf2");
		const haxeM2m2 = (haxeKek: number, haxeTlakak: number): string =>
			"min(" + Number((haxeKek * 0o144).toFixed(0o6)) + "%, " + Number((haxeTlakak * haxePuf2).toFixed(0o6)) + "px)";
		const haxeWela = haxeM2m2(haxeKa5ik.wela, haxeKa5ik.kimexoWela);
		const haxeLha = haxeM2m2(haxeKa5ik.lha, haxeKa5ik.kimexoLha);
		weh2 = haxeWela + " " + haxeLha + " " + haxeWela + " " + haxeLha;
	}
	return "\t--" + skexa.ksakaLa3os + ": " + weh2 + ";";
}

function kf2HaxeCss(skexaCa1ara: ReadonlyArray<ReadonlyArray<HaxeSkexa>>): string {
	return skexaCa1ara
		.map((s2bana) => s2bana.map((skexa) => kf2HaxeCssSak2(skexa)).join("\n"))
		.join("\n\n");
}

function kf2HaxeCssKsaka(haxeKa5ikKek: boolean): string[] {
	return HAXE_CSS_KSAKA_CA1ARA
		.filter(([ , haxeK2fe ]) => HAXE_KA5IK_HAT.has(haxeK2fe) === haxeKa5ikKek)
		.map(([ haxeKsaka, haxeK2fe ]) => "\t--" + haxeKsaka + ": " + kf2HaxeQoK2fe(haxeK2fe) + ";");
}

export function k2fHaxeCss(): string {
	return [
		kf2HaxeCssHaga(),
		"/* ſɭɹ ſᶘɔ ʌ ſᶘꞇȝ ⟅ */",
		":root {",
		"\tcolor-scheme: light dark;",
		kf2HaxeCss(HAXE_CSS_S2BANA_CA1ARA),
		"",
		...kf2HaxeCssKsaka(false),
		"}",
		":root, [style*=\"--ka5ik\"] {",
		...kf2HaxeCssKsaka(true),
		"}",
		kf2HaxeQoCss(),
		kf2HaxeCssKek(),
		kf2HaxeCssK2f(),
		kf2HaxeT2l2Css(),
		"/* ſɭʞɹ ʌ ſᶘꞇȝ ⟅ */",
	].join("\n");
}



function kf2HaxeCssHaga(): string {
	const hagaKuba = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "j͐ʃᴜ ſ͔ɭᴜ");
	const hagaK6h6Ca1ara = readdirSync(hagaKuba).filter((hagaKsaka) => hagaKsaka.endsWith(".ttf")).sort();
	const haxePuf2Ca1ara = new Set<string>([ "ɽ͑ʃ'w ſɭˬɔȝ", "ɽ͑ʃ'w ſɭˬɔȝ ɭʃᴜ }ʃɔƽ ꞁȷ̀ᴜꞇ", "ɭʃᴜ ŋᷠᴜ", "ɭʃᴜ ŋᷠᴜ ɭʃᴜ }ʃɔƽ ꞁȷ̀ᴜꞇ", "ꞁȷ̀ɹ ſɭˬꞇᴜ ſ͔ɭɹ", "ɭʃⲝ ɭʃᴜ oͮſɭᴜ" ]);
	const ca1ara: string[] = [];
	for ( const hagaK6h6 of hagaK6h6Ca1ara ) {
		const haga1a = hagaK6h6 === "ꞁȷ̀ɹ ſɭˬꞇᴜ ſ͔ɭɹ ʃɹ.ttf" ? "ꞁȷ̀ɹ ſɭˬꞇᴜ ſ͔ɭɹ" : hagaK6h6.slice(0o0, -0o4);
		ca1ara.push("@font-face {");
		ca1ara.push("\tfont-family: \"" + haga1a + "\";");
		ca1ara.push("\tfont-display: swap;");
		ca1ara.push("\tsrc: url(\"/j͐ʃᴜ ſ͔ɭᴜ/" + hagaK6h6 + "\");");
		ca1ara.push("}");
		ca1ara.push("");
		ca1ara.push("[vop2-haga=\"" + haga1a + "\"], [vop2-haga=\"" + haga1a + "\"] .cepufalxez {");
		ca1ara.push("\tfont-family: \"" + haga1a + "\";");
		if ( haxePuf2Ca1ara.has(haga1a) ) {
			ca1ara.push("\tfont-size: x-large;");
		}
		ca1ara.push("}");
	}
	return ca1ara.join("\n");
}

function kf2HaxeVem2Css(haxeKanto: string, haxeC2w2qCa1ara: ReadonlyArray<string>): string[] {
	return [ haxeC2w2qCa1ara.join(", ") + " {", "\t--haxeKanto: " + haxeKanto + ";", "}" ];
}

function kf2HaxeCssKek(): string {
	const tanek = kf2HaxeQoK2fe("tanek_sost2");
	const tanek2 = kf2HaxeQoK2fe("tanek_3ohe");
	const kef = kf2HaxeQoK2fe("kef_geles");
	const kef2 = kf2HaxeQoK2fe("kef_sost2");
	const t2l2 = kf2HaxeQoK2fe("t2l2_geles");
	const sakpo = kf2HaxeQoK2fe("catu5ek_1");
	const maha = kf2HaxeQoK2fe("maha");
	const qaqun2 = kf2HaxeQoK2fe("qaqun2_x2x2q");
	const qaqun2Sost2 = kf2HaxeQoK2fe("qaqun2_sost2");
	const qaqun2Puf2 = kf2HaxeQoK2fe("qaqun2_puf2");
	const qaqun2M2m2 = kf2HaxeQoK2fe("qaqun2_m2m2");
	const kf2HaxeSozanuKanto = (s2bana: string, soza: string, ptama: string, psaz: string, ctama: string): string[] => [
		s2bana + " {",
		"\tinset: " + [ soza, ptama, psaz, ctama ].map((haxeKanto) => haxeKanto && "var(--sozanu_" + haxeKanto + ")" || "auto").join(" ") + ";",
		"}",
	];
	const sost2Wak = String(b6tem2Qaqun2Pal6("qaqun2_puf2") * HAXE_QO_SOZANU_WELA_KEK) + "px";
	const pse12 = kf2HaxeQoK2fe("pse12_sost2");
	const pse12Puf2 = kf2HaxeQoK2fe("pse12_puf2");
	const pse12M2m2 = kf2HaxeQoK2fe("pse12_m2m2");
	const kef1ije = b6tem2Skexa1ije(HAXE_SKEXA_HAT.get("kef_geles")!);
	const t2l21ije = b6tem2Skexa1ije(HAXE_SKEXA_HAT.get("t2l2_geles")!);
	const ka5ik = kf2HaxeQoK2fe("ka5ik");
	const c2q = kf2HaxeQoK2fe("c2q");
	const sukf2quthala = kf2HaxeQoK2fe("sukf2quthala");
	const cab6tem2KekPal6 = kf2HaxeQoPal6(kf2HaxeQo("cab6tem2Kek"), "pal6S2bana");
	const haxeVem2Pal6 = "calc(" + qaqun2Puf2 + " + " + qaqun2 + " + " + qaqun2M2m2 + " / 2)";
	const haxeVem2Kef = "linear-gradient(var(--haxeKanto, to right), " + kef + " 50%, transparent 0)";
	const haxeVem2Kek = "radial-gradient(circle closest-side, " + kef + " 48%, " + t2l2 + " 52% 72%, transparent 76%), radial-gradient(circle closest-side, " + kef + " 96%, transparent), " + haxeVem2Kef;
	const ca1ara: string[] = [
		"* {",
		"\tfont-family: " + HAXE_KEF_HAGA_CA1ARA.map((haga) => "\"" + haga + "\"").join(", ") + ";",
		"\tfont-size-adjust: " + HAXE_K61E_QO.hagaKek + ";",
		"\tcolor: " + kef + ";",
		"\ttext-align: center;",
		"\tscrollbar-width: thin;",
		"}",
		"*:not(.flak:not(.flak[open])):not(body):not(ariiba):not(.sozanu) {",
		"\tgap: " + qaqun2 + ";",
		"}",
		"body {",
		"\tbackground-color: " + t2l2 + ";",
		"\tmargin: 0;",
		"\tdisplay: flex;",
		"\tflex-direction: row;",
		"\tflex-wrap: nowrap;",
		"\talign-items: center;",
		"\tjustify-content: flex-start;",
		"\tbox-sizing: border-box;",
		"\tgap: " + qaqun2 + ";",
		"\ttransition: background-color " + pse12 + " ease, color " + pse12 + " ease;",
		"}",
		"html {",
		"\tinline-size: 100%;",
		"\tblock-size: 100%;",
		"\toverflow: hidden;",
		"\tbox-sizing: border-box;",
		"}",
		"html[data-caqaxak2p2=\"portrait\"] body {",
		"\tpadding-bottom: calc(" + qaqun2Puf2 + " + var(--caqaxak2p2Qaqun2, 0px));",
		"}",
		"html[data-caqaxak2p2=\"landscape\"] body {",
		"\tpadding-left: calc(" + qaqun2Puf2 + " + var(--caqaxak2p2Qaqun2, 0px));",
		"}",
		"sak {",
		"\tdisplay: flex;",
		"\tflex: none;",
		"\talign-self: center;",
		"\tjustify-self: center;",
		"}",
		".saka3a:not(body), body.saka3a > :not(#haxeCaqaxak2p2, .sozanu) {",
		"\tanimation: saxe " + pse12 + " ease reverse forwards;",
		"}",
		".a3e3a:not(body), body.a3e3a > :not(#haxeCaqaxak2p2, .sozanu) {",
		"\tanimation: saxe " + pse12 + " ease;",
		"}",
		"@keyframes saxe {",
		"\tfrom {",
		"\t\topacity: 0.875;",
		"\t\ttransform: scale(" + HAXE_K2F_S2YOT2BA.saxe + ");",
		"\t}",
		"}",
		".kobe, [hidden], *[lang=\"aih\"] .kogawee25e {",
		"\tdisplay: none !important;",
		"}",
		haxeCa12na + " svg {",
		"\tdisplay: block;",
		"}",
		"h1, h2, h3 {",
		"\tmargin: 0;",
		"\tfont-weight: unset;",
		"}",
		"p {",
		"\tmargin: 0;",
		"}",
		".qaksaka {",
		"\twhite-space: nowrap;",
		"\toverflow: hidden;",
		"\ttext-overflow: ellipsis;",
		"}",
		".cepufal {",
		"\tmin-block-size: 100%;",
		"\tblock-size: auto;",
		"\tpadding: " + qaqun2Puf2 + ";",
		"\twriting-mode: sideways-lr;",
		"\tdisplay: flex;",
		"\tflex-direction: column;",
		"\talign-items: stretch;",
		"\toverflow-inline: hidden;",
		"}",
		".cepufal:where(:not(body)) {",
		"\tblock-size: 100%;",
		"}",
		".cepufalxez:not(.kosabo span) {",
		"\tdisplay: inline-block;",
		"\twriting-mode: lr;",
		"\twhite-space: nowrap;",
		"\tline-height: " + HAXE_K61E_QO.kutsuqXez + ";",
		"}",
		".aih {",
		"\twriting-mode: sideways-lr;",
		"\talign-self: center;",
		"}",
		"html[dir=\"rtl\"] .cepufalxez {",
		"\tdirection: ltr;",
		"\ttransform: scaleX(-1);",
		"}",
		"html:not([lang=\"aih\"]) :is(.haxeSax2zN2tanuKef, #haxeSax2zX2pa) {",
		"\tunicode-bidi: plaintext;",
		"}",
		"html:not([lang=\"aih\"]) :is(.kz2subanani, #haxeSax2zX2pa) .cepufalxez {",
		"\tdisplay: inline;",
		"\twriting-mode: inherit;",
		"\tdirection: inherit;",
		"}",
		"p:has(> .cepufalxez), h1:has(> .cepufalxez), h2:has(> .cepufalxez), h3:has(> .cepufalxez) {",
		"\tdisplay: flex;",
		"\talign-items: flex-start;",
		"\tjustify-content: center;",
		"\tflex-wrap: wrap;",
		"}",
		".tapufal {",
		"\tflex-direction: column;",
		"\talign-items: stretch;",
		"\tpadding: " + qaqun2Puf2 + ";",
		"\twriting-mode: horizontal-tb;",
		"}",
		".tapufal *:not(.powukcax2l *):not(.falkefucak2ba):not(.aih *):not([vop2-haga] *):not([lang=\"aih\"], [lang=\"aih\"] *) {",
		"\tfont-family: " + HAXE_KEF_HAGA_TAPU + ";",
		"}",
		"h1, .saxesukef, .ksakaxaqa {",
		"\tpadding: " + qaqun2 + ";",
		"\tfont-size-adjust: " + HAXE_K61E_QO.hagaKekTapu + ";",
		"}",
		"h1, h1:is(*, .saxesukef) .cepufalxez {",
		"\tline-height: " + HAXE_K61E_QO.kutsuqRawa + " !important;",
		"}",
		".ksakap2sa {",
		"\tpadding: " + qaqun2 + ";",
		"\tmargin-inline: 0;",
		"\talign-self: center;",
		"\tfont-size-adjust: " + HAXE_K61E_QO.hagaKekP2sa + ";",
		"}",
		"h1 .cepufalxez, .saxesukef .cepufalxez, .ksakaxaqa .cepufalxez {",
		"\tfont-size-adjust: " + HAXE_K61E_QO.hagaKekTapu + ";",
		"\tline-height: " + HAXE_K61E_QO.kutsuqS2yot2ba + " !important;",
		"}",
		".ksakap2sa .cepufalxez {",
		"\tfont-size-adjust: " + HAXE_K61E_QO.hagaKekP2sa + ";",
		"}",
		".ksakat2xa {",
		"\tpadding: " + qaqun2 + ";",
		"\tmargin-inline: 0;",
		"\talign-self: center;",
		"\tfont-size-adjust: " + HAXE_K61E_QO.hagaKekT2xa + ";",
		"\tline-height: " + HAXE_K61E_QO.kutsuqT2xa + ";",
		"}",
		".ksakap2sa .cepufalxez, .ksakat2xa .cepufalxez {",
		"\talign-self: center;",
		"\tline-height: " + HAXE_K61E_QO.kutsuqT2xa + " !important;",
		"}",
		".ksakat2xa .cepufalxez {",
		"\tfont-size-adjust: " + HAXE_K61E_QO.hagaKekT2xa + ";",
		"}",
		".kefhuruq {",
		"\tmargin-inline: 0;",
		"\ttext-align: left;",
		"\talign-self: center;",
		"\tfont-style: italic;",
		"}",
		haxeCa12na + " {",
		"\ttext-decoration: none;",
		"\tdisplay: flex;",
		"\talign-items: center;",
		"\tjustify-content: center;",
		"\tfont-size: inherit;",
		"\tfont-weight: inherit;",
		"\tcursor: pointer;",
		"\ttouch-action: manipulation;",
		"\ttransition: background-color " + pse12M2m2 + " ease, border-radius " + pse12M2m2 + " ease, transform " + pse12M2m2 + " ease;",
		"}",
		"a {",
		"\tblock-size: calc(" + qaqun2Puf2 + " * 2);",
		"}",
		"ca12na::before, ca12na::after {",
		"\tcontent: \"\";",
		"\tflex-grow: 1;",
		"}",
		"ca12na:has(> p)::before, ca12na:has(> p)::after {",
		"\tcontent: none;",
		"}",
		"ca12na > button {",
		"\tflex: 0 0 auto;",
		"\torder: 1;",
		"}",
		haxeCa12naC2x + " {",
		"\ttransform: scale(" + HAXE_K2F_S2YOT2BA.ca12na + ");",
		"}",
		haxeCa12naC2xKek + " {",
		"\tbackground-color: " + tanek2 + ";",
		"\tborder-radius: " + c2q + ";",
		"}",
		haxeCa12naC2xKekCaku1o + " {",
		"\tbackground-color: " + kef + ";",
		"}",
		haxeCa12naC2xKekCaku1oKek + " {",
		"\tcolor: " + t2l2 + ";",
		"}",
		HAXE_SOZANU_S2BANA + " {",
		"\tbackground: " + kf2HaxeQoK2fe("ks2bu") + ";",
		"\t-webkit-backdrop-filter: " + maha + ";",
		"\tbackdrop-filter: " + maha + ";",
		"}",
		":is(button, ca12na).n2tase:is(:hover, [aria-pressed=\"true\"]):not(:has(> button:hover)) {",
		"\t--n2taseWeh2: " + tanek + ";",
		"\tbackground: linear-gradient(" + tanek + ", " + tanek + "), " + kf2HaxeQoK2fe("ks2bu") + ";",
		"}",
		".tahak2f p {",
		"\tinline-size: 100%;",
		"\tdisplay: flex;",
		"\talign-content: center;",
		"\tjustify-content: center;",
		"}",
		"*[disabled], *[aria-disabled=\"true\"] {",
		"\topacity: 0.5;",
		"\tpointer-events: none;",
		"}",
		".cakaxa {",
		"\tposition: relative;",
		"\talign-self: stretch;",
		"\tjustify-content: safe center;",
		"\tflex-wrap: nowrap;",
		"\tmin-inline-size: 0;",
		"\tbox-sizing: border-box;",
		"\toverflow: auto;",
		"\toverscroll-behavior-inline: contain;",
		"}",
		".cakaxa > * {",
		"\tflex-shrink: 0;",
		"}",
		".sozanu {",
		"\tflex-wrap: nowrap;",
		"\tscale: 0;",
		"\topacity: 0;",
		"\tvisibility: hidden;",
		"\tpointer-events: none;",
		"\tbox-sizing: border-box;",
		...[ "soza", "ptamasai", "psaz", "ctamasai" ].map((haxeKanto) => "\t--sozanu_" + haxeKanto.replace("sai", "") + ": calc(" + qaqun2Puf2 + " + var(--1el2sai_" + haxeKanto + ", 0px));"),
		"\tmax-width: calc(100% - var(--sozanu_ctama) - var(--sozanu_ptama));",
		"\tmax-height: calc(100% - var(--sozanu_soza) - var(--sozanu_psaz));",
		"\toverflow: auto;",
		"\toverscroll-behavior: contain;",
		"\tscrollbar-width: none;",
		"\tz-index: 9;",
		"\tposition: fixed;",
		"\ttransition: scale " + pse12 + " ease, opacity " + pse12 + " ease, visibility " + pse12 + " ease;",
		"}",
		".er2ha {",
		"\tinset: " + qaqun2Puf2 + ";",
		"}",
		".scace {",
		"\tinset-inline-start: " + qaqun2Puf2 + ";",
		"\tinset-block: " + qaqun2Puf2 + ";",
		"\toverflow: auto;",
		"}",
		"@media (orientation: portrait) {",
		"\t.sozanu {",
		"\t\t--sozanu_psaz: calc(" + qaqun2Puf2 + " * 2 + var(--1el2sai_psaz, 0px) + var(--caqaxak2p2Lha, 0px));",
		"\t}",
		"}",
		"@media (orientation: landscape) {",
		"\t.sozanu {",
		"\t\t--sozanu_ctama: calc(" + qaqun2Puf2 + " * 2 + var(--1el2sai_ctamasai, 0px) + var(--caqaxak2p2Wela, 0px));",
		"\t}",
		"}",
		...kf2HaxeSozanuKanto(".soza, .rsoza", "soza", "ptama", "", "ctama"),
		...kf2HaxeSozanuKanto(".psaz, .rpsaz", "", "ptama", "psaz", "ctama"),
		...kf2HaxeSozanuKanto(".ctama, .rctama, html[dir=\"rtl\"] .ptama", "soza", "", "psaz", "ctama"),
		...kf2HaxeSozanuKanto(".ptama, .rptama, html[dir=\"rtl\"] .ctama", "soza", "ptama", "psaz", ""),
		"html[data-c2w2q=\"horizontal-bt\"] :is(thala:not(.haxeSax2zN2tanu), .flak, .c2h2flak) {",
		"\tflex-direction: column-reverse;",
		"}",
		"[data-siraq] {",
		"\tdisplay: flex;",
		"\tgap: " + qaqun2 + ";",
		"\tmin-inline-size: 0;",
		"\toverflow: auto;",
		"\tscrollbar-width: none;",
		"}",
		"[data-siraq] > button {",
		"\tflex: none;",
		"\tinline-size: auto;",
		"}",
		"[data-siraq-kanto] {",
		"\tposition: relative;",
		"\tborder-color: transparent !important;",
		"}",
		"[data-siraq-kanto]::after {",
		"\tcontent: \"\";",
		"\tposition: absolute;",
		"\tinset: var(--siraqKanto);",
		"\tbox-sizing: border-box;",
		"\tborder: " + sakpo + ";",
		"\tborder-radius: var(--siraqKa5ik);",
		"\tpointer-events: none;",
		"}",
		"table[data-siraq-kanto] {",
		"\tborder-width: 0;",
		"\tpadding: calc(" + qaqun2M2m2 + " / 4);",
		"}",
		"table[data-siraq-kanto]::after {",
		"\tmargin: calc(" + qaqun2M2m2 + " / 4);",
		"}",
		".sozanu > button {",
		"\tpadding-inline-start: " + qaqun2 + ";",
		"\tpadding-inline-end: " + qaqun2 + ";",
		"\tpadding-block-start: " + qaqun2 + ";",
		"\tpadding-block-end: " + qaqun2 + ";",
		"}",
		".sozanu button {",
		"\tblock-size: auto;",
		"\tmin-block-size: calc(" + qaqun2Puf2 + " * " + HAXE_QO_SOZANU_KANTO_WAK + " + " + qaqun2 + ");",
		"\tmax-inline-size: 100%;",
		"\tflex-wrap: wrap;",
		"}",
		".sozanu ksaka button {",
		"\tinline-size: auto;",
		"}",
		".sozanu p {",
		"\tflex-wrap: wrap;",
		"}",
		".er2ha thala {",
		"\tblock-size: 100%;",
		"}",
		".a3e {",
		"\tscale: 1;",
		"\topacity: 1;",
		"\tvisibility: visible;",
		"\tpointer-events: auto;",
		"}",
		".sozanu.haxeSozanu {",
		"\tinset: var(--sozanu_soza) var(--sozanu_ptama) var(--sozanu_psaz) var(--sozanu_ctama);",
		"\tmargin: auto;",
		"\twidth: fit-content;",
		"\theight: fit-content;",
		"}",
		".sozanu.haxeSozanu button[aria-selected=\"true\"] {",
		"\tbackground-color: " + tanek2 + ";",
		"\tborder-radius: " + c2q + ";",
		"}",
		"@media (orientation: portrait) and (max-width: " + sost2Wak + ") {",
		"\t.sozanu.haxeSozanu {",
		"\t\ttop: auto;",
		"\t\tmargin: 0;",
		"\t\twidth: auto;",
		"\t}",
		"}",
		"@media (orientation: landscape) and (max-height: " + sost2Wak + ") {",
		"\t.sozanu.haxeSozanu {",
		"\t\tright: auto;",
		"\t\tmargin: 0;",
		"\t\theight: auto;",
		"\t}",
		"}",
		"maxema.kp6teQatahaq {",
		"\talign-content: start;",
		"\tgap: " + qaqun2 + ";",
		"\tgrid-template-columns: repeat(auto-fill, minmax(120px, 1fr));",
		"\tblock-size: auto;",
		"\tdisplay: grid;",
		"\toverflow: visible;",
		"}",
		".kp6teThala {",
		"\tcursor: pointer;",
		"\ttransition: background-color " + pse12Puf2 + " ease, border-color " + pse12Puf2 + " ease;",
		"}",
		".kp6teThala:hover {",
		"\tbackground-color: " + tanek2 + ";",
		"\tborder-color: " + tanek2 + ";",
		"}",
		".kp6teThala:hover > ciihii {",
		"\tbackground-color: " + tanek2 + ";",
		"}",
		".kp6teThala.sukf2quthala {",
		"\tborder-color: " + tanek + ";",
		"}",
		".kp6teThala > .vn:empty, .kp6teThala > ciihii:empty {",
		"\tdisplay: none;",
		"}",
		"ciihii {",
		"\tbox-sizing: border-box;",
		"\tdisplay: flex;",
		"\tflex-direction: column;",
		"\talign-items: stretch;",
		"\talign-self: stretch;",
		"\tbackground-color: " + kf2HaxeQoK2fe("tanek_c2c2he") + ";",
		"\tborder: " + sakpo + ";",
		"\tborder-radius: " + ka5ik + ";",
		"\tpadding: " + qaqun2 + ";",
		"}",
		".kp6teThala > ciihii {",
		"\ttransition: background-color " + pse12Puf2 + " ease;",
		"}",
		".kp6teThala.sukf2quthala > ciihii {",
		"\tbackground-color: " + tanek2 + ";",
		"}",
		".kp6teQatahaq > .kp6teThala > ciihii > span {",
		"\tblock-size: calc(" + qaqun2Puf2 + " * 4);",
		"\tinline-size: 100%;",
		"\tcolor: " + kef + ";",
		"\tplace-items: center;",
		"\tfont-size: " + HAXE_KEF_PAL6.kp6te + "px;",
		"\tline-height: 1;",
		"\tdisplay: grid;",
		"}",
		".sukf2quthala :is(" + HAXE_SUKF2QUTHALA_KEK_S2BANA.join(", ") + ") {",
		"\tborder-radius: " + sukf2quthala + ";",
		"}",
		"maxema {",
		"\tinline-size: 100%;",
		"\tblock-size: 100%;",
		"\tdisplay: flex;",
		"\tflex-direction: column;",
		"\toverflow: auto;",
		"\ttransition: background-color " + pse12 + " ease, color " + pse12 + " ease;",
		"}",
		"ksaka {",
		"\tjustify-content: center;",
		"}",
		"ca12na > p {",
		"\tflex: 1 1 0;",
		"}",
		"ca12na > p, ksaka p {",
		"\tinline-size: auto;",
		"\tmin-inline-size: 0;",
		"\talign-content: center;",
		"}",
		"ksaka button {",
		"\tflex: 0 0 auto;",
		"\tinline-size: auto;",
		"\tmin-inline-size: calc(" + qaqun2Puf2 + " * 2);",
		"\tblock-size: auto;",
		"}",
		".flak {",
		"\tbox-sizing: border-box;",
		"\tmin-inline-size: calc(" + qaqun2Puf2 + " * 2);",
		"\tmin-block-size: calc(" + qaqun2Puf2 + " * 2);",
		"\talign-self: stretch;",
		"}",
		".flak::details-content {",
		"\tdisplay: contents;",
		"}",
		".flak > summary {",
		"\tbox-sizing: border-box;",
		"\tborder: calc(" + qaqun2M2m2 + " / 2) solid " + kf2HaxeQoK2fe(kf2HaxeFlakKefKekWeh2(false)) + ";",
		"\tborder-radius: " + ka5ik + ";",
		"\tpadding: " + qaqun2Sost2 + ";",
		"\tmin-block-size: calc(" + qaqun2Puf2 + " * 3);",
		"}",
		".flak:hover > summary, .flak[open] > summary {",
		"\tborder-color: " + kf2HaxeQoK2fe(kf2HaxeFlakKefKekWeh2(true)) + ";",
		"}",
		".c2h2flak {",
		"\tbox-sizing: border-box;",
		"\tinline-size: 100%;",
		"\tmax-block-size: 0;",
		"\tmargin-block-start: calc(" + qaqun2 + " * -1);",
		"\tdisplay: flex;",
		"\tflex-direction: column;",
		"\topacity: 0;",
		"\tvisibility: hidden;",
		"\ttransition: max-block-size " + pse12 + " ease, padding-block " + pse12 + " ease, margin-block-start " + pse12 + " ease, opacity " + pse12 + " ease, visibility " + pse12 + " ease;",
		"}",
		".flak:not([open]) > .c2h2flak {",
		"\tborder-block-width: 0;",
		"\tpadding-block: 0;",
		"}",
		".flak[open] > .c2h2flak {",
		"\tmax-block-size: 4096px;",
		"\tmargin-block-start: 0;",
		"\topacity: 1;",
		"\tvisibility: visible;",
		"}",
		"summary {",
		"\tblock-size: 100%;",
		"\tinline-size: 100%;",
		"\tlist-style: none;",
		"\tdisplay: flex;",
		"\talign-items: center;",
		"\tjustify-content: center;",
		"\tcursor: pointer;",
		"\ttransition: transform " + pse12 + " ease;",
		"}",
		"summary:active {",
		"\ttransform: scale(" + HAXE_K2F_S2YOT2BA.flak + ");",
		"}",
		".c2w2qkuba {",
		"\tflex-flow: row wrap;",
		"\tinline-size: 100%;",
		"\tbox-sizing: border-box;",
		"\tjustify-content: center;",
		"}",
		".c2w2qkuba img, .c2w2qkuba iframe {",
		"\tflex: 0 0 auto;",
		"\tdisplay: inline-block;",
		"\tscroll-snap-align: center;",
		"}",
		"sabosuc2w2q {",
		"\tinline-size: 100%;",
		"\tdisplay: flex;",
		"\tflex-flow: row wrap;",
		"\talign-items: center;",
		"\tjustify-content: center;",
		"}",
		".c2w2qkuba label {",
		"\tdisplay: flex;",
		"\tflex: 1 1 0;",
		"\tmin-inline-size: 0;",
		"\talign-items: center;",
		"\tjustify-content: center;",
		"\tgap: " + qaqun2M2m2 + ";",
		"}",
		".qox2n2kucaxema {",
		"\tdisplay: grid;",
		"\tgrid-template-columns: repeat(4, 1fr);",
		"}",
		"ariiba {",
		"\tdisplay: flex;",
		"\tflex-direction: column;",
		"\tflex-wrap: nowrap;",
		"\tgap: " + qaqun2Sost2 + ";",
		"}",
		"textarea, p[contenteditable=\"plaintext-only\"] {",
		"\tbackground-color: " + tanek + ";",
		"\tborder-radius: " + ka5ik + ";",
		"\tborder: " + sakpo + ";",
		"\tpadding: " + qaqun2Puf2 + ";",
		"\talign-self: stretch;",
		"}",
		"p[contenteditable=\"plaintext-only\"]:empty::before {",
		"\tcolor: " + kef2 + ";",
		"\tcontent: attr(aria-label);",
		"}",
		"[lang=\"aih\"] .kz2subanani {",
		"\tdisplay: flex;",
		"}",
		".kz2subanani, .kz2subanani .cepufalxez {",
		"\tcolor: " + kef2 + ";",
		"\tpointer-events: none;",
		"}",
		".kek {",
		"\tdisplay: inline-block;",
		"\tpadding: " + qaqun2 + ";",
		"\tborder-radius: " + ka5ik + ";",
		"}",
		"thala.thalaLaqazi {",
		"\tposition: fixed;",
		"\tz-index: 3;",
		"\tinset-inline-start: calc(" + qaqun2Puf2 + " + var(--1el2sai_ctamasai));",
		"\tinset-block-end: calc(" + qaqun2Puf2 + " + var(--1el2sai_psaz));",
		"\tinline-size: min(304px, calc(100% - 92px));",
		"\tmax-block-size: 44%;",
		"\toverflow-y: auto;",
		"\tpadding: " + qaqun2Puf2 + ";",
		"\ttransform: translateY(24px);",
		"\topacity: 0;",
		"\tpointer-events: none;",
		"\ttransition: transform " + pse12Puf2 + " ease, opacity " + pse12Puf2 + " ease;",
		"}",
		"thala.thalaLaqazi.laqazi {",
		"\ttransform: none;",
		"\topacity: 1;",
		"\tpointer-events: auto;",
		"}",
		"input, select, textarea {",
		"\tfont-size: inherit;",
		"}",
		"cat2ba {",
		"\tbox-sizing: border-box;",
		"\tmin-block-size: 3.625em;",
		"\tmin-inline-size: min(100%, calc(" + qaqun2Puf2 + " * 8));",
		"\toverflow-wrap: anywhere;",
		"}",
		"cat2ba:focus {",
		"\tdisplay: block;",
		"\talign-content: center;",
		"\ttext-align: center;",
		"}",
		"cat2ba[contenteditable=\"plaintext-only\"]:focus, input:focus, p[contenteditable=\"plaintext-only\"]:focus {",
		"\toutline: none;",
		"}",
		".falkefucak2ba {",
		"\tposition: sticky;",
		"\tbottom: 0;",
		"}",
		"input[type=\"file\"] {",
		"\tbackground-color: " + tanek + ";",
		"\tborder-radius: " + ka5ik + ";",
		"\tborder: " + sakpo + ";",
		"\tpadding: " + qaqun2 + ";",
		"}",
		"input[type=\"file\"]::file-selector-button {",
		"\tmargin-inline-end: " + qaqun2Sost2 + ";",
		"\tbackground-color: " + tanek + ";",
		"\tborder-radius: " + ka5ik + ";",
		"\tborder: " + sakpo + ";",
		"\tpadding: " + qaqun2Sost2 + ";",
		"\tcolor: " + kef + ";",
		"\tfont-weight: bold;",
		"\ttransition: background-color " + pse12 + " ease;",
		"}",
		"input[type=\"file\"]::file-selector-button:hover {",
		"\tbackground-color: " + tanek2 + ";",
		"}",
		"input[type=\"checkbox\"], input[type=\"radio\"] {",
		"\tinline-size: calc(" + qaqun2Sost2 + " * 2);",
		"\tblock-size: calc(" + qaqun2Sost2 + " * 2);",
		"\tbackground-color: " + tanek + ";",
		"\tborder-radius: " + qaqun2M2m2 + ";",
		"\tborder: " + sakpo + ";",
		"\tmargin: " + qaqun2M2m2 + ";",
		"\tpadding: 0;",
		"\tflex-shrink: 0;",
		"\ttransform: rotate(45deg);",
		"\tappearance: none;",
		"\tcursor: pointer;",
		"\ttransition: background-color " + pse12 + " ease, border-color " + pse12 + " ease;",
		"}",
		"input[type=\"checkbox\"]:before {",
		"\theight: calc(" + qaqun2M2m2 + " * 0.75);",
		"\twidth: " + qaqun2Sost2 + ";",
		"\tbackground-color: " + kef + ";",
		"\tborder-radius: " + qaqun2M2m2 + ";",
		"\tposition: absolute;",
		"\ttop: 50%;",
		"\tleft: 50%;",
		"\tcontent: \"\";",
		"\ttransition: background-color " + pse12Puf2 + " ease, transform " + pse12Puf2 + " ease;",
		"\ttransform: translate(-50%, -50%) rotate(-45deg);",
		"}",
		"input[type=\"checkbox\"]:checked, input[type=\"radio\"]:checked {",
		"\tbackground-color: " + tanek2 + ";",
		"\tborder-color: " + kef + ";",
		"}",
		"input[type=\"checkbox\"]:checked:before {",
		"\tbackground-color: " + kef + ";",
		"\ttransform: translate(-50%, -50%) rotate(45deg);",
		"}",
		"input[type=\"radio\"]:checked:before {",
		"\tbackground-color: " + kef + ";",
		"\theight: " + qaqun2 + ";",
		"\twidth: " + qaqun2 + ";",
		"\tborder-radius: calc(" + qaqun2M2m2 + " / 2);",
		"\tposition: absolute;",
		"\ttop: 50%;",
		"\tleft: 50%;",
		"\tcontent: \"\";",
		"\ttransform: translate(-50%, -50%);",
		"\ttransition: background-color " + pse12Puf2 + " ease, transform " + pse12Puf2 + " ease;",
		"}",
		"label {",
		"\tdisplay: flex;",
		"\talign-self: center;",
		"\talign-items: center;",
		"}",
		"input[type=\"range\"] {",
		"\tappearance: none;",
		"\tbox-sizing: border-box;",
		"\tcursor: pointer;",
		"\tmargin: 0;",
		"\tblock-size: " + haxeVem2Pal6 + ";",
		"}",
		...kf2HaxeVem2Css("to left", [ "html[dir=\"rtl\"]", "html[dir=\"rtl\"] .tapufal" ]),
		...kf2HaxeVem2Css("to bottom", [ "vertical-rl", "vertical-lr", "sideways-rl" ].map((haxeC2w2q) => "html:not([dir=\"rtl\"])[data-c2w2q=\"" + haxeC2w2q + "\"]").concat("html[dir=\"rtl\"][data-c2w2q=\"sideways-lr\"]")),
		...kf2HaxeVem2Css("to top", [ "vertical-rl", "vertical-lr", "sideways-rl" ].map((haxeC2w2q) => "html[dir=\"rtl\"][data-c2w2q=\"" + haxeC2w2q + "\"]").concat("html:not([dir=\"rtl\"])[data-c2w2q=\"sideways-lr\"]", "html:not([data-c2w2q]) .cepufal")),
		...kf2HaxeVem2Css("to right", [ "html:not([dir=\"rtl\"]) .tapufal" ]),
		"input[type=\"range\"]::-webkit-slider-runnable-track {",
		"\tblock-size: " + qaqun2Puf2 + ";",
		"\tborder-radius: " + c2q + ";",
		"\toverflow: clip;",
		"}",
		...[ "::-webkit-slider-thumb", "::-moz-range-thumb" ].flatMap((haxeKek) => [
			"input[type=\"range\"]" + haxeKek + " {",
			"\tappearance: none;",
			"\tinline-size: " + qaqun2Puf2 + ";",
			"\tblock-size: " + qaqun2Puf2 + ";",
			"\tborder: none;",
			"\tborder-radius: 0;",
			"\tbackground: " + haxeVem2Kek + ";",
			"\tbackground-position: center;",
			"\tbackground-size: 100% 100%;",
			"\ttransition: background-size " + pse12 + " ease;",
			"}",
			"input[type=\"range\"]:hover" + haxeKek + " {",
			"\tbackground-size: " + HAXE_K2F_S2YOT2BA.vem2 * 0o144 + "% " + HAXE_K2F_S2YOT2BA.vem2 * 0o144 + "%, 100% 100%, 100% 100%;",
			"}",
		]),
		"input[type=\"range\"]::-webkit-slider-thumb {",
		"\tborder-image: " + haxeVem2Kef + " 1 / 100vmax / 100vmax;",
		"}",
		"input[type=\"range\"]::-moz-range-progress {",
		"\tblock-size: " + qaqun2Puf2 + ";",
		"\tborder-radius: " + c2q + ";",
		"\tbackground-color: " + kef + ";",
		"}",
		"input[type=\"color\"] {",
		"\tpadding: 0;",
		"\tdisplay: block;",
		"\tinline-size: 100%;",
		"\tblock-size: calc(" + qaqun2Puf2 + " * 2);",
		"\talign-self: stretch;",
		"\tappearance: none;",
		"}",
		"label > input[type=\"color\"] {",
		"\tflex: none;",
		"\tinline-size: calc(" + kf2HaxeQoK2fe("qaqun2_puf2") + " * 3);",
		"}",
		"input[type=\"color\"]::-webkit-color-swatch-wrapper {",
		"\tpadding: 0;",
		"}",
		"input[type=\"color\"]::-webkit-color-swatch {",
		"\tborder: none;",
		"\tborder-radius: " + ka5ik + ";",
		"}",
		"input[type=\"color\"]::-moz-color-swatch {",
		"\tborder: none;",
		"\tborder-radius: " + ka5ik + ";",
		"}",
		"cab6tem2 {",
		"\t--tem2ni: 0.625;",
		"\tappearance: none;",
		"\talign-self: stretch;",
		"}",
		"cab6tem2::before {",
		"\tcontent: \"\";",
		"\tbox-sizing: border-box;",
		"\tblock-size: calc(" + cab6tem2KekPal6 + " + " + qaqun2M2m2 + " * 2 + " + qaqun2M2m2 + " / 2);",
		"\tinline-size: calc(100% * var(--តេមិនី, var(--tem2ni)));",
		"\ttransition: inline-size " + pse12M2m2 + " ease;",
		"}",
		"table {",
		"\tinline-size: 100%;",
		"\tbackground-color: " + kf2HaxeQoK2fe("tanek_c2c2he") + ";",
		"\tborder-radius: " + ka5ik + ";",
		"\tborder: " + sakpo + ";",
		"\tborder-spacing: " + qaqun2 + ";",
		"\tmargin: 0;",
		"\ttable-layout: fixed;",
		"}",
		"td {",
		"\tbackground-color: " + tanek + ";",
		"\tborder: " + sakpo + ";",
		"}",
		"th, td {",
		"\tborder-radius: " + ka5ik + ";",
		"\tpadding: " + qaqun2 + ";",
		"\toverflow-wrap: break-word;",
		"}",
		"pre, tanek {",
		"\tdisplay: flex;",
		"\tflex-direction: column;",
		"\talign-items: center;",
		"\ttext-align: start;",
		"}",
		".xecax2l {",
		"\tdisplay: grid;",
		"\tgrid-auto-flow: column;",
		"\tjustify-content: stretch;",
		"}",
		"img, iframe, embed {",
		"\tinline-size: 100%;",
		"\tblock-size: auto;",
		"\tborder-radius: " + ka5ik + ";",
		"\tborder: " + sakpo + ";",
		"\talign-self: center;",
		"}",
		"canvas {",
		"\tborder-radius: " + ka5ik + ";",
		"\tborder: " + sakpo + ";",
		"}",
		"@media (prefers-color-scheme: light) {",
		"\t.tahaqkef {",
		"\t\tfilter: invert();",
		"\t}",
		"}",
		"@media (prefers-reduced-motion: reduce) {",
		"\t*, *::before, *::after {",
		"\t\tanimation-duration: " + HAXE_K61E_QO.ka5ikKanaq + "ms !important;",
		"\t\tanimation-iteration-count: 1 !important;",
		"\t\ttransition-duration: " + HAXE_K61E_QO.ka5ikKanaq + "ms !important;",
		"\t}",
		"}",
		"body, html body[class] {",
		"\tinline-size: 100%;",
		"\tblock-size: 100%;",
		"\tmin-inline-size: 0;",
		"\tmin-block-size: 0;",
		"\toverflow: auto;",
		"}",
		"html body > *, html body[class] > * {",
		"\tflex-shrink: 0;",
		"}",
		"@media (pointer: coarse) {",
		"\tbody, html body[class], .cakaxa {",
		"\t\tscrollbar-width: none;",
		"\t}",
		"}",
		"@media print {",
		"\t.cakaxa {",
		"\t\tdisplay: none;",
		"\t}",
		"\tthala, ciihii {",
		"\t\tmargin: 0;",
		"\t\tpadding: 0;",
		"\t}",
		"\t* {",
		"\t\tbackground-color: transparent !important;",
		"\t\tborder: none !important;",
		"\t\tcolor: " + kef1ije + " !important;",
		"\t}",
		"\tbody {",
		"\t\tbackground-color: " + t2l21ije + " !important;",
		"\t}",
		"\tp {",
		"\t\torphans: 3;",
		"\t\twidows: 3;",
		"\t}",
		"}",
		"#haxeCaqaxak2p2 {",
		"\tposition: fixed;",
		"\tz-index: 8;",
		"\tbox-sizing: border-box;",
		"\twriting-mode: horizontal-tb;",
		"\tleft: calc(" + qaqun2Puf2 + " + var(--1el2sai_ctamasai));",
		"\tbottom: calc(" + qaqun2Puf2 + " + var(--1el2sai_psaz));",
		"\tdisplay: flex;",
		"\tflex-wrap: nowrap;",
		"\tjustify-content: stretch;",
		"\talign-items: stretch;",
		"}",
		"#haxeCaqaxak2p2 > * {",
		"\tflex: 1 1 0;",
		"\tmin-inline-size: 0;",
		"\tmin-block-size: 0;",
		"\tinline-size: auto;",
		"\tblock-size: auto;",
		"\tdisplay: flex;",
		"\tflex-wrap: wrap;",
		"\talign-items: center;",
		"\tjustify-content: center;",
		"\talign-content: center;",
		"\ttext-align: center;",
		"\toverflow: hidden;",
		"\twhite-space: normal;",
		"\ttext-overflow: clip;",
		"\tfont-size: " + HAXE_KEF_PAL6.niitanu + "px;",
		"\tline-height: " + HAXE_K61E_QO.kutsuqT2xa + ";",
		"\tpadding-inline: " + qaqun2Sost2 + ";",
		"\tpadding-block: " + qaqun2Sost2 + ";",
		"\tgap: 0 0.25em;",
		"}",
		"#haxeCaqaxak2p2 > * .cepufalxez {",
		"\tflex: 0 0 auto;",
		"\tmin-inline-size: auto;",
		"\twhite-space: nowrap;",
		"\tline-height: inherit;",
		"}",
		"@media (orientation: portrait) {",
		"\t#haxeCaqaxak2p2 {",
		"\t\tright: calc(" + qaqun2Puf2 + " + var(--1el2sai_ptamasai));",
		"\t\tflex-direction: row;",
		"\t}",
		"\thtml:not([data-c2w2q^=\"horizontal\"]) #haxeCaqaxak2p2 > :has(.cepufalxez) {",
		"\t\tmax-inline-size: calc(" + HAXE_KEF_PAL6.niitanu + "px * " + HAXE_K61E_QO.kutsuqS2yot2ba + " * 2 + " + qaqun2Sost2 + " * 2);",
		"\t\tpadding-block: calc(" + kf2HaxeQoK2fe("qaqun2_x2x2q") + " / 2);",
		"\t}",
		"\thtml[data-c2w2q=\"vertical-rl\"] #haxeCaqaxak2p2 > :has(.cepufalxez) {",
		"\t\tdirection: ltr;",
		"\t}",
		"}",
		"@media (orientation: landscape) {",
		"\t#haxeCaqaxak2p2 {",
		"\t\ttop: calc(" + qaqun2Puf2 + " + var(--1el2sai_soza));",
		"\t\tflex-direction: column;",
		"\t}",
		"}",
		...[ "vertical-rl", "vertical-lr", "sideways-rl", "sideways-lr" ].flatMap((c2w2q) => [
			"html[data-c2w2q=\"" + c2w2q + "\"] #haxeCaqaxak2p2 > * {",
			"\twriting-mode: " + c2w2q + ";",
			"}",
		]),
	];
	return ca1ara.join("\n");
}

const HAXE_SUKF2QUTHALA_KEK_S2BANA: readonly string[] = [ "thala", "ciihii", ".cakaxa", ".c2w2qkuba", "table", "canvas", "img", "video", "iframe", "embed" ];
const HAXE_SOZANU_S2BANA = ".sozanu, .n2tase, .thalaLaqazi, .falkefucak2ba";

function kf2HaxeT2l2Css(): string {
	const t2l2 = kf2HaxeQoK2fe("t2l2_geles");
	const maha = kf2HaxeQoK2fe("maha");
	const ks2bu = kf2HaxeQoK2fe("ks2bu");
	const haxeN2taseWeh2 = "var(--n2taseWeh2, " + kf2HaxeQoK2fe("tanek_c2c2he") + ")";
	const haxeSozanuT2l2 = "html[data-t2l2=\"tahaq\"][data-t2l2-s2yot2ba=\"t2l2\"] :is(" + HAXE_SOZANU_S2BANA + ")";
	const haxeQo = [
		"html[data-t2l2=\"tahaq\"] {",
		"\tbackground-color: " + t2l2 + ";",
		"}",
		"html[data-t2l2=\"tahaq\"] body,",
		"html[data-t2l2=\"tahaq\"] #haxeSax2zKuba,",
		"html[data-t2l2=\"tahaq\"] #haxeSax2zQaxem2 {",
		"\tbackground-color: transparent;",
		"}",
		"html[data-t2l2=\"tahaq\"] body::before {",
		"\tcontent: \"\";",
		"\tposition: fixed;",
		"\tinset: calc(" + kf2HaxeQoK2fe("qaqun2_puf2") + " * -4);",
		"\tz-index: -1;",
		"\tpointer-events: none;",
		"\tbackground-image: var(--t2l2_ks2bu, none);",
		"\tbackground-position: center;",
		"\tbackground-size: cover;",
		"\tbackground-repeat: no-repeat;",
		"}",
		"html[data-t2l2=\"tahaq\"][data-t2l2-s2yot2ba=\"t2l2\"] body::before {",
		"\tfilter: " + maha + ";",
		"\ttransform: scale(" + HAXE_MAHA_S2YOT2BA + ");",
		"}",
		"html[data-t2l2=\"tahaq\"][data-t2l2-s2yot2ba=\"t2l2\"] body::after {",
		"\tcontent: \"\";",
		"\tposition: fixed;",
		"\tinset: 0;",
		"\tz-index: -1;",
		"\tpointer-events: none;",
		"\tbackground-image: " + ks2bu + ";",
		"}",
		haxeSozanuT2l2 + " {",
		"\tisolation: isolate;",
		"\tscale: none;",
		"\tclip-path: inset(0 round var(--ka5ik));",
		"\t-webkit-backdrop-filter: none;",
		"\tbackdrop-filter: none;",
		"\toutline: " + kf2HaxeQoK2fe("catu5ek_1") + ";",
		"\toutline-offset: calc(" + kf2HaxeQoK2fe("qaqun2_m2m2") + " / -4);",
		"}",
		"html[data-t2l2=\"tahaq\"][data-t2l2-s2yot2ba=\"t2l2\"] .sozanu {",
		"\ttransition-property: clip-path, opacity, visibility;",
		"}",
		"html[data-t2l2=\"tahaq\"][data-t2l2-s2yot2ba=\"t2l2\"] .sozanu:not(.a3e) {",
		"\tclip-path: inset(50% round var(--ka5ik));",
		"}",
		haxeSozanuT2l2 + "::before {",
		"\tcontent: \"\";",
		"\tposition: fixed;",
		"\tinset: calc(" + kf2HaxeQoK2fe("qaqun2_puf2") + " * -4);",
		"\tz-index: -1;",
		"\tpointer-events: none;",
		"\tbackground: linear-gradient(" + haxeN2taseWeh2 + ", " + haxeN2taseWeh2 + "), " + ks2bu + ", var(--t2l2_ks2bu, none) center / cover no-repeat " + t2l2 + ";",
		"\tfilter: " + maha + ";",
		"\ttransform: scale(" + HAXE_MAHA_S2YOT2BA + ");",
		"}",
	];
	const haxeTanekQo = HAXE_QO_CA1ARA.filter((qo) => kf2HaxeQoT2l2(qo));
	const haxeS2banaHat = new Set<string>();
	for ( const qo of haxeTanekQo ) {
		for ( const haxeS2bana of kf2HaxeQoS2bana(qo).s2bana ) {
			haxeS2banaHat.add(haxeS2bana);
		}
	}
	const haxeMahaKekS2bana = ":not(" + HAXE_SOZANU_S2BANA + "):not(:is(" + Array.from(haxeS2banaHat).join(", ") + ") *)";
	const haxeMahaS2banaHat = new Set<string>();
	const kf2HaxeMahaS2bana = (haxeS2bana: string, haxeWeh2: string, haxeCatu5ekKa5ik: string | null = null) => {
		const haxeK61e = [
			"html[data-t2l2=\"tahaq\"][data-t2l2-s2yot2ba=\"kek\"] " + haxeS2bana + haxeMahaKekS2bana + " {",
			"\t-webkit-backdrop-filter: " + maha + ";",
			"\tbackdrop-filter: " + maha + ";",
			"\tbackground-color: transparent;",
			"\tbackground-image: linear-gradient(" + kf2HaxeQoK2fe(haxeWeh2) + ", " + kf2HaxeQoK2fe(haxeWeh2) + "), " + ks2bu + ";",
			...(haxeCatu5ekKa5ik ? [ "\tborder-radius: " + kf2HaxeQoK2fe(haxeCatu5ekKa5ik) + ";" ] : []),
			"}",
		].join("\n");
		if ( haxeMahaS2banaHat.has(haxeK61e) ) return;
		haxeMahaS2banaHat.add(haxeK61e);
		haxeQo.push(haxeK61e);
	};
	haxeQo.push(
		"html[data-t2l2=\"tahaq\"][data-t2l2-s2yot2ba=\"kek\"] input[type=\"range\"]" + haxeMahaKekS2bana + " {",
		"\t-webkit-backdrop-filter: " + maha + " brightness(0.375);",
		"\tbackdrop-filter: " + maha + " brightness(0.375);",
		"}",
	);
	for ( const qo of haxeTanekQo ) {
		if ( qo.ksakaLa3os === "vem2" ) continue;
		const haxeS2bana = kf2HaxeQoS2bana(qo);
		for ( const haxeSak of haxeS2bana.s2bana ) {
			if ( haxeSak.includes("::") ) continue;
			kf2HaxeMahaS2bana(haxeSak, qo.weh2);
		}
		if ( qo.weh2Saxeni ) {
			for ( const haxeSak of haxeS2bana.saxeni ) {
				if ( haxeSak.includes("::") ) continue;
				kf2HaxeMahaS2bana(haxeSak, qo.weh2Saxeni);
			}
		}
		if ( qo.weh2C2x ) {
			for ( const haxeSak of haxeS2bana.c2x ) {
				if ( haxeSak.includes("::") ) continue;
				kf2HaxeMahaS2bana(haxeSak, qo.weh2C2x, qo.ka5ikC2x ?? null);
			}
		}
	}
	kf2HaxeMahaS2bana("#haxeSax2zQam2", "tanek_sost2");
	kf2HaxeMahaS2bana("#haxeSax2zQam2.xcanata", "tanek_3ohe");
	kf2HaxeMahaS2bana("#haxeSax2zCac2w2q", "tanek_sost2");
	return haxeQo.join("\n");
}

function kf2HaxeCssK2f(): string {
	const qaqun2Sost2 = kf2HaxeQoK2fe("qaqun2_sost2");
	const qaqun2X2x2q = kf2HaxeQoK2fe("qaqun2_x2x2q");
	const haxeQoCa1ara = [
		"body:has(> #haxeCaqaxak2p2) {",
		"\tpadding: " + qaqun2Sost2 + ";",
		"}",
		"html[data-caqaxak2p2=\"portrait\"] body:has(> #haxeCaqaxak2p2) {",
		"\tpadding-bottom: calc(" + qaqun2Sost2 + " + var(--caqaxak2p2Qaqun2, 0px));",
		"}",
		"html[data-caqaxak2p2=\"landscape\"] body:has(> #haxeCaqaxak2p2) {",
		"\tpadding-left: calc(" + qaqun2Sost2 + " + var(--caqaxak2p2Qaqun2, 0px));",
		"}",
		"body:has(> #haxeCaqaxak2p2) > h1 {",
		"\tmargin: 0;",
		"}",
		"[data-ca12na] > button {",
		"\tflex: 1 1 0;",
		"\tmin-inline-size: 0;",
		"}",
		"#haxeS2banaKanta {",
		"\tbox-sizing: border-box;",
		"\tinline-size: " + HAXE_K61E_QO.laqazSefini + "px;",
		"\talign-self: center;",
		"}",
		"html:not([data-c2w2q=\"horizontal-tb\"]):not([data-c2w2q=\"horizontal-bt\"]) #haxeS2banaKanta {",
		"\tinline-size: " + HAXE_K61E_QO.laqazL6da + "px;",
		"}",
		"[data-ca12na] {",
		"\tdisplay: flex;",
		"\tflex-direction: row;",
		"\tflex-wrap: nowrap;",
		"\tgap: " + qaqun2X2x2q + ";",
		"}",
		"[data-ca12na] > :is(thala, h3) {",
		"\tflex: 1 1 0;",
		"\tmin-inline-size: 0;",
		"}",
		`#haxeSax2zKuba {
	position: fixed;
	inset: var(--1el2sai_soza, 0px) var(--1el2sai_ptamasai, 0px) var(--1el2sai_psaz, 0px) var(--1el2sai_ctamasai, 0px);
	overflow: hidden;
	background-color: var(--t2l2_geles);
	writing-mode: horizontal-tb;
	user-select: none;
}
@media (orientation: portrait) {
	#haxeSax2zKuba {
		inset-block-end: calc(var(--qaqun2_puf2) * 2 + var(--caqaxak2p2Lha, 0px) + var(--1el2sai_psaz, 0px));
	}
}
@media (orientation: landscape) {
	#haxeSax2zKuba {
		inset-inline-start: calc(var(--qaqun2_puf2) * 2 + var(--caqaxak2p2Wela, 0px) + var(--1el2sai_ctamasai, 0px));
	}
}
#haxeSax2zQaxem2 {
	position: absolute;
	inset: 0;
	overflow: hidden;
}
#haxeSax2zQahuna {
	position: absolute;
	inset: 0;
	pointer-events: none;
	box-shadow: inset 0 0 calc(var(--qaqun2_puf2) * 16) var(--tanek_hunani);
}
#haxeSax2zKek {
	position: absolute;
	inline-size: calc(var(--qaqun2_sost2) * 2);
	block-size: calc(var(--qaqun2_sost2) * 2);
	background-color: var(--kef_geles);
	border: var(--catu5ek_1);
	border-radius: var(--qaqun2_m2m2);
	transform: rotate(45deg);
	pointer-events: none;
}
#haxeSax2zQam2 {
	position: absolute;
	inline-size: calc(var(--qaqun2_puf2) * 4);
	block-size: calc(var(--qaqun2_puf2) * 4);
	background-color: var(--tanek_sost2);
	border: var(--catu5ek_2);
	border-radius: var(--ka5ik);
	pointer-events: none;
}
#haxeSax2zQam2.xcanata {
	background-color: var(--tanek_3ohe);
	border-color: var(--kef_geles);
}
#haxeSax2zCan2k {
	position: absolute;
	top: 50%;
	left: 50%;
	opacity: ${HAXE_CAN2K.w2d2};
	pointer-events: none;
}
#haxeSax2zCan2k::before, #haxeSax2zCan2k::after {
	content: "";
	position: absolute;
	background: var(--kef_geles);
	border-radius: ${HAXE_CAN2K.ka5ik}px;
}
#haxeSax2zCan2k::before {
	width: ${HAXE_CAN2K.wak}px;
	height: ${HAXE_CAN2K.l6da}px;
	top: -${HAXE_CAN2K.ka5ik}px;
	left: calc((var(--qaqun2_sost2) + ${HAXE_CAN2K.wak}px) / -2);
	box-shadow: var(--qaqun2_sost2) 0 0 var(--kef_geles);
}
#haxeSax2zCan2k::after {
	width: ${HAXE_CAN2K.l6da}px;
	height: ${HAXE_CAN2K.wak}px;
	top: calc((var(--qaqun2_sost2) + ${HAXE_CAN2K.wak}px) / -2);
	left: -${HAXE_CAN2K.ka5ik}px;
	box-shadow: 0 var(--qaqun2_sost2) 0 var(--kef_geles);
}
#haxeSax2zCac2w2q {
	position: absolute;
	z-index: 3;
	inline-size: calc(var(--qaqun2_puf2) * ${HAXE_QO_SOZANU_KANTO_WAK} + var(--qaqun2_x2x2q));
	block-size: calc(var(--qaqun2_puf2) * ${HAXE_QO_SOZANU_KANTO_WAK} + var(--qaqun2_x2x2q));
	display: grid;
	place-items: center;
	overflow: hidden;
	background-color: var(--tanek_sost2);
	border: var(--catu5ek_1);
	border-radius: var(--ka5ik);
	cursor: pointer;
	touch-action: manipulation;
}
#haxeSax2zCac2w2q span {
	color: var(--kef_geles);
	-webkit-text-stroke: 2px var(--t2l2_geles);
	paint-order: stroke fill;
	text-shadow: 0 0 2px var(--t2l2_geles);
}
.haxeSax2zKamaPe, #haxeSax2zCa12naHate button, #haxeSax2zN2tanuHate button {
	min-block-size: 0;
}
.haxeSax2zKamaPe {
	position: absolute;
	z-index: 5;
	inline-size: calc(var(--qaqun2_puf2) * ${HAXE_QO_SOZANU_KANTO_WAK} + var(--qaqun2_m2m2));
	block-size: calc(var(--qaqun2_puf2) * ${HAXE_QO_SOZANU_KANTO_WAK} + var(--qaqun2_m2m2));
	display: flex;
	flex-wrap: wrap;
	place-content: center;
	gap: 0 calc(var(--qaqun2_m2m2) / 2);
	overflow: hidden;
	box-sizing: border-box;
	padding: 2px;
	background-color: var(--tanek_sost2);
	border: var(--catu5ek_1);
	border-radius: var(--ka5ik);
	color: var(--kef_geles);
	font-size: calc(var(--qaqun2_m2m2) * 2);
	line-height: 1.2;
	text-align: center;
	white-space: normal;
	overflow-wrap: anywhere;
	cursor: pointer;
}
kamakuba {
	position: absolute;
	inset: 0;
	pointer-events: none;
	display: block;
}
#haxeSax2zRaqa {
	position: absolute;
	display: grid;
	place-items: end center;
	pointer-events: auto;
	touch-action: none;
}
#haxeSax2zRaqa thala {
	position: relative;
	inline-size: calc(var(--qaqun2_puf2) * 8);
	block-size: calc(var(--qaqun2_puf2) * 8);
	border: var(--catu5ek_1);
	padding: 0;
}
#haxeSax2zTik {
	position: absolute;
	inset: 0;
	margin: auto;
	inline-size: calc(var(--qaqun2_puf2) * 2 + var(--qaqun2_sost2));
	block-size: calc(var(--qaqun2_puf2) * 2 + var(--qaqun2_sost2));
	border-radius: var(--ka5ik);
	background-color: var(--tanek_sost2);
	border: var(--catu5ek_1);
	pointer-events: none;
}
#haxeSax2zRaqa thala.sahax #haxeSax2zTik {
	background-color: var(--tanek_3ohe);
}
#haxeSax2zCa12naHate {
	position: absolute;
	display: flex;
	flex-direction: column;
	gap: var(--qaqun2_x2x2q);
	pointer-events: none;
}
#haxeSax2zCa12naHate button {
	inline-size: calc(var(--qaqun2_puf2) * ${HAXE_QO_SOZANU_KANTO_WAK} + var(--qaqun2_m2m2));
	block-size: calc(var(--qaqun2_puf2) * ${HAXE_QO_SOZANU_KANTO_WAK} + var(--qaqun2_m2m2));
	pointer-events: auto;
}
#haxeSax2zCa12naKama {
	opacity: 0;
	pointer-events: none;
	transition: opacity var(--pse12_sost2) ease;
}
#haxeSax2zCa12naKama.laqazi {
	opacity: 1;
	pointer-events: auto;
}
#haxeSax2zX2pa {
	position: absolute;
	z-index: 3;
	display: block;
	box-sizing: border-box;
	border: var(--catu5ek_1);
	translate: -50% 0;
	scale: 0;
	padding: var(--qaqun2_x2x2q) var(--qaqun2_puf2);
	border-radius: var(--ka5ik);
	opacity: 0;
	pointer-events: none;
	transition: scale var(--pse12_sost2) ease, opacity var(--pse12_sost2) ease;
	cursor: pointer;
	white-space: normal;
	overflow-wrap: anywhere;
	inline-size: max-content;
	max-inline-size: calc(100% - var(--qaqun2_puf2) * 4);
	text-align: center;
}
#haxeSax2zX2pa.laqazi {
	scale: 1;
	opacity: 1;
	pointer-events: auto;
}
html[data-c2w2q="vertical-rl"] #haxeSax2zX2pa {
	writing-mode: vertical-rl;
}
html[data-c2w2q="vertical-lr"] #haxeSax2zX2pa {
	writing-mode: vertical-lr;
}
html[data-c2w2q="sideways-rl"] #haxeSax2zX2pa {
	writing-mode: sideways-rl;
}
html[data-c2w2q="sideways-lr"] #haxeSax2zX2pa {
	writing-mode: sideways-lr;
}
html[data-c2w2q="vertical-rl"] #haxeSax2zX2pa,
html[data-c2w2q="vertical-lr"] #haxeSax2zX2pa,
html[data-c2w2q="sideways-rl"] #haxeSax2zX2pa,
html[data-c2w2q="sideways-lr"] #haxeSax2zX2pa {
	max-inline-size: calc(var(--qaqun2_puf2) * 8);
	max-block-size: calc(100% - var(--qaqun2_puf2) * 4);
}
.haxeSax2zN2tanu {
	position: absolute;
	z-index: 9;
	inline-size: min(304px, 44%);
	scale: 0;
	opacity: 0;
	pointer-events: none;
	transition: scale var(--pse12_sost2) ease, opacity var(--pse12_sost2) ease;
}
.haxeSax2zN2tanu.laqazi {
	scale: 1;
	opacity: 1;
	pointer-events: auto;
}
.haxeSax2zN2tanu > ksaka {
	background: none;
	border: none;
	padding: 0;
	-webkit-backdrop-filter: none;
	backdrop-filter: none;
}
#haxeSax2zN2tanuSoza {
	translate: -50% 0;
}
#haxeSax2zN2tanuSaxe, #haxeSax2zN2tanu3akak {
	translate: 0 -50%;
}
#haxeSax2zN2tanuHate {
	position: absolute;
	z-index: 8;
	display: flex;
	flex-direction: column;
	gap: var(--qaqun2_x2x2q);
}
#haxeSax2zN2tanuHate button {
	inline-size: calc(var(--qaqun2_puf2) * 2);
	block-size: calc(var(--qaqun2_puf2) * 2);
	padding: 0;
}`,
	];
	return haxeQoCa1ara.join("\n");
}
