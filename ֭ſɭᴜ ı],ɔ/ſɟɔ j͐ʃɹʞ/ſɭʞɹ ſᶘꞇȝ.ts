import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
// ⟪ ſɭʞɹ ʌ ſᶘꞇȝ ⟅ 🎨 ⟫

import {
	b6tem2Pse12SakPal6,
	b6tem2Qaqun2Pal6,
	HAXE_CSS_S2BANA_CA1ARA,
	HAXE_KA5IK_HAT,
	HAXE_SKEXA_HAT,
	type HaxeSkexa,
} from "../ſɭʞɹ j͑ʃƽɔ ı],ᴜ.ts";
import {
	HAXE_MAHA_S2YOT2BA,
	HAXE_QO_CA1ARA,
	HAXE_CAN2K,
	kf2HaxeFlakKefKekWeh2,
	kf2HaxeQo,
	kf2HaxeQoCss,
	kf2HaxeQoK2fe,
	kf2HaxeQoS2bana,
	kf2HaxeQoT2l2,
} from "../ſɭʞɹ ſ͕ɭɜ ı],ᴜ.ts";

const haxeCa12naS2bana = kf2HaxeQoS2bana(kf2HaxeQo("ca12na"));
const haxeCa12na = haxeCa12naS2bana.s2bana.join(", ");
const haxeCa12naC2x = haxeCa12naS2bana.c2x.join(", ");
const haxeCa12naC2xKek = haxeCa12naS2bana.s2bana.map((haxeS2bana) => haxeS2bana + "[aria-pressed=\"true\"]").join(", ");
const haxeCa12naC2xKekCaku1o = haxeCa12naS2bana.s2bana.map((haxeS2bana) => haxeS2bana + "[aria-pressed=\"true\"].caku1o").join(", ");
const haxeCa12naC2xKekCaku1oKek = haxeCa12naS2bana.s2bana.map((haxeS2bana) => haxeS2bana + "[aria-pressed=\"true\"].caku1o *").join(", ");

function kf2HaxeCssSak2(skexa: HaxeSkexa, haxe1ijesai: boolean, qaqun2: string): string {
	let weh2 = haxe1ijesai ? skexa["1ije"] : skexa.hunani;
	if ( skexa.pal6 === "pse12" ) {
		const haxeKek = /^([0-9]+)\/([0-9]+)He$/.exec(weh2.trim());
		if ( !haxeKek ) {
			throw new Error("Pse12 " + weh2);
		}
		weh2 = "calc(1s * " + b6tem2Pse12SakPal6(weh2.trim()) + " * " + haxeKek[0o1] + " / " + haxeKek[0o2] + ")";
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
	return qaqun2 + "--" + skexa.ksakaLa3os + ": " + weh2 + ";";
}

function kf2HaxeCss(skexaCa1ara: ReadonlyArray<ReadonlyArray<HaxeSkexa>>, haxe1ijesai: boolean): string {
	const qaqun2 = haxe1ijesai ? "\t\t" : "\t";
	return skexaCa1ara
		.map((s2bana) => s2bana.map((skexa) => kf2HaxeCssSak2(skexa, haxe1ijesai, qaqun2)).join("\n"))
		.join("\n\n");
}

export function k2fHaxeCss(): string {
	const hunaniS2bana = HAXE_CSS_S2BANA_CA1ARA.map((s2bana) =>
		s2bana.map((ksakaLa3os) => {
			const skexa = HAXE_SKEXA_HAT.get(ksakaLa3os);
			if ( !skexa ) {
				throw new Error("Skexa " + ksakaLa3os);
			}
			return skexa;
		}),
	);
	return [
		kf2HaxeCssHaga(),
		"/* ſɭɹ ſᶘɔ ʌ ſᶘꞇȝ ⟅ */",
		":root {",
		"\tcolor-scheme: light dark;",
		kf2HaxeCss(hunaniS2bana, false),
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

function kf2HaxeCssKek(): string {
	const tanek = kf2HaxeQoK2fe("tanek_sost2");
	const tanek2 = kf2HaxeQoK2fe("tanek_3ohe");
	const tanekkele = kf2HaxeQoK2fe("tanek_c2c2he");
	const kef = kf2HaxeQoK2fe("kef_geles");
	const kef2 = kf2HaxeQoK2fe("kef_sost2");
	const t2l2 = kf2HaxeQoK2fe("t2l2_geles");
	const sakpo = kf2HaxeQoK2fe("catu5ek_1");
	const sakpo2 = kf2HaxeQoK2fe("catu5ek_2");
	const maha = kf2HaxeQoK2fe("maha");
	const ks2bu = kf2HaxeQoK2fe("ks2bu");
	const qaqun2 = kf2HaxeQoK2fe("qaqun2_x2x2q");
	const qaqun2Sost2 = kf2HaxeQoK2fe("qaqun2_sost2");
	const qaqun2Puf2 = kf2HaxeQoK2fe("qaqun2_puf2");
	const qaqun2M2m2 = kf2HaxeQoK2fe("qaqun2_m2m2");
	const qaqun2Kanto = "calc(" + qaqun2Puf2 + " * 5 + " + qaqun2 + ")";
	const qaqun2KantoWak = "calc(" + qaqun2Puf2 + " * 3)";
	const sost2Wak = String(b6tem2Qaqun2Pal6("qaqun2_puf2") * 32) + "px";
	const pse12 = kf2HaxeQoK2fe("pse12_sost2");
	const pse12Puf2 = kf2HaxeQoK2fe("pse12_puf2");
	const pse12M2m2 = kf2HaxeQoK2fe("pse12_m2m2");
	const kef1ije = HAXE_SKEXA_HAT.get("kef_geles")!["1ije"];
	const t2l21ije = HAXE_SKEXA_HAT.get("t2l2_geles")!["1ije"];
	const ka5ik = kf2HaxeQoK2fe("ka5ik");
	const c2q = kf2HaxeQoK2fe("c2q");
		const ca1ara: string[] = [
		"* { ",
		"\tfont-family: \"j͑ʃꞇȝ ɭʃᴜ }ʃɔƽ ꞁȷ̀ᴜꞇ\", \"j͑ʃꞇȝ\", \"ı],ᴜ }ʃᴜ\", \"ʃɹ ı],ɔ ꞁȷ̀ɔ ꞁȷ̀ɹ ſɭˬꞇᴜ\";",
		"\tfont-size-adjust: 0.5;",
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
		"\tpadding: var(--caqaxak2p2Soza, 0px) var(--caqaxak2p2Ptama, 0px) var(--caqaxak2p2Psaz, 0px) var(--caqaxak2p2Ctama, 0px);",
		"}",
		"html[data-caqaxak2p2] body {",
		"\tpadding-block-end: calc(var(--qaqun2_puf2) + var(--caqaxak2p2Qaqun2, 0px));",
		"}",
		"sak {",
		"\tdisplay: flex;",
		"\tbox-sizing: border-box;",
		"\tinline-size: calc(" + qaqun2Puf2 + " * 2);",
		"\tblock-size: calc(" + qaqun2 + ");",
		"\tpadding: 0;",
		"\talign-self: center;",
		"}",
		".saka3a {",
		"\topacity: 0.875;",
		"\ttransform: scale(0.875);",
		"}",
		".a3e3a {",
		"\tanimation: saxe " + pse12 + " ease-out;",
		"}",
		"@keyframes saxe {",
		"\tfrom {",
		"\t\topacity: 0.875;",
		"\t\ttransform: scale(0.875);",
		"\t}",
		"\tto {",
		"\t\topacity: 1;",
		"\t\ttransform: scale(1);",
		"\t}",
		"}",
		".kobe, [hidden], *[lang=\"aih\"] .kogawee25e {",
		"\tdisplay: none !important;",
		"}",
		haxeCa12na + " svg {",
		"\tdisplay: block;",
		"}",
		"h1 {",
		"\tmargin: 0;",
		"\tfont-weight: unset;",
		"}",
		"h2, h3 {",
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
		".cepufalxez:not(.kosabo span) {",
		"\tdisplay: inline-block;",
		"\twriting-mode: lr;",
		"\twhite-space: nowrap;",
		"\tline-height: 1.25;",
		"}",
		".aih {",
		"\twriting-mode: sideways-lr;",
		"\talign-self: center;",
		"}",
				"html[lang=\"aih\"][dir=\"rtl\"] .cepufalxez {",
		"\tdirection: ltr;",
		"\ttransform: scaleX(-1);",
		"}",
		"html[lang=\"aih\"][dir=\"rtl\"] #haxeSax2zCac2w2q span.cepufalxez {",
		"\ttransform: translate(-50%) scaleX(-1);",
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
		".tapufal *:not(.powukcax2l *):not(.falkefucak2ba):not(.aih *):not([vop2-haga] *) {",
		"\tfont-family: system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, \"Open Sans\", \"Helvetica Neue\", sans-serif, \"j͑ʃꞇȝ\", \"ı],ᴜ }ʃᴜ\";",
		"}",
		".saxesukef {",
		"\tpadding: " + qaqun2 + ";",
		"\tfont-size-adjust: 0.75;",
		"}",
		"h1.saxesukef, h1.saxesukef .cepufalxez {",
		"\tline-height: 2 !important;",
		"}",
		".ksakap2sa {",
		"\tpadding: " + qaqun2 + ";",
		"\tmargin-inline: 0;",
		"\talign-self: center;",
		"\tfont-size-adjust: 0.625;",
		"}",
		".saxesukef .cepufalxez {",
		"\tfont-size-adjust: 0.75;",
		"\tline-height: 1.75 !important;",
		"}",
		".ksakap2sa .cepufalxez {",
		"\tfont-size-adjust: 0.625;",
		"}",
		".ksakat2xa {",
		"\tpadding: " + qaqun2 + ";",
		"\tmargin-inline: 0;",
		"\talign-self: center;",
		"\tfont-size-adjust: 0.5625;",
		"\tline-height: 1.5;",
		"}",
		".ksakap2sa .cepufalxez, .ksakat2xa .cepufalxez {",
		"\talign-self: center;",
		"\tline-height: 1.5 !important;",
		"}",
		".ksakat2xa .cepufalxez {",
		"\tfont-size-adjust: 0.5625;",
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
		"ca12na > button {",
		"\tflex: 0 0 auto;",
		"}",
		haxeCa12naC2x + " {",
		"\ttransform: scale(0.96875);",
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
		"\talign-self: stretch;",
		"\tjustify-content: center;",
		"\tflex-wrap: wrap;",
		"}",
						".sozanu {",
		"\tflex-wrap: nowrap;",
		"\tscale: 0;",
		"\topacity: 0;",
		"\tvisibility: hidden;",
		"\tpointer-events: none;",
		"\tbox-sizing: border-box;",
		"\tmax-inline-size: calc(100% - " + qaqun2Puf2 + " * 2);",
		"\tmax-block-size: calc(100% - " + qaqun2Puf2 + " * 2);",
		"\toverflow: auto;",
		"\toverscroll-behavior: contain;",
		"\tz-index: 6;",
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
		".psaz {",
		"\tinset-block-end: " + qaqun2Puf2 + ";",
		"\tinset-inline: " + qaqun2Puf2 + ";",
		"}",
		".ctama {",
		"\tinset-inline-start: " + qaqun2Puf2 + ";",
		"\tinset-block: " + qaqun2Kanto + ";",
		"\tinline-size: " + qaqun2KantoWak + ";",
		"\toverflow-block: auto;",
		"\toverflow-inline: hidden;",
		"\tscrollbar-width: none;",
		"}",
		".soza {",
		"\tinset-block-start: " + qaqun2Puf2 + ";",
		"\tinset-inline: " + qaqun2Puf2 + ";",
		"}",
		".ptama {",
		"\tinset-inline-end: " + qaqun2Puf2 + ";",
		"\tinset-block: " + qaqun2Kanto + ";",
		"\tinline-size: " + qaqun2KantoWak + ";",
		"\toverflow-block: auto;",
		"\toverflow-inline: hidden;",
		"\tscrollbar-width: none;",
		"}",
		"@media (orientation: portrait) {",
		"\t.sozanu:not(.haxeSozanu) {",
		"\t\tmargin-bottom: var(--caqaxak2p2PsazQaqun2, 0px);",
		"\t}",
		"\t.psaz {",
		"\t\tmax-block-size: calc(100% - var(--caqaxak2p2Lha, 0px) - var(--1el2sai_psaz) - " + qaqun2Puf2 + " * 3);",
		"\t}",
		"}",
		"@media (orientation: landscape) {",
		"\t.sozanu:not(.haxeSozanu) {",
		"\t\tmargin-left: var(--caqaxak2p2CtamaQaqun2, 0px);",
		"\t\tmargin-right: var(--caqaxak2p2PtamaQaqun2, 0px);",
		"\t}",
		"}",
		".sozanu > button {",
		"\tpadding-inline-start: " + qaqun2 + ";",
		"\tpadding-inline-end: " + qaqun2 + ";",
		"\tpadding-block-start: " + qaqun2 + ";",
		"\tpadding-block-end: " + qaqun2 + ";",
		"}",
		".sozanu button {",
		"\tblock-size: auto;",
		"\tmin-block-size: calc(" + qaqun2Puf2 + " * 3 + " + qaqun2 + ");",
		"\tmax-inline-size: 100%;",
		"\tflex-wrap: wrap;",
		"}",
		".sozanu ksaka button {",
		"\tinline-size: auto;",
		"}",
		".sozanu p {",
		"\tflex-wrap: wrap;",
		"}",
		"html:not([data-c2w2q=\"horizontal-tb\"]):not([data-c2w2q=\"horizontal-bt\"]) .sozanu.haxeSozanu {",
		"\talign-items: center;",
		"\tjustify-content: center;",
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
		"\tinset: 0;",
		"\tmargin: auto;",
		"\twidth: fit-content;",
		"\theight: fit-content;",
		"\tmax-width: calc(100% - " + qaqun2Puf2 + " * 2);",
		"\tmax-height: calc(100% - " + qaqun2Puf2 + " * 2);",
		"\tz-index: 7;",
		"}",
		".sozanu.haxeSozanu button[aria-selected=\"true\"] {",
		"\tbackground-color: " + tanek2 + ";",
		"\tborder-radius: " + c2q + ";",
		"}",
		"@media (orientation: portrait) and (max-width: " + sost2Wak + ") {",
		"\t.sozanu.haxeSozanu {",
		"\t\tinset: auto " + qaqun2Puf2 + " calc(" + qaqun2Puf2 + " + var(--1el2sai_psaz) + var(--caqaxak2p2Lha, 0px) + " + qaqun2Puf2 + ");",
		"\t\tmargin: 0;",
		"\t\twidth: auto;",
		"\t\theight: fit-content;",
		"\t\tmax-width: none;",
		"\t\tmax-height: calc(100% - " + qaqun2Puf2 + " * 3);",
		"\t}",
		"}",
		"@media (orientation: landscape) and (max-height: " + sost2Wak + ") {",
		"\t.sozanu.haxeSozanu {",
		"\t\tinset: " + qaqun2Puf2 + " auto " + qaqun2Puf2 + " calc(" + qaqun2Puf2 + " + var(--1el2sai_ctamasai) + var(--caqaxak2p2Wela, 0px) + " + qaqun2Puf2 + ");",
		"\t\tmargin: 0;",
		"\t\twidth: fit-content;",
		"\t\theight: auto;",
		"\t\tmax-width: calc(100% - " + qaqun2Puf2 + " * 3);",
		"\t\tmax-height: none;",
		"\t}",
		"}",
		"maxema {",
		"\tinline-size: 100%;",
		"\tblock-size: 100%;",
		"\tdisplay: flex;",
		"\tflex-direction: column;",
		"\toverflow: auto;",
		"\ttransition: background-color " + pse12 + " ease, color " + pse12 + " ease;",
		"}",
		"ca12na > p, ksaka p {",
		"\tflex: 1 1 0;",
		"\tinline-size: auto;",
		"\tmin-inline-size: 0;",
		"\talign-content: center;",
		"}",
		"ksaka button {",
		"\tflex: 0 0 auto;",
		"\tinline-size: auto;",
		"\tmin-inline-size: calc(" + qaqun2Puf2 + " * 2);",
		"\tblock-size: auto;",
		"\tpadding: 0;",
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
		"\ttransition: max-block-size " + pse12 + " ease, opacity " + pse12 + " ease, margin-block-start " + pse12 + " ease;",
		"}",
		".flak[open] .c2h2flak {",
		"\tmax-block-size: 4096px;",
		"\tmargin-block-start: 0;",
		"\topacity: 1;",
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
		"\ttransform: scale(0.9375);",
		"}",
		".c2w2qkuba {",
		"\tinline-size: 100%;",
		"\tbox-sizing: border-box;",
		"}",
		".c2w2qkuba img, .c2w2qkuba iframe {",
		"\tflex: 0 0 auto;",
		"\tdisplay: inline-block;",
		"\tscroll-snap-align: center;",
		"}",
		".c2w2qkuba {",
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
		".haxeBoma {",
		"	color: " + kef2 + ";",
		"	pointer-events: none;",
		"}",
		"cat2ba[contenteditable=\"plaintext-only\"]:focus, input:focus, p[contenteditable=\"plaintext-only\"]:focus {",
		"\toutline: none;",
		"}",
		".falkefucak2ba {",
		"\tposition: sticky;",
		"\tbottom: " + qaqun2Puf2 + ";",
		"\tbackdrop-filter: " + maha + ";",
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
		"\tright: 31.25%;",
		"\tbottom: 31.25%;",
		"\tcontent: \"\";",
		"\ttransition: background-color " + pse12Puf2 + " ease, transform " + pse12Puf2 + " ease;",
		"}",
		"label {",
		"\tdisplay: flex;",
		"\talign-self: center;",
		"\talign-items: center;",
		"}",
		"input[type=\"range\"] {",
		"\tappearance: none;",
		"\tcursor: pointer;",
		"\tbackground-image: linear-gradient(to right, " + kef + " 0 calc(var(--haxeVem2, 0.5) * 100%), transparent calc(var(--haxeVem2, 0.5) * 100%));",
		"\tbackground-size: 100% 100%;",
		"\tbackground-position: center;",
		"\tbackground-repeat: no-repeat;",
		"}",
		"input[type=\"range\"]::-webkit-slider-thumb {",
		"\tappearance: none;",
		"\tinline-size: " + qaqun2Puf2 + ";",
		"\tblock-size: " + qaqun2Puf2 + ";",
		"\tbackground-color: " + kef + ";",
		"\tborder-radius: " + c2q + ";",
		"\tborder: calc(" + qaqun2M2m2 + " / 2) solid " + t2l2 + ";",
		"\ttransition: transform " + pse12 + " ease;",
		"}",
		"input[type=\"range\"]::-moz-range-thumb {",
		"\tappearance: none;",
		"\tinline-size: " + qaqun2Puf2 + ";",
		"\tblock-size: " + qaqun2Puf2 + ";",
		"\tbackground-color: " + kef + ";",
		"\tborder-radius: " + c2q + ";",
		"\tborder: calc(" + qaqun2M2m2 + " / 2) solid " + t2l2 + ";",
		"\ttransition: transform " + pse12 + " ease;",
		"}",
		"input[type=\"range\"]::-webkit-slider-thumb:hover {",
		"\ttransform: scale(1.25);",
		"}",
		"input[type=\"range\"]::-moz-range-thumb:hover {",
		"\ttransform: scale(1.25);",
		"}",
		"input[type=\"color\"] {",
		"\tpadding: 0;",
		"\tdisplay: block;",
		"\tinline-size: 100%;",
		"\tblock-size: calc(" + qaqun2Puf2 + " * 2);",
		"\talign-self: stretch;",
		"\tappearance: none;",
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
		"\t--temini: 0.625;",
		"\tappearance: none;",
		"\talign-self: stretch;",
		"}",
		"cab6tem2::before {",
		"\tcontent: \"\";",
		"\tinline-size: calc((100% - " + qaqun2M2m2 + ") * var(--temini));",
		"\ttransition: inline-size " + pse12M2m2 + " ease;",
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
		"@media (prefers-reduced-motion: reduce) {",
		"\t*, *::before, *::after {",
		"\t\tanimation-duration: 0.01ms !important;",
		"\t\tanimation-iteration-count: 1 !important;",
		"\t\ttransition-duration: 0.01ms !important;",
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
		"\tbody, html body[class] {",
		"\t\tscrollbar-width: none;",
		"\t}",
		"}",
		"@media print {",
		"\t.cakaxa {",
		"\t\tdisplay: none;",
		"\t}",
		"\tthala {",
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
		"\tline-height: 1.5;",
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
		"\t\tinset-inline-start: calc(" + qaqun2Puf2 + " + var(--1el2sai_ctamasai));",
		"\t\tinset-inline-end: calc(" + qaqun2Puf2 + " + var(--1el2sai_ptamasai));",
		"\t\tinset-block-end: calc(" + qaqun2Puf2 + " + var(--1el2sai_psaz));",
		"\t\tflex-direction: row;",
		"\t\tflex-wrap: nowrap;",
		"\t\tjustify-content: stretch;",
		"\t\talign-items: stretch;",
		"\t}",
		"}",
		"@media (orientation: landscape) {",
		"\t#haxeCaqaxak2p2 {",
		"\t\tinset-block-start: calc(" + qaqun2Puf2 + " + var(--1el2sai_soza));",
		"\t\tinset-block-end: calc(" + qaqun2Puf2 + " + var(--1el2sai_psaz));",
		"\t\tinset-inline-start: calc(" + qaqun2Puf2 + " + var(--1el2sai_ctamasai));",
		"\t\tflex-direction: column;",
		"\t\tflex-wrap: nowrap;",
		"\t\tjustify-content: stretch;",
		"\t\talign-items: stretch;",
		"\t}",
		"\thtml[dir=\"rtl\"] #haxeCaqaxak2p2 {",
		"\t\tflex-direction: column-reverse;",
		"\t}",
		"}",
	];
	return ca1ara.join("\n");
}

function kf2HaxeT2l2Css(): string {
	const t2l2 = kf2HaxeQoK2fe("t2l2_geles");
	const maha = kf2HaxeQoK2fe("maha");
	const ks2bu = kf2HaxeQoK2fe("ks2bu");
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
	];
	const haxeTanekQo = HAXE_QO_CA1ARA.filter((qo) => kf2HaxeQoT2l2(qo));
	const haxeS2banaHat = new Set<string>();
	for ( const qo of haxeTanekQo ) {
		for ( const haxeS2bana of kf2HaxeQoS2bana(qo).s2bana ) {
			haxeS2banaHat.add(haxeS2bana);
		}
	}
	const haxeMahaKekS2bana = ":not(:is(" + Array.from(haxeS2banaHat).join(", ") + ") *)";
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
	for ( const qo of haxeTanekQo ) {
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
	const qaqun2Puf2 = kf2HaxeQoK2fe("qaqun2_puf2");
	const qaqun2X2x2q = kf2HaxeQoK2fe("qaqun2_x2x2q");
	const qaqun2M2m2 = kf2HaxeQoK2fe("qaqun2_m2m2");
	const haxeQoCa1ara = [
		"body.cepufal:has(#haxeS2banaKanta) {",
		"\tpadding: " + qaqun2Sost2 + ";",
		"}",
		"html[data-caqaxak2p2] body.cepufal:has(#haxeS2banaKanta) {",
		"\tpadding-block-end: calc(" + qaqun2Sost2 + " + var(--caqaxak2p2Qaqun2, 0px));",
		"}",
		"body.cepufal:has(#haxeS2banaKanta) > h1 {",
		"\tmargin: 0;",
		"}",
		"[data-ca12na] > button {",
		"\tflex: 1 1 0;",
		"\tmin-inline-size: 0;",
		"}",
		"#haxeS2banaKanta {",
		"\tbox-sizing: border-box;",
		"\tinline-size: 160px;",
		"\talign-self: center;",
		"}",
		"html:not([data-c2w2q=\"horizontal-tb\"]):not([data-c2w2q=\"horizontal-bt\"]) #haxeS2banaKanta {",
		"\tinline-size: 320px;",
		"}",
		"[data-ca12na] {",
		"\tdisplay: flex;",
		"\tflex-direction: row;",
		"\tflex-wrap: nowrap;",
		"\tgap: " + qaqun2X2x2q + ";",
		"}",
		"[data-ca12na] > thala {",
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
	opacity: ${HAXE_CAN2K.alfa};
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
	inline-size: calc(var(--qaqun2_puf2) * 3 + var(--qaqun2_x2x2q));
	block-size: calc(var(--qaqun2_puf2) * 3 + var(--qaqun2_x2x2q));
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
	position: absolute;
	top: 0;
	left: 50%;
	transform: translateX(-50%);
	color: var(--kef_geles);
	-webkit-text-stroke: 2px var(--t2l2_geles);
	paint-order: stroke fill;
	text-shadow: 0 0 2px var(--t2l2_geles);
}
.haxeSax2zKamaPe {
	position: absolute;
	z-index: 5;
	inline-size: calc(var(--qaqun2_puf2) * 3 + var(--qaqun2_m2m2));
	block-size: calc(var(--qaqun2_puf2) * 3 + var(--qaqun2_m2m2));
	display: grid;
	place-items: center;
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
	border: var(--catu5ek_2);
	padding: 0;
}
#haxeSax2zRaqa thala.kxe {
	border-color: var(--kef_sost2);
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
	inline-size: calc(var(--qaqun2_puf2) * 3 + var(--qaqun2_m2m2));
	block-size: calc(var(--qaqun2_puf2) * 3 + var(--qaqun2_m2m2));
	pointer-events: auto;
}
#haxeSax2zCa12naKama {
	opacity: 0;
	pointer-events: none;
	transition: opacity var(--pse12_puf2);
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
	transform: translateX(-50%) translateY(var(--qaqun2_x2x2q));
	padding: var(--qaqun2_x2x2q) var(--qaqun2_puf2);
	border-radius: var(--ka5ik);
	opacity: 0;
	pointer-events: none;
	transition: opacity var(--pse12_puf2), transform var(--pse12_puf2);
	cursor: pointer;
	white-space: normal;
	overflow-wrap: anywhere;
	inline-size: max-content;
	max-inline-size: calc(100% - var(--qaqun2_puf2) * 4);
	text-align: center;
}
#haxeSax2zX2pa.laqazi {
	transform: translateX(-50%);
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
	opacity: 0;
	pointer-events: none;
	transition: opacity var(--pse12_puf2), transform var(--pse12_puf2);
}
.haxeSax2zN2tanu.laqazi {
	opacity: 1;
	pointer-events: auto;
}
#haxeSax2zN2tanuSoza {
	transform: translate(-50%, calc(var(--qaqun2_x2x2q) * -1));
}
#haxeSax2zN2tanuSoza.laqazi {
	transform: translate(-50%, 0);
}
#haxeSax2zN2tanuSaxe {
	transform: translate(calc(var(--qaqun2_x2x2q) * -1), -50%);
}
#haxeSax2zN2tanuSaxe.laqazi {
	transform: translate(0, -50%);
}
#haxeSax2zN2tanu3akak {
	transform: translate(var(--qaqun2_x2x2q), -50%);
}
#haxeSax2zN2tanu3akak.laqazi {
	transform: translate(0, -50%);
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
