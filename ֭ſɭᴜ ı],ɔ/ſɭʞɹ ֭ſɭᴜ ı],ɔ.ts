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

// ⟪ ſɭʞɹ ʌ ſןw ſᶘɔⅎ }ʃꞇ ⟅ 📦 ⟫

if ( process.argv[0o1] && resolve(process.argv[0o1]) === fileURLToPath(import.meta.url) ) {
	const saxeniK6h6 = dirname(fileURLToPath(import.meta.url));
	const pu10niK6h6 = saxeniK6h6;
	for ( const [ ksaka, k61e ] of Object.entries(k2fHaxeS2bana()) ) {
		const k6h6Araq = join(pu10niK6h6, ksaka);
		mkdirSync(dirname(k6h6Araq), { recursive: true });
		writeFileSync(k6h6Araq, k61e, "utf8");
	}
	console.log("ſɭʞɹ ſᶘꞇȝ ⟅");
}
