import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
// ⟪ ſɭʞɹ ʌ ſᶘꞇȝ ⟅ 🎨 ⟫

import {
	b6tem2Pse12SakPal6,
	b6tem2Qaqun2Pal6,
	b6tem2Skexa1ije,
	b6tem2SkexaHunani,
	CSS_S2BANA_CSARA,
	IITBE_HAT,
	SKEXA_HAT,
	type Skexa,
} from "../ſɭʞɹ j͑ʃƽɔ ı],ᴜ.ts";
import {
	CH2NI_S2YOT2BA,
	HAC0ZANI_CSARA,
	CAN2K,
	K61E_SIIHABA,
	CA12NA_KANTO_PAL6,
	SOZANU_WELA_KEK,
	KEF_HAGA_CSARA,
	KEF_HAGA_TAPU,
	kf2FlakKefKekWeh2,
	kf2Hac0zani,
	kf2Hac0zaniCss,
	kf2Hac0zaniK2fe,
	K2F_S2YOT2BA,
	KEF_PAL6,
	kf2Hac0zaniPal6,
	kf2Ca12naC2xKek,
	ARIIBA_M2M2,
	kf2Hac0zaniS2bana,
	kf2Hac0zaniT2l2,
} from "../ſɭʞɹ ſ͕ɭɜ ı],ᴜ.ts";

const ca12naS2bana = kf2Hac0zaniS2bana(kf2Hac0zani("ca12na"));
const ca12na = ca12naS2bana.s2bana.join(", ");
const ca12naC2x = kf2Ca12naC2xKek().join(", ");

const tanekC2c2he = kf2Hac0zaniK2fe("tanek_c2c2he");
const tanek = kf2Hac0zaniK2fe("tanek_sost2");
const tanek3ohe = kf2Hac0zaniK2fe("tanek_3ohe");
const kef = kf2Hac0zaniK2fe("kp6te_sweweh2");
const kefSost2 = kf2Hac0zaniK2fe("kp6te_sost2");
const t2l2 = kf2Hac0zaniK2fe("t2l2_geles");
const sakpo = kf2Hac0zaniK2fe("catu5ek_xaqa");
const ch2ni = kf2Hac0zaniK2fe("ch2ni");
const qaqun2 = kf2Hac0zaniK2fe("qaqun2_x2x2q");
const qaqun2Sost2 = kf2Hac0zaniK2fe("qaqun2_sost2");
const qaqun2Puf2 = kf2Hac0zaniK2fe("qaqun2_puf2");
const qaqun2M2m2 = kf2Hac0zaniK2fe("qaqun2_m2m2");
const sost2Wak = String(b6tem2Qaqun2Pal6("qaqun2_puf2") * SOZANU_WELA_KEK) + "px";
const pse12 = kf2Hac0zaniK2fe("pse12_sost2");
const pse12Puf2 = kf2Hac0zaniK2fe("pse12_puf2");
const pse12M2m2 = kf2Hac0zaniK2fe("pse12_m2m2");
const kef1ije = b6tem2Skexa1ije(SKEXA_HAT.get("kp6te_sweweh2")!);
const t2l21ije = b6tem2Skexa1ije(SKEXA_HAT.get("t2l2_geles")!);
const iitbe = kf2Hac0zaniK2fe("iitbe");
const c2q = kf2Hac0zaniK2fe("iitbe_c2q");
const sukf2quThala = kf2Hac0zaniK2fe("sukf2qu_thala");
const cab6tem2KekPal6 = kf2Hac0zaniPal6(kf2Hac0zani("cab6tem2Kek"), "pal6S2bana");
const vem2Pal6 = "calc(" + qaqun2Puf2 + " + " + qaqun2 + " + " + qaqun2M2m2 + " / 2)";
const vem2Kef = "linear-gradient(var(--kanto, to right), " + kef + " 50%, transparent 0)";
const vem2Kek = "radial-gradient(circle closest-side, " + kef + " 48%, " + t2l2 + " 52% 72%, transparent 76%), radial-gradient(circle closest-side, " + kef + " 96%, transparent), " + vem2Kef;

function kf2SkexaCss(skexa: Skexa): string {
	let weh2 = b6tem2SkexaHunani(skexa, false);
	const tsijeWeh2 = b6tem2SkexaHunani(skexa, true);
	if ( weh2 !== tsijeWeh2 ) weh2 = "light-dark(" + tsijeWeh2 + ", " + weh2 + ")";
	if ( skexa.pal6 === "pse12" ) {
		weh2 = Number(b6tem2Pse12SakPal6(weh2).toFixed(0o6)) + "s";
	} else if ( skexa.pal6 === "iitbe" ) {
		const iitbeKek = IITBE_HAT.get(skexa.ksakaLa3os);
		if ( !iitbeKek ) {
			throw new Error("Iitbe " + skexa.ksakaLa3os);
		}
		const puf2 = b6tem2Qaqun2Pal6("qaqun2_puf2");
		const m2m2 = (kek: number, tlakak: number): string =>
			"min(" + Number((kek * 0o144).toFixed(0o6)) + "%, " + Number((tlakak * puf2).toFixed(0o6)) + "px)";
		const wela = m2m2(iitbeKek.wela, iitbeKek.vakokalaWela);
		const lha = m2m2(iitbeKek.lha, iitbeKek.vakokalaLha);
		weh2 = wela + " " + lha + " " + wela + " " + lha;
	}
	return "\t--" + skexa.ksakaLa3os + ": " + weh2 + ";";
}

function kf2Css(skexaCsara: ReadonlyArray<ReadonlyArray<Skexa>>): string {
	return skexaCsara
		.map((s2bana) => s2bana.map((skexa) => kf2SkexaCss(skexa)).join("\n"))
		.join("\n\n");
}

export function k2fCss(): string {
	return [
		kf2CssHaga(),
		"/* ſɭɹ ſᶘɔ ʌ ſᶘꞇȝ ⟅ */",
		":root {",
		"\tcolor-scheme: light dark;",
		kf2Css(CSS_S2BANA_CSARA),
		"}",
		kf2Hac0zaniCss(),
		...CSS_HATE_CSARA.flatMap((kf2Hate) => kf2Hate()),
		kf2CssK2f(),
		kf2T2l2Css(),
		"/* ſɭʞɹ ʌ ſᶘꞇȝ ⟅ */",
	].join("\n");
}



function kf2CssHaga(): string {
	const hagaKuba = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "j͐ʃᴜ ſ͔ɭᴜ");
	const hagaK6h6Csara = readdirSync(hagaKuba).filter((hagaKsaka) => hagaKsaka.endsWith(".ttf")).sort();
	const puf2Csara = new Set<string>([ "ɽ͑ʃ'w ſɭˬɔȝ", "ɽ͑ʃ'w ſɭˬɔȝ ɭʃᴜ }ʃɔƽ ꞁȷ̀ᴜꞇ", "ɭʃᴜ ŋᷠᴜ", "ɭʃᴜ ŋᷠᴜ ɭʃᴜ }ʃɔƽ ꞁȷ̀ᴜꞇ", "ꞁȷ̀ɹ ſɭˬꞇᴜ ſ͔ɭɹ", "ɭʃⲝ ɭʃᴜ oͮſɭᴜ" ]);
	const csara: string[] = [];
	for ( const hagaK6h6 of hagaK6h6Csara ) {
		const haga1a = hagaK6h6 === "ꞁȷ̀ɹ ſɭˬꞇᴜ ſ͔ɭɹ ʃɹ.ttf" ? "ꞁȷ̀ɹ ſɭˬꞇᴜ ſ͔ɭɹ" : hagaK6h6.slice(0o0, -0o4);
		csara.push("@font-face {");
		csara.push("\tfont-family: \"" + haga1a + "\";");
		csara.push("\tfont-display: swap;");
		csara.push("\tsrc: url(\"/j͐ʃᴜ ſ͔ɭᴜ/" + hagaK6h6 + "\");");
		csara.push("}");
		csara.push("");
		csara.push("[vop2-haga=\"" + haga1a + "\"], [vop2-haga=\"" + haga1a + "\"] .cepufalxez {");
		csara.push("\tfont-family: \"" + haga1a + "\";");
		if ( puf2Csara.has(haga1a) ) {
			csara.push("\tfont-size: x-large;");
		}
		csara.push("}");
	}
	return csara.join("\n");
}

function kf2Vem2Css(kanto: string, c2w2qCsara: ReadonlyArray<string>): string[] {
	return [ c2w2qCsara.join(", ") + " {", "\t--kanto: " + kanto + ";", "}" ];
}

function kf2KubaCss(weh2: string, qaqun2: string): string[] {
	return [
		"\tbackground-color: " + weh2 + ";",
		"\tborder: " + sakpo + ";",
		"\tborder-radius: " + iitbe + ";",
		"\tpadding: " + qaqun2 + ";",
	];
}

const ARIIBA_KSAKA = "h1, h2, h3, .saxesukef, .ksakaxaqa, .ksakap2sa, .ksakat2xa, sak";

function kf2FlakaiCss(kanto: string, saxeni: string, tlakak: string, s2bana: string): string[] {
	const n2k = kanto === "horizontal" ? "1 0" : "0 1";
	const saxeniKek = "env(viewport-segment-" + saxeni + " " + n2k + ", 0px)";
	const tlakakKek = "env(viewport-segment-" + tlakak + " 0 0, 0px)";
	const niitanu = kanto === "horizontal" ? "var(--caqaxak2p2Qaqun2, 0px)" : "0px";
	return [
		"@media (" + kanto + "-viewport-segments: 2) {",
		"\t:is(" + s2bana + ") ariiba {",
		"\t\tgrid-template-columns: calc(" + tlakakKek + " - " + qaqun2Sost2 + " * 2 - " + niitanu + ") 1fr;",
		"\t\tcolumn-gap: calc(" + saxeniKek + " - " + tlakakKek + " + " + qaqun2Sost2 + " * 2);",
		"\t}",
		"\t.sozanu:not(.er2ha) {",
		"\t\t--sozanu_" + ( kanto === "horizontal" ? "ctama" : "soza" ) + ": calc(" + saxeniKek + " + " + qaqun2Puf2 + ");",
		"\t}",
		"}",
	];
}

function kf2SozanuQaqun2(): string[] {
	return [ "soza", "ptamasai", "psaz", "ctamasai" ].map((kanto) => "\t--sozanu_" + kanto.replace("sai", "") + ": calc(" + qaqun2Puf2 + " + var(--tsel2sai_" + kanto + ", 0px));");
}

function kf2SozanuKanto(s2bana: string, soza: string, ptama: string, psaz: string, ctama: string): string[] {
	return [
		s2bana + " {",
		"\tinset: " + [ soza, ptama, psaz, ctama ].map((kanto) => kanto && "var(--sozanu_" + kanto + ")" || "auto").join(" ") + ";",
		"}",
	];
}

function kf2CssSaxeni(): string[] {
	return [
		"* {",
		"\tfont-family: " + KEF_HAGA_CSARA.map((haga) => "\"" + haga + "\"").join(", ") + ";",
		"\tfont-size-adjust: " + K61E_SIIHABA.hagaKek + ";",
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
		".saka3a:not(body), body.saka3a > :not(#caqaxak2p2, .sozanu) {",
		"\tanimation: saxe " + pse12 + " ease reverse forwards;",
		"}",
		".a3e3a:not(body), body.a3e3a > :not(#caqaxak2p2, .sozanu) {",
		"\tanimation: saxe " + pse12 + " ease;",
		"}",
		"@keyframes saxe {",
		"\tfrom {",
		"\t\topacity: 0.875;",
		"\t\ttransform: scale(" + K2F_S2YOT2BA.saxe + ");",
		"\t}",
		"}",
		".kobe, [hidden], *[lang=\"aih\"] .kogawee25e {",
		"\tdisplay: none !important;",
		"}",
	];
}

function kf2CssKef(): string[] {
	return [
		ca12na + " svg {",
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
		"\tline-height: " + K61E_SIIHABA.kutsuqXez + ";",
		"}",
		".aih {",
		"\twriting-mode: sideways-lr;",
		"\talign-self: center;",
		"}",
		"html[dir=\"rtl\"] .cepufalxez {",
		"\tdirection: ltr;",
		"\ttransform: scaleX(-1);",
		"}",
		"html:not([lang=\"aih\"]) :is(.sax2zN2tanuKef, #sax2zX2pa) {",
		"\tunicode-bidi: plaintext;",
		"}",
		"html:not([lang=\"aih\"]) :is(.kz2subanani, #sax2zX2pa) .cepufalxez {",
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
		"\tfont-family: " + KEF_HAGA_TAPU + ";",
		"}",
		"h1, .saxesukef, .ksakaxaqa {",
		"\tpadding: " + qaqun2 + ";",
		"\tfont-size-adjust: " + K61E_SIIHABA.hagaKekTapu + ";",
		"}",
		"h1, h1:is(*, .saxesukef) .cepufalxez {",
		"\tline-height: " + K61E_SIIHABA.kutsuqRawa + " !important;",
		"}",
		".ksakap2sa {",
		"\tpadding: " + qaqun2 + ";",
		"\tmargin-inline: 0;",
		"\talign-self: center;",
		"\tfont-size-adjust: " + K61E_SIIHABA.hagaKekP2sa + ";",
		"}",
		"h1 .cepufalxez, .saxesukef .cepufalxez, .ksakaxaqa .cepufalxez {",
		"\tfont-size-adjust: " + K61E_SIIHABA.hagaKekTapu + ";",
		"\tline-height: " + K61E_SIIHABA.kutsuqS2yot2ba + " !important;",
		"}",
		".ksakap2sa .cepufalxez {",
		"\tfont-size-adjust: " + K61E_SIIHABA.hagaKekP2sa + ";",
		"}",
		".ksakat2xa {",
		"\tpadding: " + qaqun2 + ";",
		"\tmargin-inline: 0;",
		"\talign-self: center;",
		"\tfont-size-adjust: " + K61E_SIIHABA.hagaKekT2xa + ";",
		"\tline-height: " + K61E_SIIHABA.kutsuqT2xa + ";",
		"}",
		".ksakap2sa .cepufalxez, .ksakat2xa .cepufalxez {",
		"\talign-self: center;",
		"\tline-height: " + K61E_SIIHABA.kutsuqT2xa + " !important;",
		"}",
		".ksakat2xa .cepufalxez {",
		"\tfont-size-adjust: " + K61E_SIIHABA.hagaKekT2xa + ";",
		"}",
		".kefhuruq {",
		"\tmargin-inline: 0;",
		"\ttext-align: left;",
		"\talign-self: center;",
		"\tfont-style: italic;",
		"}",
	];
}

function kf2CssCa12na(): string[] {
	return [
		ca12na + " {",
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
		ca12naC2x + " {",
		"\ttransform: scale(" + K2F_S2YOT2BA.ca12na + ");",
		"}",
		SOZANU_S2BANA + " {",
		"\tbackground: " + kf2Hac0zaniK2fe("ch2ni_weh2") + ";",
		"\t-webkit-backdrop-filter: " + ch2ni + ";",
		"\tbackdrop-filter: " + ch2ni + ";",
		"}",
		":is(button, ca12na).n2tase:is(:hover, [aria-pressed=\"true\"]):not(:has(> button:hover)) {",
		"\t--n2taseWeh2: " + tanek + ";",
		"\tbackground: linear-gradient(" + tanek + ", " + tanek + "), " + kf2Hac0zaniK2fe("ch2ni_weh2") + ";",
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
	];
}

function kf2CssSozanu(): string[] {
	return [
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
		...kf2SozanuQaqun2(),
		"\tmax-width: calc(100% - var(--sozanu_ctama) - var(--sozanu_ptama));",
		"\tmax-height: calc(100% - var(--sozanu_soza) - var(--sozanu_psaz));",
		"\toverflow: auto;",
		"\toverscroll-behavior: contain;",
		"\tscrollbar-width: none;",
		"\tz-index: 9;",
		"\tposition: fixed;",
		"\ttransition: scale " + pse12 + " ease, opacity " + pse12 + " ease, visibility " + pse12 + " ease;",
		"}",
		".scace {",
		"\tinset-inline-start: " + qaqun2Puf2 + ";",
		"\tinset-block: " + qaqun2Puf2 + ";",
		"\toverflow: auto;",
		"}",
		"@media (orientation: portrait) {",
		"\t.sozanu {",
		"\t\t--sozanu_psaz: calc(" + qaqun2Puf2 + " * 2 + var(--tsel2sai_psaz, 0px) + var(--caqaxak2p2Lha, 0px));",
		"\t}",
		"}",
		"@media (orientation: landscape) {",
		"\t.sozanu {",
		"\t\t--sozanu_ctama: calc(" + qaqun2Puf2 + " * 2 + var(--tsel2sai_ctamasai, 0px) + var(--caqaxak2p2Wela, 0px));",
		"\t}",
		"}",
		...kf2SozanuKanto(".soza, .rsoza", "soza", "ptama", "", "ctama"),
		...kf2SozanuKanto(".psaz, .rpsaz", "", "ptama", "psaz", "ctama"),
		...kf2SozanuKanto(".ctama, .rctama, html[dir=\"rtl\"] .ptama", "soza", "", "psaz", "ctama"),
		...kf2SozanuKanto(".ptama, .rptama, html[dir=\"rtl\"] .ctama", "soza", "ptama", "psaz", ""),
		":not(.sozanu):has(.sozanu.a3e) {",
		"\ttranslate: none !important;",
		"\tscale: none !important;",
		"\topacity: 1 !important;",
		"\tclip-path: none !important;",
		"}",
		".er2ha {",
		...kf2SozanuQaqun2(),
		"\t--caqaxak2p2Qaqun2: 0px;",
		"\tinset: var(--sozanu_soza) var(--sozanu_ptama) var(--sozanu_psaz) var(--sozanu_ctama);",
		"\toverflow: hidden;",
		"}",
		".er2ha > ksaka {",
		"\tflex: none;",
		"}",
		".er2ha > ksaka p {",
		"\tflex: 1 1 0;",
		"}",
		".er2ha > ksaka button {",
		"\tmin-inline-size: 56px;",
		"}",
		".er2ha > :not(ksaka) {",
		"\tflex: 1 1 0;",
		"\tmin-block-size: 0;",
		"\tinline-size: auto;",
		"\tbox-sizing: border-box;",
		"\toverflow: auto;",
		"}",
		"html[data-c2w2q=\"horizontal-bt\"] :is(thala:not(.sax2zN2tanu), .flak, .c2h2flak) {",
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
		"\ttransition: none;",
		"}",
		"[data-siraq-kanto]::after {",
		"\tcontent: \"\";",
		"\tposition: absolute;",
		"\tinset: var(--siraqKanto);",
		"\tbox-sizing: border-box;",
		"\tborder: " + sakpo + ";",
		"\tborder-radius: var(--siraqIitbe);",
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
		"\tmin-block-size: calc(" + qaqun2Puf2 + " * " + CA12NA_KANTO_PAL6 + " + " + qaqun2 + ");",
		"\tmax-inline-size: 100%;",
		"\tflex-wrap: wrap;",
		"}",
		".sozanu ksaka button {",
		"\tinline-size: auto;",
		"}",
		".sozanu p {",
		"\tflex-wrap: wrap;",
		"}",
		".a3e {",
		"\tscale: 1;",
		"\topacity: 1;",
		"\tvisibility: visible;",
		"\tpointer-events: auto;",
		"}",
		".sozanu.csaraSozanu {",
		"\tinset: var(--sozanu_soza) var(--sozanu_ptama) var(--sozanu_psaz) var(--sozanu_ctama);",
		"\tmargin: auto;",
		"\twidth: fit-content;",
		"\theight: fit-content;",
		"}",
		"@media (orientation: portrait) and (max-width: " + sost2Wak + ") {",
		"\t.sozanu.csaraSozanu {",
		"\t\ttop: auto;",
		"\t\tmargin: 0;",
		"\t\twidth: auto;",
		"\t}",
		"}",
		"@media (orientation: landscape) and (max-height: " + sost2Wak + ") {",
		"\t.sozanu.csaraSozanu {",
		"\t\tright: auto;",
		"\t\tmargin: 0;",
		"\t\theight: auto;",
		"\t}",
		"}",
	];
}

function kf2CssKp6te(): string[] {
	return [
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
		"\tbackground-color: " + tanek3ohe + ";",
		"\tborder-color: " + tanek3ohe + ";",
		"}",
		".kp6teThala:hover > ciihii {",
		"\tbackground-color: " + tanek3ohe + ";",
		"}",
		".kp6teThala.sukf2qu_thala {",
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
		...kf2KubaCss(tanekC2c2he, qaqun2),
		"}",
		".kp6teThala > ciihii {",
		"\ttransition: background-color " + pse12Puf2 + " ease;",
		"}",
		".kp6teThala.sukf2qu_thala > ciihii {",
		"\tbackground-color: " + tanek3ohe + ";",
		"}",
		".kp6teQatahaq > .kp6teThala > ciihii > span {",
		"\tblock-size: calc(" + qaqun2Puf2 + " * 4);",
		"\tinline-size: 100%;",
		"\tcolor: " + kef + ";",
		"\tplace-items: center;",
		"\tfont-size: " + KEF_PAL6.kp6te + "px;",
		"\tline-height: 1;",
		"\tdisplay: grid;",
		"}",
		".sukf2qu_thala :is(" + SUKF2QU_THALA_KEK_S2BANA.join(", ") + ") {",
		"\tborder-radius: " + sukf2quThala + ";",
		"}",
	];
}

function kf2CssThala(): string[] {
	return [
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
		"\tborder: calc(" + qaqun2M2m2 + " / 2) solid " + kf2Hac0zaniK2fe(kf2FlakKefKekWeh2(false)) + ";",
		"\tborder-radius: " + iitbe + ";",
		"\tpadding: " + qaqun2Sost2 + ";",
		"\tmin-block-size: calc(" + qaqun2Puf2 + " * 3);",
		"}",
		".flak:hover > summary, .flak[open] > summary {",
		"\tborder-color: " + kf2Hac0zaniK2fe(kf2FlakKefKekWeh2(true)) + ";",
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
		"\ttransform: scale(" + K2F_S2YOT2BA.flak + ");",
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
		"\tdisplay: grid;",
		"\tgrid-template-columns: repeat(auto-fit, minmax(min(100%, " + ARIIBA_M2M2 + "px), 1fr));",
		"\tgap: " + qaqun2Sost2 + ";",
		"\tmin-inline-size: 0;",
		"}",
		"ariiba > * {",
		"\tmin-inline-size: 0;",
		"\tbox-sizing: border-box;",
		"}",
		"ariiba > :is(" + ARIIBA_KSAKA + "), ariiba > :not(" + ARIIBA_KSAKA + "):is(:first-child, :is(" + ARIIBA_KSAKA + ") + *):is(:last-child, :has(+ :is(" + ARIIBA_KSAKA + "))) {",
		"\tgrid-column: 1 / -1;",
		"}",
		...kf2FlakaiCss("horizontal", "left", "right", ".tapufal, html[data-c2w2q^=\"horizontal\"]"),
		...kf2FlakaiCss("vertical", "top", "bottom", ".cepufal, html[data-c2w2q]:not([data-c2w2q^=\"horizontal\"])"),
	];
}

function kf2CssCat2ba(): string[] {
	return [
		"textarea, p[contenteditable=\"plaintext-only\"] {",
		"\talign-self: stretch;",
		"}",
		"p[contenteditable=\"plaintext-only\"]:empty::before {",
		"\tcolor: " + kefSost2 + ";",
		"\tcontent: attr(aria-label);",
		"}",
		"[lang=\"aih\"] .kz2subanani {",
		"\tdisplay: flex;",
		"}",
		".kz2subanani, .kz2subanani .cepufalxez {",
		"\tcolor: " + kefSost2 + ";",
		"\tpointer-events: none;",
		"}",
		".kek {",
		"\tdisplay: inline-block;",
		"\tpadding: " + qaqun2 + ";",
		"\tborder-radius: " + iitbe + ";",
		"}",
		"thala.thalaLaqazi {",
		"\tposition: fixed;",
		"\tz-index: 3;",
		"\tinset-inline-start: calc(" + qaqun2Puf2 + " + var(--tsel2sai_ctamasai));",
		"\tinset-block-end: calc(" + qaqun2Puf2 + " + var(--tsel2sai_psaz));",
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
		...kf2KubaCss(tanek, qaqun2),
		"}",
		"input[type=\"file\"]::file-selector-button {",
		"\tmargin-inline-end: " + qaqun2Sost2 + ";",
		...kf2KubaCss(tanek, qaqun2Sost2),
		"\tcolor: " + kef + ";",
		"\tfont-weight: bold;",
		"\ttransition: background-color " + pse12 + " ease;",
		"}",
		"input[type=\"file\"]::file-selector-button:hover {",
		"\tbackground-color: " + tanek3ohe + ";",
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
		"\tbackground-color: " + tanek3ohe + ";",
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
		"\tblock-size: " + vem2Pal6 + ";",
		"}",
		...kf2Vem2Css("to left", [ "html[dir=\"rtl\"]", "html[dir=\"rtl\"] .tapufal" ]),
		...kf2Vem2Css("to bottom", [ "vertical-rl", "vertical-lr", "sideways-rl" ].map((c2w2q) => "html:not([dir=\"rtl\"])[data-c2w2q=\"" + c2w2q + "\"]").concat("html[dir=\"rtl\"][data-c2w2q=\"sideways-lr\"]")),
		...kf2Vem2Css("to top", [ "vertical-rl", "vertical-lr", "sideways-rl" ].map((c2w2q) => "html[dir=\"rtl\"][data-c2w2q=\"" + c2w2q + "\"]").concat("html:not([dir=\"rtl\"])[data-c2w2q=\"sideways-lr\"]", "html:not([data-c2w2q]) .cepufal")),
		...kf2Vem2Css("to right", [ "html:not([dir=\"rtl\"]) .tapufal" ]),
		"input[type=\"range\"]::-webkit-slider-runnable-track {",
		"\tblock-size: " + qaqun2Puf2 + ";",
		"\tborder-radius: " + c2q + ";",
		"\toverflow: clip;",
		"}",
		...[ "::-webkit-slider-thumb", "::-moz-range-thumb" ].flatMap((kek) => [
			"input[type=\"range\"]" + kek + " {",
			"\tappearance: none;",
			"\tinline-size: " + qaqun2Puf2 + ";",
			"\tblock-size: " + qaqun2Puf2 + ";",
			"\tborder: none;",
			"\tborder-radius: 0;",
			"\tbackground: " + vem2Kek + ";",
			"\tbackground-position: center;",
			"\tbackground-size: 100% 100%;",
			"\ttransition: background-size " + pse12 + " ease;",
			"}",
			"input[type=\"range\"]:hover" + kek + " {",
			"\tbackground-size: " + K2F_S2YOT2BA.vem2 * 0o144 + "% " + K2F_S2YOT2BA.vem2 * 0o144 + "%, 100% 100%, 100% 100%;",
			"}",
		]),
		"input[type=\"range\"]::-webkit-slider-thumb {",
		"\tborder-image: " + vem2Kef + " 1 / 100vmax / 100vmax;",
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
		"\tinline-size: calc(" + kf2Hac0zaniK2fe("qaqun2_puf2") + " * 3);",
		"}",
		"input[type=\"color\"]::-webkit-color-swatch-wrapper {",
		"\tpadding: 0;",
		"}",
		...[ "::-webkit-color-swatch", "::-moz-color-swatch" ].flatMap((kek) => [
			"input[type=\"color\"]" + kek + " {",
			"\tborder: none;",
			"\tborder-radius: " + iitbe + ";",
			"}",
		]),
	];
}

function kf2CssTanek(): string[] {
	return [
		"cab6tem2 {",
		"\t--tem2ni: 0.625;",
		"\tappearance: none;",
		"\talign-self: stretch;",
		"}",
		"cab6tem2::before {",
		"\tcontent: \"\";",
		"\tbox-sizing: border-box;",
		"\tblock-size: calc(" + cab6tem2KekPal6 + " + " + qaqun2M2m2 + " * 2 + " + qaqun2M2m2 + " / 2);",
		"\tinline-size: calc(100% * var(--tem2ni));",
		"\ttransition: inline-size " + pse12M2m2 + " ease;",
		"}",
		"table {",
		"\tinline-size: 100%;",
		"\tbackground-color: " + tanekC2c2he + ";",
		"\tborder-radius: " + iitbe + ";",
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
		"\tborder-radius: " + iitbe + ";",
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
		"img, iframe, embed, canvas {",
		"\tborder-radius: " + iitbe + ";",
		"\tborder: " + sakpo + ";",
		"}",
		"img, iframe, embed {",
		"\tinline-size: 100%;",
		"\tblock-size: auto;",
		"\talign-self: center;",
		"}",
	];
}

function kf2CssThaweni(): string[] {
	return [
		"@media (prefers-color-scheme: light) {",
		"\t.tahaqkef {",
		"\t\tfilter: invert();",
		"\t}",
		"}",
		"@media (prefers-reduced-motion: reduce) {",
		"\t*, *::before, *::after {",
		"\t\tanimation-duration: " + K61E_SIIHABA.pse12Qun2 + "ms !important;",
		"\t\tanimation-iteration-count: 1 !important;",
		"\t\ttransition-duration: " + K61E_SIIHABA.pse12Qun2 + "ms !important;",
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
	];
}

function kf2CssNiitanu(): string[] {
	return [
		"#caqaxak2p2 {",
		"\tposition: fixed;",
		"\tz-index: 8;",
		"\tbox-sizing: border-box;",
		"\twriting-mode: horizontal-tb;",
		"\tleft: calc(" + qaqun2Puf2 + " + var(--tsel2sai_ctamasai));",
		"\tbottom: calc(" + qaqun2Puf2 + " + var(--tsel2sai_psaz));",
		"\tdisplay: flex;",
		"\tflex-wrap: nowrap;",
		"\tjustify-content: stretch;",
		"\talign-items: stretch;",
		"}",
		"#caqaxak2p2 > * {",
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
		"\tfont-size: " + KEF_PAL6.niitanu + "px;",
		"\tline-height: " + K61E_SIIHABA.kutsuqT2xa + ";",
		"\tpadding-inline: " + qaqun2Sost2 + ";",
		"\tpadding-block: " + qaqun2Sost2 + ";",
		"\tgap: 0 0.25em;",
		"}",
		"#caqaxak2p2 > * .cepufalxez {",
		"\tflex: 0 0 auto;",
		"\tmin-inline-size: auto;",
		"\twhite-space: nowrap;",
		"\tline-height: inherit;",
		"}",
		"@media (orientation: portrait) {",
		"\t#caqaxak2p2 {",
		"\t\tright: calc(" + qaqun2Puf2 + " + var(--tsel2sai_ptamasai));",
		"\t\tflex-direction: row;",
		"\t}",
		"\thtml:not([data-c2w2q^=\"horizontal\"], :has(#sax2zKuba)) #caqaxak2p2 > :has(.cepufalxez) {",
		"\t\tmax-inline-size: calc(" + KEF_PAL6.niitanu + "px * " + K61E_SIIHABA.kutsuqS2yot2ba + " * 2 + " + qaqun2Sost2 + " * 2);",
		"\t\tpadding-block: calc(" + kf2Hac0zaniK2fe("qaqun2_x2x2q") + " / 2);",
		"\t}",
		"\thtml[data-c2w2q=\"vertical-rl\"] #caqaxak2p2 > :has(.cepufalxez) {",
		"\t\tdirection: ltr;",
		"\t}",
		"}",
		"@media (orientation: landscape) {",
		"\t#caqaxak2p2 {",
		"\t\ttop: calc(" + qaqun2Puf2 + " + var(--tsel2sai_soza));",
		"\t\tflex-direction: column;",
		"\t}",
		"}",
		...[ "vertical-rl", "vertical-lr", "sideways-rl", "sideways-lr" ].flatMap((c2w2q) => [
			"html[data-c2w2q=\"" + c2w2q + "\"] #caqaxak2p2 > * {",
			"\twriting-mode: " + c2w2q + ";",
			"}",
		]),
	];
}

const CSS_HATE_CSARA: ReadonlyArray<() => string[]> = [
	kf2CssSaxeni,
	kf2CssKef,
	kf2CssCa12na,
	kf2CssSozanu,
	kf2CssKp6te,
	kf2CssThala,
	kf2CssCat2ba,
	kf2CssTanek,
	kf2CssThaweni,
	kf2CssNiitanu,
];

const SUKF2QU_THALA_KEK_S2BANA: readonly string[] = [ "thala", "ciihii", ".cakaxa", ".c2w2qkuba", "table", "canvas", "img", "video", "iframe", "embed" ];
const SOZANU_S2BANA = ".sozanu, .n2tase, .thalaLaqazi, .falkefucak2ba";

function kf2T2l2Css(): string {
	const t2l2 = kf2Hac0zaniK2fe("t2l2_geles");
	const ch2ni = kf2Hac0zaniK2fe("ch2ni");
	const ch2niWeh2 = kf2Hac0zaniK2fe("ch2ni_weh2");
	const n2taseWeh2 = "var(--n2taseWeh2, " + kf2Hac0zaniK2fe("tanek_c2c2he") + ")";
	const sozanuT2l2 = "html[data-t2l2=\"tahaq\"][data-t2l2-s2yot2ba=\"t2l2\"] :is(" + SOZANU_S2BANA + ")";
	const hac0zani = [
		"html[data-t2l2=\"tahaq\"] {",
		"\tbackground-color: " + t2l2 + ";",
		"}",
		"html[data-t2l2=\"tahaq\"] body,",
		"html[data-t2l2=\"tahaq\"] #sax2zKuba,",
		"html[data-t2l2=\"tahaq\"] #sax2zQaxem2 {",
		"\tbackground-color: transparent;",
		"}",
		"html[data-t2l2=\"tahaq\"] body {",
		"\t-webkit-text-stroke: " + K61E_SIIHABA.catu5ekPal6 * 0o2 + "px " + kf2Hac0zaniK2fe("t2l2_w2d2") + ";",
		"\tpaint-order: stroke fill;",
		"}",
		"html[data-t2l2=\"tahaq\"] svg {",
		"\tpaint-order: normal;",
		"}",
		"html[data-t2l2=\"tahaq\"] body::before {",
		"\tcontent: \"\";",
		"\tposition: fixed;",
		"\tinset: calc(" + kf2Hac0zaniK2fe("qaqun2_puf2") + " * -4);",
		"\tz-index: -1;",
		"\tpointer-events: none;",
		"\tbackground-image: var(--t2l2_tahaq, none);",
		"\tbackground-position: center;",
		"\tbackground-size: cover;",
		"\tbackground-repeat: no-repeat;",
		"}",
		"html[data-t2l2=\"tahaq\"][data-t2l2-s2yot2ba=\"t2l2\"] body::before {",
		"\tfilter: " + ch2ni + ";",
		"\ttransform: scale(" + CH2NI_S2YOT2BA + ");",
		"}",
		"html[data-t2l2=\"tahaq\"][data-t2l2-s2yot2ba=\"t2l2\"] body::after {",
		"\tcontent: \"\";",
		"\tposition: fixed;",
		"\tinset: 0;",
		"\tz-index: -1;",
		"\tpointer-events: none;",
		"\tbackground-image: " + ch2niWeh2 + ";",
		"}",
		sozanuT2l2 + " {",
		"\tisolation: isolate;",
		"\tscale: none;",
		"\tclip-path: inset(0 round var(--iitbe));",
		"\t-webkit-backdrop-filter: none;",
		"\tbackdrop-filter: none;",
		"\toutline: " + kf2Hac0zaniK2fe("catu5ek_xaqa") + ";",
		"\toutline-offset: calc(" + kf2Hac0zaniK2fe("qaqun2_m2m2") + " / -4);",
		"}",
		"html[data-t2l2=\"tahaq\"][data-t2l2-s2yot2ba=\"t2l2\"] .sozanu {",
		"\ttransition-property: clip-path, opacity, visibility;",
		"}",
		"html[data-t2l2=\"tahaq\"][data-t2l2-s2yot2ba=\"t2l2\"] .sozanu:not(.a3e) {",
		"\tclip-path: inset(50% round var(--iitbe));",
		"}",
		sozanuT2l2 + "::before {",
		"\tcontent: \"\";",
		"\tposition: fixed;",
		"\tinset: calc(" + kf2Hac0zaniK2fe("qaqun2_puf2") + " * -4);",
		"\tz-index: -1;",
		"\tpointer-events: none;",
		"\tbackground: linear-gradient(" + n2taseWeh2 + ", " + n2taseWeh2 + "), " + ch2niWeh2 + ", var(--t2l2_tahaq, none) center / cover no-repeat " + t2l2 + ";",
		"\tfilter: " + ch2ni + ";",
		"\ttransform: scale(" + CH2NI_S2YOT2BA + ");",
		"}",
	];
	const tanekSiihaba = HAC0ZANI_CSARA.filter((hac0zani) => kf2Hac0zaniT2l2(hac0zani));
	const s2banaHat = new Set<string>();
	for ( const hac0zani of tanekSiihaba.filter((hac0zaniKek) => !hac0zaniKek.saxeHac0zani) ) {
		for ( const s2bana of kf2Hac0zaniS2bana(hac0zani).s2bana ) {
			s2banaHat.add(s2bana);
		}
	}
	hac0zani.push("html[data-t2l2=\"tahaq\"] :is(" + SOZANU_S2BANA + ", " + Array.from(s2banaHat).filter((s2bana) => !s2bana.includes("::")).join(", ") + ") {", "\t-webkit-text-stroke-width: 0;", "}");
	const ch2niKekS2bana = ":where(:not(" + SOZANU_S2BANA + ", :is(" + Array.from(s2banaHat).join(", ") + ") *))";
	const s2banaKek = "html[data-t2l2=\"tahaq\"][data-t2l2-s2yot2ba=\"kek\"] ";
	const ch2niHate = new Map<string, string[]>();
	const kf2Ch2niS2bana = (s2banaCsara: readonly string[], ksaka: string, weh2: string, iitbe?: string) => {
		const hunani = [
			"\tbackground-image: linear-gradient(" + kf2Hac0zaniK2fe(weh2) + ", " + kf2Hac0zaniK2fe(weh2) + "), " + ch2niWeh2 + ";",
			...(iitbe ? [ "\tborder-radius: " + kf2Hac0zaniK2fe(iitbe) + ";" ] : []),
		].join("\n");
		const hate = ksaka + "\n" + hunani;
		ch2niHate.set(hate, [ ...(ch2niHate.get(hate) ?? []), ...s2banaCsara.filter((sak) => !sak.includes("::")) ]);
	};
	const ch2niHac0zani = tanekSiihaba.filter((hac0zani) => hac0zani.ksakaLa3os !== "vem2");
	for ( const hac0zani of ch2niHac0zani ) {
		if ( !hac0zani.saxeHac0zani ) kf2Ch2niS2bana(kf2Hac0zaniS2bana(hac0zani).s2bana, "hunani", hac0zani.weh2);
	}
	kf2Ch2niS2bana([ "#sax2zQam2", "#sax2zCac2w2q" ], "hunani", "tanek_sost2");
	for ( const hac0zani of ch2niHac0zani ) {
		if ( hac0zani.weh2Saxeni && !hac0zani.saxeHac0zani ) kf2Ch2niS2bana(kf2Hac0zaniS2bana(hac0zani).saxeni, "saxeni", hac0zani.weh2Saxeni);
	}
	kf2Ch2niS2bana([ "#sax2zQam2.xcanata" ], "saxeni", "tanek_3ohe");
	for ( const hac0zani of ch2niHac0zani ) {
		if ( hac0zani.weh2C2x ) kf2Ch2niS2bana(kf2Hac0zaniS2bana(hac0zani).c2x, "c2x", hac0zani.weh2C2x, hac0zani.iitbeC2x);
	}
	const ch2niCsara = [ ...ch2niHate ].filter(([ , s2banaCsara ]) => s2banaCsara.length > 0);
	hac0zani.push(
		s2banaKek + "input[type=\"range\"]" + ch2niKekS2bana + " {",
		"\t-webkit-backdrop-filter: " + ch2ni + " brightness(0.375);",
		"\tbackdrop-filter: " + ch2ni + " brightness(0.375);",
		"}",
		s2banaKek + ":where(" + ch2niCsara.filter(([ hate ]) => hate.startsWith("hunani")).flatMap(([ , s2banaCsara ]) => s2banaCsara).join(", ") + ")" + ch2niKekS2bana + " {",
		"\t-webkit-backdrop-filter: " + ch2ni + ";",
		"\tbackdrop-filter: " + ch2ni + ";",
		"\tbackground-color: transparent;",
		"}",
		...ch2niCsara.flatMap(([ hate, s2banaCsara ]) => [
			s2banaKek + ":where(" + s2banaCsara.join(", ") + ")" + ch2niKekS2bana + " {",
			hate.slice(hate.indexOf("\n") + 0o1),
			"}",
		]),
	);
	return hac0zani.join("\n");
}

function kf2CssK2f(): string {
	const qaqun2Sost2 = kf2Hac0zaniK2fe("qaqun2_sost2");
	const qaqun2X2x2q = kf2Hac0zaniK2fe("qaqun2_x2x2q");
	const hac0zaniCsara = [
		"body:has(> #caqaxak2p2) {",
		"\tpadding: " + qaqun2Sost2 + ";",
		"}",
		"html[data-caqaxak2p2=\"portrait\"] body:has(> #caqaxak2p2) {",
		"\tpadding-bottom: calc(" + qaqun2Sost2 + " + var(--caqaxak2p2Qaqun2, 0px));",
		"}",
		"html[data-caqaxak2p2=\"landscape\"] body:has(> #caqaxak2p2) {",
		"\tpadding-left: calc(" + qaqun2Sost2 + " + var(--caqaxak2p2Qaqun2, 0px));",
		"}",
		"body:has(> #caqaxak2p2) > h1 {",
		"\tmargin: 0;",
		"}",
		"[data-ca12na] > button {",
		"\tflex: 1 1 0;",
		"\tmin-inline-size: 0;",
		"}",
		"#s2banaKanta {",
		"\tbox-sizing: border-box;",
		"\tinline-size: " + K61E_SIIHABA.laqazSefini + "px;",
		"\talign-self: center;",
		"}",
		"html:not([data-c2w2q=\"horizontal-tb\"]):not([data-c2w2q=\"horizontal-bt\"]) #s2banaKanta {",
		"\tinline-size: " + K61E_SIIHABA.laqazL6da + "px;",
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
		`#sax2zKuba {
	position: fixed;
	inset: var(--tsel2sai_soza, 0px) var(--tsel2sai_ptamasai, 0px) var(--tsel2sai_psaz, 0px) var(--tsel2sai_ctamasai, 0px);
	overflow: hidden;
	background-color: var(--t2l2_geles);
	writing-mode: horizontal-tb;
	user-select: none;
}
@media (orientation: portrait) {
	#sax2zKuba {
		inset-block-end: calc(var(--qaqun2_puf2) * 2 + var(--caqaxak2p2Lha, 0px) + var(--tsel2sai_psaz, 0px));
	}
}
@media (orientation: landscape) {
	#sax2zKuba {
		inset-inline-start: calc(var(--qaqun2_puf2) * 2 + var(--caqaxak2p2Wela, 0px) + var(--tsel2sai_ctamasai, 0px));
	}
}
#sax2zQaxem2 {
	position: absolute;
	inset: 0;
	overflow: hidden;
}
#sax2zQahuna {
	position: absolute;
	inset: 0;
	pointer-events: none;
	box-shadow: inset 0 0 calc(var(--qaqun2_puf2) * 16) var(--netanek);
}
#sax2zKek {
	position: absolute;
	inline-size: calc(var(--qaqun2_sost2) * 2);
	block-size: calc(var(--qaqun2_sost2) * 2);
	background-color: var(--kp6te_sweweh2);
	border: var(--catu5ek_xaqa);
	border-radius: var(--qaqun2_m2m2);
	transform: rotate(45deg);
	pointer-events: none;
}
#sax2zQam2 {
	position: absolute;
	inline-size: calc(var(--qaqun2_puf2) * 4);
	block-size: calc(var(--qaqun2_puf2) * 4);
	background-color: var(--tanek_sost2);
	border: var(--catu5ek_p2sa);
	border-radius: var(--iitbe);
	pointer-events: none;
}
#sax2zQam2.xcanata {
	background-color: var(--tanek_3ohe);
	border-color: var(--kp6te_sweweh2);
}
#sax2zCan2k {
	position: absolute;
	top: 50%;
	left: 50%;
	opacity: ${CAN2K.w2d2};
	pointer-events: none;
}
#sax2zCan2k::before, #sax2zCan2k::after {
	content: "";
	position: absolute;
	background: var(--kp6te_sweweh2);
	border-radius: ${CAN2K.iitbe}px;
}
#sax2zCan2k::before {
	width: ${CAN2K.wak}px;
	height: ${CAN2K.l6da}px;
	top: -${CAN2K.iitbe}px;
	left: calc((var(--qaqun2_sost2) + ${CAN2K.wak}px) / -2);
	box-shadow: var(--qaqun2_sost2) 0 0 var(--kp6te_sweweh2);
}
#sax2zCan2k::after {
	width: ${CAN2K.l6da}px;
	height: ${CAN2K.wak}px;
	top: calc((var(--qaqun2_sost2) + ${CAN2K.wak}px) / -2);
	left: -${CAN2K.iitbe}px;
	box-shadow: 0 var(--qaqun2_sost2) 0 var(--kp6te_sweweh2);
}
#sax2zCac2w2q {
	position: absolute;
	z-index: 3;
	inline-size: calc(var(--qaqun2_puf2) * ${CA12NA_KANTO_PAL6} + var(--qaqun2_x2x2q));
	block-size: calc(var(--qaqun2_puf2) * ${CA12NA_KANTO_PAL6} + var(--qaqun2_x2x2q));
	display: grid;
	place-items: center;
	overflow: hidden;
	background-color: var(--tanek_sost2);
	border: var(--catu5ek_xaqa);
	border-radius: var(--iitbe);
	cursor: pointer;
	touch-action: manipulation;
}
#sax2zCac2w2q span {
	color: var(--kp6te_sweweh2);
	-webkit-text-stroke: 2px var(--t2l2_geles);
	paint-order: stroke fill;
	text-shadow: 0 0 2px var(--t2l2_geles);
}
.sax2zKamaPe, #sax2zCa12naHate button, #sax2zN2tanuHate button {
	min-block-size: 0;
}
.sax2zKamaPe {
	position: absolute;
	z-index: 5;
	inline-size: calc(var(--qaqun2_puf2) * ${CA12NA_KANTO_PAL6} + var(--qaqun2_m2m2));
	block-size: calc(var(--qaqun2_puf2) * ${CA12NA_KANTO_PAL6} + var(--qaqun2_m2m2));
	display: flex;
	flex-wrap: wrap;
	place-content: center;
	gap: 0 calc(var(--qaqun2_m2m2) / 2);
	overflow: hidden;
	box-sizing: border-box;
	padding: 2px;
	background-color: var(--tanek_sost2);
	border: var(--catu5ek_xaqa);
	border-radius: var(--iitbe);
	color: var(--kp6te_sweweh2);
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
#sax2zRaqa {
	position: absolute;
	display: grid;
	place-items: end center;
	pointer-events: auto;
	touch-action: none;
}
#sax2zRaqa thala {
	position: relative;
	inline-size: calc(var(--qaqun2_puf2) * 8);
	block-size: calc(var(--qaqun2_puf2) * 8);
	border: var(--catu5ek_xaqa);
	padding: 0;
}
#sax2zTik {
	position: absolute;
	inset: 0;
	margin: auto;
	inline-size: calc(var(--qaqun2_puf2) * 2 + var(--qaqun2_sost2));
	block-size: calc(var(--qaqun2_puf2) * 2 + var(--qaqun2_sost2));
	border-radius: var(--iitbe);
	background-color: var(--tanek_sost2);
	border: var(--catu5ek_xaqa);
	pointer-events: none;
}
#sax2zRaqa thala.sahax #sax2zTik {
	background-color: var(--tanek_3ohe);
}
#sax2zCa12naHate {
	position: absolute;
	display: flex;
	flex-direction: column;
	gap: var(--qaqun2_x2x2q);
	pointer-events: none;
}
#sax2zCa12naHate button {
	inline-size: calc(var(--qaqun2_puf2) * ${CA12NA_KANTO_PAL6} + var(--qaqun2_m2m2));
	block-size: calc(var(--qaqun2_puf2) * ${CA12NA_KANTO_PAL6} + var(--qaqun2_m2m2));
	pointer-events: auto;
}
#sax2zCa12naKama {
	opacity: 0;
	pointer-events: none;
	transition: opacity var(--pse12_sost2) ease;
}
#sax2zCa12naKama.laqazi {
	opacity: 1;
	pointer-events: auto;
}
#sax2zX2pa {
	position: absolute;
	z-index: 3;
	display: block;
	box-sizing: border-box;
	border: var(--catu5ek_xaqa);
	translate: -50% 0;
	scale: 0;
	padding: var(--qaqun2_x2x2q) var(--qaqun2_puf2);
	border-radius: var(--iitbe);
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
#sax2zX2pa.laqazi {
	scale: 1;
	opacity: 1;
	pointer-events: auto;
}
html[data-c2w2q="vertical-rl"] #sax2zX2pa {
	writing-mode: vertical-rl;
}
html[data-c2w2q="vertical-lr"] #sax2zX2pa {
	writing-mode: vertical-lr;
}
html[data-c2w2q="sideways-rl"] #sax2zX2pa {
	writing-mode: sideways-rl;
}
html[data-c2w2q="sideways-lr"] #sax2zX2pa {
	writing-mode: sideways-lr;
}
html[data-c2w2q="vertical-rl"] #sax2zX2pa,
html[data-c2w2q="vertical-lr"] #sax2zX2pa,
html[data-c2w2q="sideways-rl"] #sax2zX2pa,
html[data-c2w2q="sideways-lr"] #sax2zX2pa {
	max-inline-size: calc(var(--qaqun2_puf2) * 8);
	max-block-size: calc(100% - var(--qaqun2_puf2) * 4);
}
.sax2zN2tanu {
	position: absolute;
	z-index: 9;
	inline-size: min(304px, 44%);
	scale: 0;
	opacity: 0;
	pointer-events: none;
	transition: scale var(--pse12_sost2) ease, opacity var(--pse12_sost2) ease;
}
.sax2zN2tanu.laqazi {
	scale: 1;
	opacity: 1;
	pointer-events: auto;
}
.sax2zN2tanu > ksaka {
	background: none;
	border: none;
	padding: 0;
	-webkit-backdrop-filter: none;
	backdrop-filter: none;
}
#sax2zN2tanuSoza {
	translate: -50% 0;
}
#sax2zN2tanuSaxe, #sax2zN2tanu3akak {
	translate: 0 -50%;
}
#sax2zN2tanuHate {
	position: absolute;
	z-index: 8;
	display: flex;
	flex-direction: column;
	gap: var(--qaqun2_x2x2q);
}
#sax2zN2tanuHate button {
	inline-size: calc(var(--qaqun2_puf2) * 2);
	block-size: calc(var(--qaqun2_puf2) * 2);
	padding: 0;
}`,
	];
	return hac0zaniCsara.join("\n");
}
