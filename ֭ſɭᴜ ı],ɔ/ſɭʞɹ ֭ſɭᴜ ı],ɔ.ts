// ⟪ ſɭʞɹ ſןw ʌ k6h6 ⟅ 🧱 ⟫

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { k2fHaxeS2bana } from "./ſɭʞɹ ſןw ſᶘɔⅎ }ʃꞇ.ts";

export * from "./ſɭʞɹ j͑ʃƽɔ ı],ᴜ.ts";
export * from "./ſɭʞɹ ſɟɹ ᶅſɹȝ.ts";
export * from "./ſɭʞɹ ſ͕ɭɜ ı],ᴜ.ts";
export * from "./ſɟɔ j͐ʃɹʞ/ſɭʞɹ ſᶘꞇȝ.ts";
export * from "./ſȷᴜ ȏŋᷠᴜ ɭl̀ɹ/ſɭʞɹ ſᶘꞇȝ.ts";
export * from "./j͑ʃɹ }ʃɹ ɭʃᴜ/ſɭʞɹ ſᶘꞇȝ.ts";
export * from "./j͑ʃɔ ֭ſɭɔ j͑ʃᶗ‹ᴜ/ſɭʞɹ ſᶘꞇȝ.ts";
export * from "./ſɭʞɹ ſןw ſᶘɔⅎ }ʃꞇ.ts";

// ⟪ ſɭʞɹ ſןw ʌ k6h6 ⟅ 🧱 ⟫
// --k6h6 <k6h6> writes all files under that tree root.
// --saxeni <ksaka> <saxeniK6h6> writes one file to that exact file path.

function k2fK6h6Ala(k6h6: string): string {
	if ( process.platform === "win32" && k6h6.startsWith("/") ) {
		throw new Error("K6h6 " + k6h6);
	}
	return resolve(k6h6);
}

function k2fK6h6(k6h6: string, haxeKsaka: string, haxeK61e: string): void {
	const k6h6Araq = join(k6h6, haxeKsaka);
	mkdirSync(dirname(k6h6Araq), { recursive: true });
	writeFileSync(k6h6Araq, haxeK61e, "utf8");
}

function k2fK6h6Ca1ara(k6h6: string, s2bana: Record<string, string>): void {
	for ( const [ ksaka, k61e ] of Object.entries(s2bana) ) {
		k2fK6h6(k6h6, ksaka, k61e);
	}
}

if ( process.argv[0o1] && resolve(process.argv[0o1]) === fileURLToPath(import.meta.url) ) {
	const saxeniK6h6 = dirname(fileURLToPath(import.meta.url));
	const s2bana = k2fHaxeS2bana();
	const ca1ara = process.argv.slice(0o2);
	let haxeK2f = false;
	if ( ca1ara.length === 0o0 ) {
		k2fK6h6Ca1ara(saxeniK6h6, s2bana);
		haxeK2f = true;
	}
	for ( let haxeI = 0o0; haxeI < ca1ara.length; haxeI++ ) {
		const haxeSak = ca1ara[haxeI];
		if ( haxeSak === "--k6h6" ) {
			const k6h6Sak = ca1ara[++haxeI];
			if ( !k6h6Sak ) {
				throw new Error("K6h6");
			}
			const k6h6 = k2fK6h6Ala(k6h6Sak);
			k2fK6h6Ca1ara(k6h6, s2bana);
			haxeK2f = true;
			continue;
		}
		if ( haxeSak === "--saxeni" ) {
			const ksaka = ca1ara[++haxeI];
			const saxeniK6h6Sak = ca1ara[++haxeI];
			if ( !ksaka || !saxeniK6h6Sak ) {
				throw new Error("Saxeni");
			}
			const k61e = s2bana[ksaka];
			if ( k61e == null ) {
				throw new Error("Ksaka " + ksaka);
			}
			const saxeniK6h6 = k2fK6h6Ala(saxeniK6h6Sak);
			mkdirSync(dirname(saxeniK6h6), { recursive: true });
			writeFileSync(saxeniK6h6, k61e, "utf8");
			haxeK2f = true;
			continue;
		}
		throw new Error("Haxe " + haxeSak);
	}
	if ( haxeK2f ) {
		console.log("ſɭʞɹ ſᶘꞇȝ ⟅");
	}
}
