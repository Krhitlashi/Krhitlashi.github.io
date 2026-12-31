// ⟪ ſɭʞɹ ʌ ɭ(ᴜͷ̗ ſɭɹ ⟅ 🎮 ⟫

import { ARIIBA_M2M2, CA12NA_KANTO_PAL6, CA12NA_PAL6, CAN2K, KANTO_SOZANU_QAQUN2, kf2Hac0zaniK2fe } from "../ſɭʞɹ ſ͕ɭɜ ı],ᴜ.ts";

const puf2 = kf2Hac0zaniK2fe("qaqun2_puf2");
const sost2 = kf2Hac0zaniK2fe("qaqun2_sost2");
export const kantoSozanuQaqun2 = kf2Hac0zaniK2fe(KANTO_SOZANU_QAQUN2);
const x2x2q = kf2Hac0zaniK2fe("qaqun2_x2x2q");
const tanek = kf2Hac0zaniK2fe("tanek_sost2");
const tanek3ohe = kf2Hac0zaniK2fe("tanek_3ohe");
const kef = kf2Hac0zaniK2fe("kp6te_sweweh2");
const catu5ek = kf2Hac0zaniK2fe("catu5ek_xaqa");
const iitbe = kf2Hac0zaniK2fe("iitbe");
const pse12 = kf2Hac0zaniK2fe("pse12_sost2");
const pse12Puf2 = kf2Hac0zaniK2fe("pse12_puf2");

export const RAQA_PAL6 = CA12NA_PAL6 + "px";
const RAQA_QAQUN2 = "(" + RAQA_PAL6 + " + " + x2x2q + ")";
const THALA_RAQA = ":is(.sozanu, .thalaLaqazi)";
export const KAMAKUBA_KANTA = "kamakuba > img ~ maxema";
export const KANTO_HAT = { soza: "top", psaz: "bottom", ctama: "left", ptama: "right" } as const;
export type Kanto = keyof typeof KANTO_HAT;
export const KANTO_CSARA = Object.keys(KANTO_HAT) as Kanto[];
export const KANTO_NEK2: Record<Kanto, Kanto> = { soza: "psaz", psaz: "soza", ctama: "ptama", ptama: "ctama" };

export function kf2K2fCss(...csara: string[][]): string {
	return "\ttransition: " + csara.flatMap(( [ pse12Kek, ...ksakaCsara ] ) => ksakaCsara.map(( ksaka ) => ksaka + " " + pse12Kek + " ease")).join(", ") + ";";
}

export function kf2SozanuQaqun2(): string[] {
	return [ "soza", "ptamasai", "psaz", "ctamasai" ].map((kanto) => "\t--sozanu_" + kanto.replace("sai", "") + ": calc(" + kantoSozanuQaqun2 + " + var(--tsel2sai_" + kanto + ", 0px));");
}

export function kf2RaqaQaqun2Css(): string[] {
	return [
		".sozanu, [data-raqa] {",
		...kf2SozanuQaqun2(),
		"}",
		"@media (orientation: portrait) {",
		"\t.sozanu, [data-raqa] {",
		"\t\t--sozanu_psaz: calc(" + kantoSozanuQaqun2 + " + var(--tsel2sai_psaz, 0px) + var(--caqaxak2p2Qaqun2, 0px));",
		"\t}",
		"}",
		"@media (orientation: landscape) {",
		"\t.sozanu, [data-raqa] {",
		"\t\t--sozanu_ctama: calc(" + kantoSozanuQaqun2 + " + var(--tsel2sai_ctamasai, 0px) + var(--caqaxak2p2Qaqun2, 0px));",
		"\t}",
		"}",
	];
}

function kf2RaqaHate(s2bana: string, kanto: Kanto, qaqun2: string): string[] {
	const kf2Hate = (s2banaKek: string, kantoKek: Kanto): string[] => [
		s2banaKek + " {",
		"\t" + KANTO_HAT[kantoKek] + ": " + qaqun2.replace(/KANTO/g, "var(--sozanu_" + kantoKek + ")") + ";",
		"\t" + KANTO_HAT[KANTO_NEK2[kantoKek]] + ": auto;",
		"}",
	];
	if ( kanto === "soza" || kanto === "psaz" ) return kf2Hate(s2bana, kanto);
	return [
		...kf2Hate("html:not([dir=\"rtl\"]) " + s2bana, kanto),
		...kf2Hate("html[dir=\"rtl\"] " + s2bana, KANTO_NEK2[kanto]),
	];
}

function kf2RaqaCss(): string[] {
	const ca12naKek = (raqa: string): string => ":has(> :is(button, sabosuc2w2q)[data-raqa=\"" + raqa + "\"]) > ";
	const nek2Qaqun2 = "calc(KANTO + " + RAQA_QAQUN2 + ")";
	return [
		":where([data-raqa]:not(kamakuba, .sozanu)) {",
		"\tposition: fixed;",
		"\tz-index: 5;",
		"}",
		"thala[data-raqa]:not(.sozanu, .thalaLaqazi) {",
		"\tz-index: 5;",
		"\tbox-sizing: border-box;",
		"\tjustify-content: safe center;",
		"\tmax-width: calc(100% - " + kantoSozanuQaqun2 + " * 2);",
		"\tmax-height: calc(100% - " + kantoSozanuQaqun2 + " * 2);",
		"\toverflow: auto;",
		"}",
		"thala[data-raqa] > button {",
		"\tflex: none;",
		"}",
		...KANTO_CSARA.flatMap((kanto) => kf2RaqaHate("[data-raqa~=\"" + kanto + "\"]:not(kamakuba)", kanto, "KANTO")),
		":is([data-raqa=\"soza\"], [data-raqa=\"psaz\"], [data-raqa=\"sost2\"]):not(kamakuba) {",
		"\tleft: 50%;",
		"\ttranslate: -50% 0;",
		"}",
		":is([data-raqa=\"ctama\"], [data-raqa=\"ptama\"], [data-raqa=\"sost2\"]):not(kamakuba) {",
		"\ttop: 50%;",
		"\ttranslate: 0 -50%;",
		"}",
		"[data-raqa=\"sost2\"]:not(kamakuba) {",
		"\ttranslate: -50% -50%;",
		"}",
		...[ "soza ctama", "soza ptama", "psaz ctama", "psaz ptama" ].flatMap((raqa) => {
			const kanto = raqa.split(" ")[0o0] as Kanto;
			return kf2RaqaHate(ca12naKek(raqa) + THALA_RAQA + "[data-raqa=\"" + raqa + "\"]", kanto, nek2Qaqun2);
		}),
		...kf2RaqaHate(":has(> button[data-raqa~=\"psaz\"]) > .thalaLaqazi[data-raqa=\"psaz\"]", "psaz", nek2Qaqun2),
		":is(.ts2na, :has(> caqaxema[data-raqa~=\"psaz\"]:not([data-ts2na]))) > .thalaLaqazi[data-raqa=\"psaz\"] {",
		"\tbottom: calc(var(--sozanu_psaz) + " + puf2 + " * 8 + " + x2x2q + ");",
		"}",
		...([ "ctama", "ptama" ] as const).flatMap((kanto) => [
			...kf2RaqaHate(ca12naKek(kanto) + THALA_RAQA + "[data-raqa=\"" + kanto + "\"]", kanto, nek2Qaqun2),
			...[ "soza ", "psaz " ].flatMap((raqa) => kf2RaqaHate(":has(> button[data-raqa=\"" + raqa + kanto + "\"]) > sabosuc2w2q[data-raqa=\"" + raqa + kanto + "\"]", kanto, nek2Qaqun2)),
		]),
		".sozanu[data-raqa] {",
		"\tinline-size: min(calc(100% - var(--sozanu_ctama) - var(--sozanu_ptama)), calc(" + ARIIBA_M2M2 + "px + " + puf2 + " * 2));",
		"\tmax-height: calc(100% - var(--sozanu_soza) - var(--sozanu_psaz) - " + RAQA_QAQUN2 + ");",
		"}",
		":is(button, sabosuc2w2q)[data-raqa], sabosuc2w2q[data-raqa] > button {",
		"\tflex: none;",
		"\tbox-sizing: border-box;",
		"\tinline-size: " + RAQA_PAL6 + ";",
		"\tmin-block-size: " + RAQA_PAL6 + ";",
		"}",
		"button[data-raqa], sabosuc2w2q[data-raqa] > button {",
		"\tflex-direction: column;",
		"\tgap: 0;",
		"\tpadding: 0;",
		"\toverflow: hidden;",
		"\ttext-align: center;",
		"}",
		"sabosuc2w2q[data-raqa] {",
		"\twriting-mode: horizontal-tb;",
		"\tflex-flow: column nowrap;",
		"\tpointer-events: none;",
		"}",
		"sabosuc2w2q[data-raqa~=\"soza\"] {",
		"\tflex-direction: row;",
		"\tinline-size: auto;",
		"}",
		"sabosuc2w2q[data-raqa] > button {",
		"\tpointer-events: auto;",
		"}",
	];
}

function kf2KamakubaCss(): string[] {
	return [
		"kamakuba, hunanu {",
		"\tdisplay: block;",
		"\tposition: absolute;",
		"\tinset: 0;",
		"\tpointer-events: none;",
		"}",
		"body > :is(kamakuba, hunanu) {",
		"\tposition: fixed;",
		"}",
		":is(body, kamakuba, body > ciihii, cac2w2q) > canvas, kamakuba > img {",
		"\tposition: absolute;",
		"\tinset: 0;",
		"\tinline-size: 100%;",
		"\tblock-size: 100%;",
		"\tborder: none;",
		"\tborder-radius: 0;",
		"\tobject-fit: cover;",
		"}",
		"body > canvas {",
		"\tposition: fixed;",
		"}",
		":is(body, kamakuba, body > ciihii) > canvas {",
		"\ttouch-action: none;",
		"\tpointer-events: auto;",
		"\tcursor: grab;",
		"}",
		":is(body, kamakuba, body > ciihii) > canvas:active {",
		"\tcursor: grabbing;",
		"}",
		"ciihii:has(> kamakuba), body > ciihii:has(> canvas) {",
		"\tposition: relative;",
		"\tflex: 1 1 0;",
		"\tmin-block-size: calc(" + puf2 + " * 8);",
		"\tpadding: 0;",
		"\toverflow: hidden;",
		"}",
		"hunanu {",
		"\tz-index: 2;",
		"\tbox-shadow: inset 0 0 calc(" + puf2 + " * 16) " + kf2Hac0zaniK2fe("netanek") + ";",
		kf2K2fCss([ pse12Puf2, "opacity" ]),
		"}",
		"kamakuba[data-raqa] {",
		"\tz-index: 4;",
		"\topacity: 0;",
		"}",
		"kamakuba[data-raqa=\"soza\"] {",
		"\tbackground: radial-gradient(88% 68% at 50% 37.5%, " + tanek + ", transparent 68%);",
		"}",
		"kamakuba[data-raqa=\"psaz\"] {",
		"\tbackground: radial-gradient(88% 68% at 50% 62.5%, " + tanek3ohe + ", transparent 68%);",
		"}",
		"kamakuba.n2tase {",
		"\tz-index: 8;",
		"\tdisplay: flex;",
		"\talign-items: center;",
		"\tjustify-content: center;",
		"\topacity: 0;",
		"\tvisibility: hidden;",
		kf2K2fCss([ pse12Puf2, "opacity", "visibility" ]),
		"}",
		"kamakuba.n2tase.laqazi {",
		"\topacity: 1;",
		"\tvisibility: visible;",
		"\tpointer-events: auto;",
		"}",
		"html[data-t2l2=\"tahaq\"][data-t2l2-s2yot2ba=\"t2l2\"] kamakuba.n2tase {",
		"\tclip-path: none;",
		"\toutline: none;",
		"}",
		"kamakuba.n2tase > maxema {",
		"\tposition: relative;",
		"\tbox-sizing: border-box;",
		"\tjustify-content: safe center;",
		"\tpadding: " + kantoSozanuQaqun2 + ";",
		"}",
		KAMAKUBA_KANTA + " {",
		"\tbackground: " + kf2Hac0zaniK2fe("ch2ni_weh2") + ";",
		"}",
		":where(thala, ciihii) > canvas {",
		"\talign-self: center;",
		"\twidth: min(calc(" + puf2 + " * 27), 64vw);",
		"\theight: auto;",
		"}",
		":is(button, sabosuc2w2q) > img {",
		"\tflex: none;",
		"\tinline-size: " + RAQA_PAL6 + ";",
		"}",
		"body > ciihii:has(> canvas) {",
		"\tflex: none;",
		"\talign-self: center;",
		"\tinline-size: min(100%, calc(" + ARIIBA_M2M2 + "px * 3 + " + puf2 + " * 7));",
		"\taspect-ratio: 16 / 9;",
		"}",
		":is(body.cepufal, html[data-c2w2q]:not([data-c2w2q^=\"horizontal\"]) > body) > ciihii:has(> canvas) {",
		"\taspect-ratio: 9 / 16;",
		"}",
		"body > canvas ~ ariiba {",
		"\tposition: fixed;",
		"\tz-index: 3;",
		"\tinset: " + kantoSozanuQaqun2 + ";",
		"\tpointer-events: none;",
		"}",
		"body:has(> :is(kofa, kamakuba)) {",
		"\toverflow: hidden;",
		"\toverscroll-behavior: none;",
		"\ttouch-action: manipulation;",
		"}",
		"body > canvas ~ sabosuc2w2q[data-raqa] {",
		"\tz-index: 2;",
		"}",
		"body > canvas ~ ariiba, body > canvas ~ ariiba > ariiba {",
		"\tdisplay: flex;",
		"\tflex-direction: column;",
		"\talign-items: flex-start;",
		"\tmin-block-size: 0;",
		"}",
		"body > canvas ~ ariiba .n2tase {",
		"\tbox-sizing: border-box;",
		"\tpointer-events: auto;",
		"}",
		"body > canvas ~ ariiba > *, body > canvas ~ ariiba > ariiba > * {",
		"\tmax-inline-size: 100%;",
		"}",
		"body > canvas ~ ariiba .cakaxa {",
		"\tflex: none;",
		"}",
		"body > canvas ~ ariiba thala.n2tase {",
		"\tflex: 0 1 auto;",
		"\tinline-size: min(100%, calc(" + ARIIBA_M2M2 + "px + " + puf2 + " * 13));",
		"\tmax-block-size: calc(" + ARIIBA_M2M2 + "px * 2);",
		"\toverflow: auto;",
		"}",
		"maxema > maxema:not(.kp6teQatahaq) {",
		"\tmin-block-size: min(100%, " + ARIIBA_M2M2 + "px);",
		"}",
		"kamakuba cab6tem2 {",
		"\tflex: none;",
		"\talign-self: center;",
		"\tinline-size: min(calc(" + puf2 + " * 14), 48%);",
		"}",
	];
}

function kf2Can2kCss(): string[] {
	return `can2k {
	position: absolute;
	z-index: 3;
	top: 50%;
	left: 50%;
	opacity: 0;
	pointer-events: none;
	transition: opacity ${pse12Puf2} ease;
}
can2k.laqazi {
	opacity: ${CAN2K.w2d2};
}
can2k::before, can2k::after {
	content: "";
	position: absolute;
	background: ${kef};
	border-radius: ${CAN2K.iitbe}px;
}
can2k::before {
	width: ${CAN2K.wak}px;
	height: ${CAN2K.l6da}px;
	top: -${CAN2K.iitbe}px;
	left: calc((${sost2} + ${CAN2K.wak}px) / -2);
	box-shadow: ${sost2} 0 0 ${kef};
}
can2k::after {
	width: ${CAN2K.l6da}px;
	height: ${CAN2K.wak}px;
	top: calc((${sost2} + ${CAN2K.wak}px) / -2);
	left: -${CAN2K.iitbe}px;
	box-shadow: 0 ${sost2} 0 ${kef};
}
cac2w2q {
	position: relative;
	box-sizing: border-box;
	writing-mode: horizontal-tb;
	inline-size: ${RAQA_PAL6};
	block-size: ${RAQA_PAL6};
	display: grid;
	place-items: center;
	overflow: hidden;
	background-color: ${tanek};
	border: ${catu5ek};
	border-radius: ${iitbe};
	cursor: pointer;
	touch-action: manipulation;
}
cac2w2q[data-raqa] {
	position: fixed;
}
cac2w2q > div {
	position: absolute;
	inset: 0;
	will-change: transform;
}
cac2w2q span {
	-webkit-text-stroke: 2px ${kf2Hac0zaniK2fe("t2l2_geles")};
	paint-order: stroke fill;
}
kamakuba > cac2w2q[data-raqa] {
	inline-size: calc(${puf2} * 5);
	block-size: calc(${puf2} * 5);
	margin: ${x2x2q};
	border-radius: calc(${puf2} * 1.5);
	rotate: 45deg;
	pointer-events: none;
}
kamakuba > cac2w2q[data-raqa] > canvas {
	rotate: -45deg;
}
caqaxema {
	display: block;
	writing-mode: horizontal-tb;
	pointer-events: auto;
	touch-action: none;
}
caqaxema > thala {
	position: relative;
	box-sizing: border-box;
	inline-size: calc(${puf2} * 8);
	block-size: calc(${puf2} * 8);
	padding: 0;
}
caqaxema > thala > ciihii {
	position: absolute;
	inset: 0;
	margin: auto;
	inline-size: calc(${puf2} * 2 + ${sost2});
	block-size: calc(${puf2} * 2 + ${sost2});
	background-color: ${tanek};
	pointer-events: none;
}
caqaxema > .sahax > ciihii {
	background-color: ${tanek3ohe};
}
body:not(.ts2na) > [data-ts2na] {
	display: none;
}`.split("\n");
}

function kf2ThalaLaqaziCss(): string[] {
	return [
		".thalaLaqazi {",
		"\tz-index: 3;",
		"\tbox-sizing: border-box;",
		"\tinline-size: min(" + ARIIBA_M2M2 + "px, calc(100% - " + RAQA_QAQUN2 + " - " + kantoSozanuQaqun2 + " * 2));",
		"\tmax-block-size: 44%;",
		"\toverflow: auto;",
		"\tscale: 0;",
		"\topacity: 0;",
		"\tpointer-events: none;",
		kf2K2fCss([ pse12, "scale", "opacity" ]),
		"}",
		".thalaLaqazi.laqazi {",
		"\tscale: 1;",
		"\topacity: 1;",
		"\tpointer-events: auto;",
		"}",
		".thalaLaqazi.x2pa {",
		"\tdisplay: block;",
		"\tinline-size: max-content;",
		"\tmax-inline-size: calc(100% - " + puf2 + " * 4);",
		"\tpadding: " + x2x2q + " " + puf2 + ";",
		"\ttext-align: center;",
		"\toverflow-wrap: anywhere;",
		"\tcursor: pointer;",
		"}",
		":is(.cepufal, html[lang=\"ja\"], html[data-c2w2q]:not([data-c2w2q^=\"horizontal\"])) .thalaLaqazi.x2pa {",
		"\tmax-inline-size: calc(" + puf2 + " * 8);",
		"\tmax-block-size: calc(100% - " + puf2 + " * 4);",
		"}",
	];
}

function kf2KofaCss(): string[] {
	return `kofa {
	position: relative;
	z-index: 1;
	flex: none;
	display: flex;
	translate: var(--kofaSefini, 0px) var(--kofaL6da, 0px);
}
kofa > div {
	position: relative;
	display: flex;
	zoom: var(--kofaPal6, 1);
}
kofa canvas {
	position: relative;
	flex-shrink: 0;
	border-color: ${kf2Hac0zaniK2fe("kp6te_sost2")};
	border-radius: 0;
	overscroll-behavior: none;
}
kofa.er2ha {
	position: fixed;
	inset: 0;
	overflow: hidden;
	touch-action: none;
}
kofa.er2ha > div {
	position: absolute;
	inset: 0;
	zoom: 1;
}
kofa.er2ha canvas {
	border: none;
	touch-action: none;
}
n2tasenusakama {
	position: fixed;
	z-index: 8;
	left: calc(${kantoSozanuQaqun2} + var(--tsel2sai_ctamasai, 0px));
	bottom: calc(${kantoSozanuQaqun2} + var(--tsel2sai_psaz, 0px));
	display: flex;
	align-items: flex-start;
	pointer-events: none;
}
n2tasenusakama, n2tasenusakama > * {
	box-sizing: border-box;
	max-width: calc(100vw - ${kantoSozanuQaqun2} * 2);
	max-height: calc(100vh - ${kantoSozanuQaqun2} * 2);
}
n2tasenusakama > * {
	flex: none;
	pointer-events: auto;
}
n2tasenusakama > :is(.scace, .cakaxa) {
	position: relative;
	inset: auto;
}
n2tasenusakama > .scace {
	flex: 0 1 auto;
	padding: 0;
	border: none;
	background: none;
	-webkit-backdrop-filter: none;
	backdrop-filter: none;
}
n2tasenusakama > .cakaxa {
	flex-direction: column;
	justify-content: flex-start;
	align-self: auto;
}
n2tasenusakama > .scace:not(.a3e), .scace.m2m2 > :not(.a3e) {
	display: none;
}
.scace.m2m2 > .a3e {
	box-sizing: border-box;
	min-inline-size: min(${ARIIBA_M2M2}px, calc(100vw - ${RAQA_QAQUN2} * 2 - ${kantoSozanuQaqun2} * 3));
	animation: saxe ${pse12} ease;
}
.scace.m2m2 > .a3e > :is(sabosuc2w2q, ariiba) {
	inline-size: 0;
	min-inline-size: 100%;
}
.scace input[type="color"] {
	block-size: calc(${puf2} * 2 + ${x2x2q});
}
n2tasenusakama:has(> .scace:not(.a3e)) ~ thala[data-raqa] {
	scale: 0;
	pointer-events: none;
}
n2tasenusakama > sabosuc2w2q {
	inline-size: auto;
	flex-direction: column;
}
n2tasenusakama > :is(.cakaxa, sabosuc2w2q) > button {
	inline-size: calc(${puf2} * ${CA12NA_KANTO_PAL6});
	min-block-size: calc(${puf2} * ${CA12NA_KANTO_PAL6});
	padding: 0;
}
[data-caqaxema] {
	cursor: grab;
	user-select: none;
	touch-action: none;
}
[data-caqaxema]:active {
	cursor: grabbing;
}`.split("\n");
}

function kf2Sax2zCss(): string[] {
	return `#sax2zKuba {
	position: fixed;
	inset: var(--tsel2sai_soza, 0px) var(--tsel2sai_ptamasai, 0px) var(--tsel2sai_psaz, 0px) var(--tsel2sai_ctamasai, 0px);
	overflow: hidden;
	background-color: ${kf2Hac0zaniK2fe("t2l2_geles")};
	writing-mode: horizontal-tb;
	user-select: none;
}
#sax2zKuba > :not(#sax2zQaxem2, #caqaxak2p2) {
	position: absolute;
}
#sax2zKuba > [data-raqa] {
${kf2SozanuQaqun2().join("\n").replace(/ \+ var\(--tsel2sai_[a-z0-9]+, 0px\)/g, "")}
}
@media (orientation: portrait) {
	#sax2zKuba {
		inset-block-end: calc(var(--caqaxak2p2Qaqun2, 0px) + var(--tsel2sai_psaz, 0px));
	}
}
@media (orientation: landscape) {
	#sax2zKuba {
		inset-inline-start: calc(var(--caqaxak2p2Qaqun2, 0px) + var(--tsel2sai_ctamasai, 0px));
	}
}
#sax2zQaxem2 {
	position: absolute;
	inset: 0;
	overflow: hidden;
}
#sax2zKek {
	position: absolute;
	inline-size: calc(${sost2} * 2);
	block-size: calc(${sost2} * 2);
	background-color: ${kef};
	border: ${catu5ek};
	border-radius: ${kf2Hac0zaniK2fe("qaqun2_m2m2")};
	transform: rotate(45deg);
	pointer-events: none;
}
#sax2zQam2 {
	position: absolute;
	inline-size: calc(${puf2} * 4);
	block-size: calc(${puf2} * 4);
	background-color: ${tanek};
	border: ${kf2Hac0zaniK2fe("catu5ek_p2sa")};
	border-radius: ${iitbe};
	pointer-events: none;
}
#sax2zQam2.xcanata {
	background-color: ${tanek3ohe};
	border-color: ${kef};
}`.split("\n");
}

export function kf2CssQaxem2(): string[] {
	return [
		...kf2KamakubaCss(),
		...kf2ThalaLaqaziCss(),
		...kf2RaqaCss(),
		...kf2Can2kCss(),
		...kf2KofaCss(),
		...kf2Sax2zCss(),
	];
}
