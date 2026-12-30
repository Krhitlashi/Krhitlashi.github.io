// ⟪ ſɭʞɹ ʌ j͑ʃ'w j͐ʃᴜ ſןᴜȝ ꞁȷ̀ᴜꞇ ⟅ 🖥️ ⟫

import { ARIIBA_M2M2, CA12NA_KANTO_PAL6, kf2Hac0zaniK2fe } from "../ſɭʞɹ ſ͕ɭɜ ı],ᴜ.ts";
import { KANTO_CSARA, KANTO_HAT, KANTO_NEK2, kantoSozanuQaqun2, type Kanto } from "./ſɭʞɹ ɭ(ᴜͷ̗ ſɭɹ.ts";

const puf2 = kf2Hac0zaniK2fe("qaqun2_puf2");
const x2x2q = kf2Hac0zaniK2fe("qaqun2_x2x2q");
const m2m2 = kf2Hac0zaniK2fe("qaqun2_m2m2");
const tanek = kf2Hac0zaniK2fe("tanek_sost2");
const kef = kf2Hac0zaniK2fe("kp6te_sweweh2");
const iitbeC2q = kf2Hac0zaniK2fe("iitbe_c2q");
const pse12 = kf2Hac0zaniK2fe("pse12_sost2");

const CATAMA_PAL6 = 0o1377;
const QAKEHEK2P2_L6DA = 0o520;
const QAKEHEK2P2_M2M2 = 0o400;
const CA12NA_PAL6 = "calc(" + puf2 + " * " + CA12NA_KANTO_PAL6 + ")";
const QAVEK2P2NI_PAL6 = "var(--caqaxak2p2-pal6, calc(" + puf2 + " * " + (CA12NA_KANTO_PAL6 + 0o1) + "))";
const QAVEK2P2NI = "cak2p2kuba > #caqaxak2p2";
const DOKO = "cak2p2kuba > [data-raqa] + thala";
const N2TASE = "cak2p2kuba > :is([data-raqa] ~ div, [data-raqa] + thala ~ thala)";
const TAHAQ = "cak2p2kuba .qakehek2p2:is(.caxopuf2ta, .k2tahaq)";
const CAQAXEMA_KANTO: [ string, Kanto ][] = [ [ "n", "soza" ], [ "s", "psaz" ], [ "e", "ptama" ], [ "w", "ctama" ] ];
const CAQAXEMA_CSARA = [ "n", "s", "e", "w", "ne", "nw", "se", "sw" ];

const cxuCatu = (kanto: Kanto): boolean => kanto === "ctama" || kanto === "ptama";
const kf2KubaQaqun2 = (kanto: Kanto): string => "var(--kuba-qaqun2-" + kanto + ")";
const kf2Vabalaq = (kanto: Kanto): string => "cak2p2kuba:has(> [data-raqa=\"" + kanto + "\"])";
const KUBA_INSET = ([ "soza", "ptama", "psaz", "ctama" ] as const).map(kf2KubaQaqun2).join(" ");

function kf2KubaCss(): string {
	return `cak2p2kuba {
	${KANTO_CSARA.map((kanto) => "--kuba-qaqun2-" + kanto + ": " + kantoSozanuQaqun2 + ";").join("\n\t")}
	position: fixed;
	inset: 0;
	overflow: hidden;
	background: #808080 center / cover no-repeat;
}
${KANTO_CSARA.map((kanto) => `${kf2Vabalaq(kanto)} {
	--kuba-qaqun2-${kanto}: calc(${QAVEK2P2NI_PAL6} + ${kantoSozanuQaqun2} * 2);
}`).join("\n")}
cak2p2kuba > :is(div, thala):first-of-type {
	position: absolute;
	inset: ${KUBA_INSET};
}
cak2p2kuba > thala:first-of-type {
	z-index: 2;
	overflow: auto;
	overscroll-behavior: contain;
}
cak2p2kuba > thala:first-of-type > div {
	position: relative;
	flex: 1 0 auto;
	min-height: 100%;
}
cak2p2kuba > div:nth-of-type(2) {
	position: absolute;
	inset: 0;
	z-index: 1;
	pointer-events: none;
}
cak2p2kuba > thala:not(.xcanata, .h6w6, [data-raqa]), cak2p2kuba > [data-raqa] ~ div:not(.xcanata) {
	display: none;
}
cak2p2kuba svg {
	inline-size: 1.5em;
	block-size: 1.5em;
}`;
}

function kf2Qavek2p2niCss(): string {
	return `${QAVEK2P2NI} {
	position: absolute;
	inset: ${kantoSozanuQaqun2};
	z-index: 3;
	max-width: none;
	max-height: none;
	translate: none;
	padding: ${x2x2q};
}
${QAVEK2P2NI} > div, ${QAVEK2P2NI}[data-raqa] button {
	flex-direction: inherit;
	flex-wrap: nowrap;
	align-items: stretch;
	justify-content: flex-start;
	padding: 0;
}
${QAVEK2P2NI}[data-raqa] > * {
	writing-mode: horizontal-tb;
}
${QAVEK2P2NI} > div:last-child {
	justify-content: flex-end;
}
${QAVEK2P2NI}[data-raqa] button {
	flex: none;
	box-sizing: border-box;
	min-width: 0;
	min-height: 0;
	align-items: center;
	justify-content: center;
}
${KANTO_CSARA.map((kanto) => `${QAVEK2P2NI}[data-raqa="${kanto}"] {
	${KANTO_HAT[KANTO_NEK2[kanto]]}: auto;
	${cxuCatu(kanto) ? "width" : "height"}: ${QAVEK2P2NI_PAL6};
	flex-direction: ${cxuCatu(kanto) ? "column" : "row"};
}
${QAVEK2P2NI}[data-raqa="${kanto}"] button {
	min-${cxuCatu(kanto) ? "height" : "width"}: ${CA12NA_PAL6};
}`).join("\n")}
${DOKO} {
	position: absolute;
	inset: ${KUBA_INSET};
	z-index: 3;
	width: fit-content;
	height: fit-content;
	margin: auto 0 auto auto;
	padding: ${x2x2q};
}
${kf2Vabalaq("ptama")} > [data-raqa] + thala {
	margin: auto auto auto 0;
}
${kf2Vabalaq("soza")} > [data-raqa] + thala {
	margin: auto auto 0;
	flex-direction: row;
}
${kf2Vabalaq("psaz")} > [data-raqa] + thala {
	margin: 0 auto auto;
	flex-direction: row;
}`;
}

function kf2N2taseCss(): string {
	return `${N2TASE} {
	position: absolute;
	inset: ${KUBA_INSET};
	z-index: 4;
	box-sizing: border-box;
	width: fit-content;
	height: fit-content;
	max-width: calc(100% - ${kf2KubaQaqun2("ctama")} - ${kf2KubaQaqun2("ptama")});
	max-height: calc(100% - ${kf2KubaQaqun2("soza")} - ${kf2KubaQaqun2("psaz")});
	margin: 0 auto auto 0;
	overflow: auto;
	overscroll-behavior: contain;
}
cak2p2kuba > [data-raqa] ~ div.xcanata {
	display: flex;
	flex-direction: column;
	inline-size: calc(${ARIIBA_M2M2}px + ${puf2} * 2);
}
cak2p2kuba > [data-raqa] ~ div > * {
	flex: none;
}
${kf2Vabalaq("ptama")} > [data-raqa] ~ :is(div, thala) {
	margin-left: auto;
	margin-right: 0;
}
${kf2Vabalaq("psaz")} > [data-raqa] ~ :is(div, thala) {
	margin-top: auto;
	margin-bottom: 0;
}
cak2p2kuba:has(> :is([data-raqa="ctama"], [data-raqa="ptama"])) > [data-k3akak] {
	margin-top: auto;
	margin-bottom: 0;
}
cak2p2kuba:has(> :is([data-raqa="soza"], [data-raqa="psaz"])) > [data-k3akak] {
	margin-left: auto;
	margin-right: 0;
}
cak2p2kuba ariiba > kuba {
	display: flex;
	flex-direction: column;
	cursor: pointer;
}
cak2p2kuba ciihii:has(> iframe) {
	position: relative;
	block-size: calc(${puf2} * 10);
	overflow: hidden;
}
cak2p2kuba ciihii > iframe {
	position: absolute;
	inset: 0;
	inline-size: 200%;
	block-size: 200%;
	border: none;
	pointer-events: none;
	scale: 0.5;
	transform-origin: top left;
}`;
}

function kf2Qakehek2p2Css(): string {
	return `.qakehek2p2 {
	position: absolute;
	display: flex;
	writing-mode: horizontal-tb;
	width: calc(${ARIIBA_M2M2}px + ${puf2} * 5);
	height: ${QAKEHEK2P2_L6DA}px;
	min-width: ${QAKEHEK2P2_M2M2}px;
	min-height: ${QAKEHEK2P2_M2M2}px;
	max-width: 100%;
	max-height: 100%;
	pointer-events: auto;
}
.qakehek2p2.caxoxeta {
	visibility: hidden;
	pointer-events: none;
}
${TAHAQ} {
	inset: ${KUBA_INSET} !important;
	width: auto !important;
	height: auto !important;
	min-width: 0;
	min-height: 0;
}
.qakehek2p2 > ksaka {
	flex: none;
	box-sizing: border-box;
	writing-mode: sideways-lr;
	max-block-size: 100%;
	padding: ${x2x2q};
	justify-content: flex-start;
	cursor: grab;
	touch-action: none;
}
.qakehek2p2 > ksaka > sabosuc2w2q {
	flex: 1 1 0;
	min-inline-size: 0;
	flex-wrap: nowrap;
	justify-content: flex-start;
	overflow: auto;
	scrollbar-width: none;
	touch-action: pan-y;
}
.qakehek2p2 .qaksaka {
	max-inline-size: calc(${puf2} * 8);
}
.qakehek2p2 > kuba:not([data-caqaxema]), .qakehek2p2 [data-tab]:not(button, [hidden]) {
	position: relative;
	display: flex;
	flex: 1 1 0;
	min-width: 0;
	min-height: 0;
}
.qakehek2p2 iframe {
	flex: 1 1 0;
	min-width: 0;
	block-size: 100%;
}
.qakehek2p2 > [data-caqaxema] {
	position: absolute;
	z-index: 1;
	width: ${puf2};
	height: ${puf2};
	border-radius: ${iitbeC2q};
	opacity: 0;
	transition: opacity ${pse12} ease;
}
.qakehek2p2 > [data-caqaxema]:hover {
	opacity: 1;
	background-color: ${tanek};
}
${CAQAXEMA_CSARA.map((caqaxema) => {
	const kantoCsara = CAQAXEMA_KANTO.filter(([ hate ]) => caqaxema.includes(hate)).map(([ , kanto ]) => KANTO_HAT[kanto]);
	const catu = kantoCsara[0o0] === "left" || kantoCsara[0o0] === "right";
	const l2ha = kantoCsara.length > 0o1 ? [] : catu ? [ "height: auto", "width: " + x2x2q, "top: " + puf2, "bottom: " + puf2 ] : [ "width: auto", "height: " + x2x2q, "left: " + puf2, "right: " + puf2 ];
	return ".qakehek2p2 > [data-caqaxema=\"" + caqaxema + "\"] {\n\t" + [ ...kantoCsara.map((hat) => hat + ": calc(" + m2m2 + " * -1)"), ...l2ha, "cursor: " + caqaxema + "-resize" ].join(";\n\t") + ";\n}";
}).join("\n")}
.qakehek2p2.k2tahaq > :is(ksaka, [data-caqaxema]), .qakehek2p2.caxopuf2ta > [data-caqaxema] {
	display: none;
}
.vula-fu36-natakatomasai {
	outline: ${kf2Hac0zaniK2fe("catu5ek_p2sa")};
	outline-offset: calc(${m2m2} * -1);
	border-radius: ${iitbeC2q};
}
.vula-b6teq-h6ste {
	position: fixed;
	z-index: 8;
	pointer-events: none;
	white-space: nowrap;
}`;
}

function kf2Vek2p2niKekCss(): string {
	return `.vek2p2ni-kek {
	position: absolute;
	writing-mode: horizontal-tb;
	container-type: size;
}
.vek2p2ni-kek > kuba:first-child {
	box-sizing: border-box;
	display: flex;
	flex-direction: column-reverse;
	width: 100%;
	height: 100%;
}
.vek2p2ni-kek button {
	flex: 1 1 0;
	min-width: 0;
	min-height: 0;
	padding: 0;
	background-color: ${kf2Hac0zaniK2fe("t2l2_w2d2")};
}
.vek2p2ni-kek :is(button, ksaka) {
	-webkit-backdrop-filter: ${kf2Hac0zaniK2fe("ch2ni")};
	backdrop-filter: ${kf2Hac0zaniK2fe("ch2ni")};
}
.vek2p2ni-kek ksaka {
	flex: none;
	min-width: 0;
	padding: ${m2m2};
	background: ${kf2Hac0zaniK2fe("ch2ni_weh2")};
}
@container (min-aspect-ratio: 3 / 2) {
	.vek2p2ni-kek > kuba:first-child {
		flex-direction: row;
	}
	.vek2p2ni-kek ksaka {
		writing-mode: sideways-lr;
	}
}
.vek2p2ni-kek > [data-caqaxema] {
	position: absolute;
	right: ${x2x2q};
	bottom: ${x2x2q};
	width: ${puf2};
	height: ${puf2};
	background-color: ${kef};
	border-radius: ${iitbeC2q};
	cursor: se-resize;
}
:not(.vasaka-kmaknu) > .vek2p2ni-kek > [data-caqaxema] {
	display: none;
}
.vasaka-kmaknu > .vek2p2ni-kek {
	cursor: grab;
}
.b6teqta iframe {
	pointer-events: none;
}
:not(body).b6teqta {
	z-index: 8;
	opacity: 0.625;
}
.vula-vacemeni-ha {
	position: fixed;
	right: ${kantoSozanuQaqun2};
	top: 50%;
	translate: 0 -50%;
	display: flex;
	flex-direction: column;
	gap: ${x2x2q};
	opacity: 0;
	pointer-events: none;
	transition: opacity ${pse12} ease;
}
.vula-vacemeni-ha.xcanata {
	opacity: 1;
	pointer-events: auto;
}
.vula-vacemeni {
	width: ${x2x2q};
	height: ${x2x2q};
	border-radius: ${iitbeC2q};
	background-color: ${kef};
	opacity: 0.375;
	cursor: pointer;
}
.vula-vacemeni.ksaba {
	opacity: 1;
}`;
}

function kf2CatamaCss(): string {
	return `@media (max-width: ${CATAMA_PAL6}px), (max-height: ${CATAMA_PAL6}px) {
	cak2p2kuba > [data-raqa] ~ div.xcanata {
		inline-size: auto;
		block-size: auto;
		margin: 0;
	}
	${DOKO} {
		display: none;
	}
	${QAVEK2P2NI}[data-raqa] > button {
		flex: 1 1 0;
	}
	${QAVEK2P2NI} > button > svg {
		display: none;
	}
	${QAVEK2P2NI} > button::before {
		content: "";
		width: ${CA12NA_PAL6};
		height: ${m2m2};
		border-radius: ${iitbeC2q};
		background-color: ${kef};
	}
	${QAVEK2P2NI}:is([data-raqa="ctama"], [data-raqa="ptama"]) > button::before {
		width: ${m2m2};
		height: ${CA12NA_PAL6};
	}
}`;
}

export function kf2CssVulapaqai(): string[] {
	return [ kf2KubaCss(), kf2Qavek2p2niCss(), kf2N2taseCss(), kf2Qakehek2p2Css(), kf2Vek2p2niKekCss(), kf2CatamaCss() ].join("\n").split("\n");
}
