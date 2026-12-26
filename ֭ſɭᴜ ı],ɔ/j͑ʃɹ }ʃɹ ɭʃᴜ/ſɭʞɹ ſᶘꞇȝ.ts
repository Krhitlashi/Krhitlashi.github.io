// ⟪ ſɭʞɹ ʌ ſᶘꞇȝ ⟅ 🐦 ⟫

import { b6tem2SakCa1ara, b6tem2Pse12SakPal6, b6tem2ArgbWeh2,
	b6tem2Catu5ekWeh2, b6tem2Catu5ekPal6, b6tem2Skexa1ije,
	b6tem2MahaPal6, HAXE_KA5IK_CA1ARA, HAXE_SKEXA_CA1ARA, HAXE_TBO_CA1ARA } from "../ſɭʞɹ j͑ʃƽɔ ı],ᴜ.ts";
import { HAXE_C2W2Q_CA1ARA } from "../ſɭʞɹ ſɟɹ ᶅſɹȝ.ts";
import { HAXE_MAHA_S2YOT2BA, HAXE_QO_CA1ARA, HAXE_CAN2K, HAXE_K61E_QO, HAXE_QO_SOZANU_KANTO_SEFINI, HAXE_QO_SOZANU_QAQUN2_KEK, HAXE_QO_SOZANU_WELA_KEK, kf2HaxeFlakQaqun2, kf2HaxeFlakKefKekPal6, kf2HaxeFlakKefKekQaqun2, kf2HaxeFlakKefKekWeh2, kf2HaxeQo, kf2HaxeQoPal6, kf2HaxeQoQaqun2Ca1ara, kf2HaxeQoT2l2 } from "../ſɭʞɹ ſ͕ɭɜ ı],ᴜ.ts";

function k2fFlutterDartCa1ara(haxeSak2: string): string[] {
	return haxeSak2.replace(/\r/g, "").replace(/^\n/, "").split("\n");
}

function k2fFlutterWeh2(weh2: string): string {
	return "Color(0x" + b6tem2ArgbWeh2(weh2) + ")";
}

function k2fFlutterWeh2Ca1ara(haxe1ijesai: boolean): string[] {
	const ca1ara: string[] = [];
	for ( const skexa of HAXE_SKEXA_CA1ARA ) {
		if ( skexa.pal6 !== "weh2" ) {
			continue;
		}
		const weh2 = haxe1ijesai ? b6tem2Skexa1ije(skexa) : skexa.hunani;
		if ( !weh2.trim().startsWith("#") ) {
			continue;
		}
		ca1ara.push("\t\t'" + skexa.ksakaLa3os + "': " + k2fFlutterWeh2(weh2) + ",");
	}
	return ca1ara;
}

function k2fFlutterFal1iqaiCa1ara(): string[] {
	const haxeC2w2q = (c2w2q: string): string => {
		const ca1ara = c2w2q.split("-");
		const soza = ca1ara[0o0]!;
		const kimexo = ca1ara[0o1]!;
		return "HaxeC2w2q." + soza + kimexo.charAt(0o0).toUpperCase() + kimexo.slice(0o1);
	};
	const haxeKanto = (kanto: string): string => "HaxeKanto." + kanto;
	const haxeSoza = (soza: string): string => "HaxeSoza." + soza;
	return HAXE_C2W2Q_CA1ARA.map((fal1iqai) =>
		"\t" + haxeC2w2q(fal1iqai.c2w2q) + ": HaxeC2w2qFal1iqai(" +
		haxeC2w2q(fal1iqai.c2w2q) + ", " +
		haxeKanto(fal1iqai.sakKanto) + ", " +
		haxeKanto(fal1iqai.s2banaKanto) + ", " +
		haxeSoza(fal1iqai.soza) + ", " +
		haxeSoza(fal1iqai.psaz) + ", " +
		haxeSoza(fal1iqai.saxeni) + ", " +
		haxeSoza(fal1iqai.kimexo) + ", " +
		fal1iqai.tafkaq + "),",
	);
}

function k2fFlutterHaba(ksakaLa3os: string, haxeKsaka: string): string[] {
	const qo = kf2HaxeQo(ksakaLa3os);
	const catu5ekWeh2 = b6tem2Catu5ekWeh2(qo.catu5ek);
	const catu5ekPal6 = b6tem2Catu5ekPal6(qo.catu5ek);
	return [
		"\tstatic BoxDecoration " + haxeKsaka + "(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {",
		"\t\tfinal haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);",
		"\t\treturn BoxDecoration(",
		"\t\t\tcolor: " + (qo.ks2bu ? "HaxeWeh2.kf2HaxeKs2buWeh2(haxe1ijesai)" : "haxeSkexa['" + qo.weh2 + "']") + ",",
		"\t\t\tborder: Border.all(color: haxeSkexa['" + catu5ekWeh2 + "']!, width: " + catu5ekPal6 + "),",
		"\t\t\tborderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('" + qo.ka5ik + "', haxeSefini, haxeL6da, haxeRupa: haxeRupa),",
		"\t\t);",
		"\t}",
	];
}

function k2fFlutterFlakKefHaba(): string[] {
	return [
		"\tstatic BoxDecoration kf2HaxeFlakKefHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false, bool haxeSaxeni = false}) {",
		"\t\tfinal haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);",
		"\t\treturn BoxDecoration(",
		"\t\t\tcolor: const Color(0x00000000),",
		"\t\t\tborder: Border.all(color: haxeSkexa[haxeSaxeni ? '" + kf2HaxeFlakKefKekWeh2(true) + "' : '" + kf2HaxeFlakKefKekWeh2(false) + "']!, width: " + kf2HaxeFlakKefKekPal6() + "),",
		"\t\t\tborderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('" + kf2HaxeQo("flak").ka5ik + "', haxeSefini, haxeL6da, haxeRupa: haxeRupa),",
		"\t\t);",
		"\t}",
	];
}

function k2fFlutterCa12naQo(ksakaLa3os: string, haxeKsaka: string, pal6M2m2: string): string[] {
	const qo = kf2HaxeQo(ksakaLa3os);
	const saxeni = qo.weh2Saxeni ?? qo.weh2;
	return [
		"\tstatic ButtonStyle " + haxeKsaka + "(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {",
		"\t\treturn HaxeWeh2.kf2HaxeQoCa12naQo(haxe1ijesai, haxeSefini, haxeL6da, haxeRupa: haxeRupa, weh2: '" + qo.weh2 + "', saxeni: '" + saxeni + "', c2x: '" + (qo.weh2C2x ?? saxeni) + "', kef: '" + (qo.kefWeh2 ?? "kef_geles") + "', catu5ek: '" + qo.catu5ek + "', ka5ik: '" + qo.ka5ik + "', ka5ikC2x: '" + (qo.ka5ikC2x ?? qo.ka5ik) + "', haxeQaqun2Kek: const EdgeInsetsDirectional.fromSTEB(" + k2fFlutterSteb(ksakaLa3os) + "), haxeM2m2: const Size(" + pal6M2m2 + "));",
		"\t}",
	];
}

function k2fFlutterCat2baHaba(ksakaLa3os: string, haxeKsaka: string): string[] {
	const qo = kf2HaxeQo(ksakaLa3os);
	return [
		"\tstatic InputDecoration " + haxeKsaka + "(bool haxe1ijesai, double haxeSefini, double haxeL6da) {",
		"\t\treturn HaxeWeh2.kf2HaxeQoCat2baHaba(haxe1ijesai, haxeSefini, haxeL6da, weh2: '" + qo.weh2 + "', kefSost2: '" + (qo.kefSost2Weh2 ?? "kef_sost2") + "', catu5ek: '" + qo.catu5ek + "', ka5ik: '" + qo.ka5ik + "', haxeQaqun2Kek: const EdgeInsetsDirectional.fromSTEB(" + k2fFlutterSteb(ksakaLa3os) + "));",
		"\t}",
	];
}

function k2fFlutterSteb(ksakaLa3os: string): string {
	const [ sakSaxeni, sakTlakak, s2banaSaxeni, s2banaTlakak ] = kf2HaxeQoQaqun2Ca1ara(kf2HaxeQo(ksakaLa3os));
	return [ sakSaxeni, s2banaSaxeni, sakTlakak, s2banaTlakak ].join(", ");
}

export function k2fHaxeFlutterDart(): string {
	const qaqun2: string[] = [];
	const pse12: string[] = [];
	const catu5ek: string[] = [];
	for ( const skexa of HAXE_SKEXA_CA1ARA ) {
		const skek2 = skexa.hunani;
		if ( skexa.pal6 === "qaqun2" ) {
			qaqun2.push("\t\t'" + skexa.ksakaLa3os + "': " + b6tem2SakCa1ara(skek2)[0o0] + ",");
		}
		if ( skexa.pal6 === "pse12" ) {
			pse12.push("\t\t'" + skexa.ksakaLa3os + "': " + b6tem2Pse12SakPal6(skek2) + ",");
		}
		if ( skexa.pal6 === "catu5ek" ) {
			catu5ek.push(
				"\t\t'" + skexa.ksakaLa3os + "': HaxeCatu5ek(" + b6tem2Catu5ekPal6(skexa.ksakaLa3os) + ", '" + (skexa.catu5ekWeh2 ?? "") + "'),"
			);
		}
	}
	const ca12na = kf2HaxeQo("ca12na");
	const ksakaKek = kf2HaxeQo("ksakaKek");
	const haxeVem2Qo = kf2HaxeQo("vem2");
	const cat2ba = kf2HaxeQo("cat2ba");
	const ksaka = kf2HaxeQo("ksaka");
	const cakaxa = kf2HaxeQo("cakaxa");
	const sozanuQo = kf2HaxeQo("sozanu");
	const ksakaQaqun2 = kf2HaxeQoQaqun2Ca1ara(ksaka);
	const cakaxaQaqun2 = kf2HaxeQoQaqun2Ca1ara(cakaxa);
	const sozanuQaqun2 = kf2HaxeQoQaqun2Ca1ara(sozanuQo);
	const ca12naPal6M2m2 = Number.parseFloat(kf2HaxeQoPal6(ca12na, "pal6M2m2S2bana"));
	const ksakaKekPal6Sak = Number.parseFloat(kf2HaxeQoPal6(ksakaKek, "pal6Sak"));
	const ksakaMahaPal6 = b6tem2MahaPal6();
	const cab6tem2 = kf2HaxeQo("cab6tem2");
	const cab6tem2Kek = kf2HaxeQo("cab6tem2Kek");
	const cab6tem2Pad = kf2HaxeQoQaqun2Ca1ara(cab6tem2);
	const cab6tem2KekPal6 = Number.parseFloat(kf2HaxeQoPal6(cab6tem2Kek, "pal6S2bana"));
	const k2feS2banaKekCatu5ekPal6 = b6tem2Catu5ekPal6("catu5ek_1");
	return [
		"// ſɭɹ ſᶘɔ ʌ ſɟᴜ ſɭɹ ſןɹ ⟅",
		"import 'dart:ui' show ImageFilter;",
		"import 'package:flutter/material.dart';",
		"import 'package:flutter/rendering.dart';",
		"",
		"enum HaxeC2w2q { horizontalTb, horizontalBt, verticalRl, verticalLr, sidewaysRl, sidewaysLr }",
		"enum HaxeC2w2qS2bana { ltr, rtl }",
		"enum HaxeT2l2 { qun2, tahaq }",
		"enum HaxeT2l2S2yot2ba { t2l2, kek }",
		"enum HaxeKanto { tapu, cepu }",
		"enum HaxeKantoKek { sak, s2bana }",
		"enum HaxeSoza { soza, psaz, ctamasai, ptamasai }",
		"enum HaxeSefak { saxeni, sost2, kimexo }",
		"",
		"class HaxeC2w2qFal1iqai {",
		"\tconst HaxeC2w2qFal1iqai(this.c2w2q, this.sakKanto, this.s2banaKanto, this.soza, this.psaz, this.saxeni, this.kimexo, this.tafkaq);",
		"\tfinal HaxeC2w2q c2w2q;",
		"\tfinal HaxeKanto sakKanto;",
		"\tfinal HaxeKanto s2banaKanto;",
		"\tfinal HaxeSoza soza;",
		"\tfinal HaxeSoza psaz;",
		"\tfinal HaxeSoza saxeni;",
		"\tfinal HaxeSoza kimexo;",
		"\tfinal int tafkaq;",
		"}",
		"",
		"class HaxeKantoQo {",
		"\tconst HaxeKantoQo(this.c2w2q, this.s2bana, this.sakKanto, this.s2banaKanto, this.sakSaxeni, this.sakTlakak, this.s2banaSaxeni, this.s2banaTlakak, this.tafkaq);",
		"\tfinal HaxeC2w2q c2w2q;",
		"\tfinal HaxeC2w2qS2bana s2bana;",
		"\tfinal HaxeKanto sakKanto;",
		"\tfinal HaxeKanto s2banaKanto;",
		"\tfinal HaxeSoza sakSaxeni;",
		"\tfinal HaxeSoza sakTlakak;",
		"\tfinal HaxeSoza s2banaSaxeni;",
		"\tfinal HaxeSoza s2banaTlakak;",
		"\tfinal int tafkaq;",
		"}",
		"",
		"class Haxe1el2saiKantoQo {",
		"\tconst Haxe1el2saiKantoQo({required this.sakSaxeni, required this.sakTlakak, required this.s2banaSaxeni, required this.s2banaTlakak});",
		"\tfinal double sakSaxeni;",
		"\tfinal double sakTlakak;",
		"\tfinal double s2banaSaxeni;",
		"\tfinal double s2banaTlakak;",
		"}",
		"",
		"const Map<HaxeC2w2q, HaxeC2w2qFal1iqai> haxeC2w2qFal1iqai = <HaxeC2w2q, HaxeC2w2qFal1iqai>{",
		...k2fFlutterFal1iqaiCa1ara(),
		"};",
		"",
		"class HaxeCatu5ek {",
		"\tconst HaxeCatu5ek(this.pal6, this.weh2);",
		"",
		"\tfinal double pal6;",
		"\tfinal String weh2;",
		"}",
		"",
		"class HaxePal6K2f extends StatefulWidget {",
		"\tconst HaxePal6K2f({super.key, required this.k2fKek});",
		"\tfinal Widget Function(BuildContext, BoxConstraints, Size) k2fKek;",
		"\t@override",
		"\tState<HaxePal6K2f> createState() => _HaxePal6K2fThaweni();",
		"}",
		"",
		"class _HaxePal6K2fThaweni extends State<HaxePal6K2f> {",
		"\tSize? haxePal6;",
		"\tlate final _HaxeQoKa5ikSak haxeQoKa5ikSak = _HaxeQoKa5ikSak(this);",
		"\t@override",
		"\tvoid initState() {",
		"\t\tsuper.initState();",
		"\t\tHaxeWeh2.haxeQoKa5ikQoCsara.add(haxeQoKa5ikSak);",
		"\t}",
		"\t@override",
		"\tvoid dispose() {",
		"\t\tHaxeWeh2.haxeQoKa5ikQoCsara.remove(haxeQoKa5ikSak);",
		"\t\tsuper.dispose();",
		"\t}",
		"\t@override",
		"\tWidget build(BuildContext qaroxema) {",
		"\t\treturn LayoutBuilder(builder: (qaroxema, pal6Sefak) {",
		"\t\t\tWidgetsBinding.instance.addPostFrameCallback((_) {",
		"\t\t\t\tif (!mounted) return;",
		"\t\t\t\tfinal haxeK2f = qaroxema.findRenderObject();",
		"\t\t\t\tif (haxeK2f is RenderBox && haxeK2f.hasSize) {",
		"\t\t\t\t\thaxeQoKa5ikSak.kubaQo = haxeK2f;",
		"\t\t\t\t\tif (haxePal6 != haxeK2f.size) {",
		"\t\t\t\t\t\tsetState(() { haxePal6 = haxeK2f.size; });",
		"\t\t\t\t\t}",
		"\t\t\t\t}",
		"\t\t\t\tHaxeWeh2.kf2HaxeKa5ikSaxeniK2fe();",
		"\t\t\t});",
		"\t\t\tfinal haxePal6Kef = haxePal6 ?? Size(pal6Sefak.hasBoundedWidth ? pal6Sefak.maxWidth : 0, pal6Sefak.hasBoundedHeight ? pal6Sefak.maxHeight : 0);",
		"\t\t\tfinal haxeNetlakii = HaxeWeh2.haxeQoKa5ikKakzik;",
		"\t\t\tHaxeWeh2.haxeQoKa5ikKakzik = haxeQoKa5ikSak;",
		"\t\t\ttry {",
		"\t\t\t\treturn widget.k2fKek(qaroxema, pal6Sefak, haxePal6Kef);",
		"\t\t\t} finally {",
		"\t\t\t\tHaxeWeh2.haxeQoKa5ikKakzik = haxeNetlakii;",
		"\t\t\t}",
		"\t\t});",
		"\t}",
		"}",
		"",
		"class _HaxeQoKa5ikSak {",
		"\t_HaxeQoKa5ikSak(this.thaweni);",
		"\tfinal _HaxePal6K2fThaweni thaweni;",
		"\tRenderBox? kubaQo;",
		"\tString? saxeSkexa;",
		"\tbool saxeRupa = false;",
		"\tbool kefHaba = false;",
		"\tbool kefFal1iqai = false;",
		"\tList<double> k2feKek = <double>[];",
		"\tList<double>? kakzikTlakak(String ksaka, bool haxeRupa) {",
		"\t\tfinal bool haxeAla = kefHaba && ksaka == saxeSkexa && haxeRupa == saxeRupa && kefFal1iqai == (HaxeWeh2.haxeC2w2qFal1iqaiPal6 != 0) && k2feKek.length == 4;",
		"\t\treturn haxeAla ? k2feKek : null;",
		"\t}",
		"}",
		"class _HaxeQoKa5ikAraq {",
		"\t_HaxeQoKa5ikAraq(this.malaaxema, this.kubaQo, this.raqa, this.bana, this.ciina, this.xekapii, this.k2feKek);",
		"\tfinal _HaxeQoKa5ikSak malaaxema;",
		"\tfinal RenderBox kubaQo;",
		"\tfinal Rect raqa;",
		"\tfinal Rect bana;",
		"\tfinal int ciina;",
		"\tfinal List<double> xekapii;",
		"\tfinal List<double> k2feKek;",
		"}",
		...k2fFlutterDartCa1ara(`
class HaxeT2l2KubaS2bana extends InheritedWidget {
	const HaxeT2l2KubaS2bana({ super.key, required this.haxeKubaKek, required super.child });
	final bool haxeKubaKek;
	static bool of(BuildContext qaroxema) => qaroxema.dependOnInheritedWidgetOfExactType<HaxeT2l2KubaS2bana>()?.haxeKubaKek ?? false;
	@override
	bool updateShouldNotify(HaxeT2l2KubaS2bana oldWidget) => haxeKubaKek != oldWidget.haxeKubaKek;
}

class HaxeS2banaKek extends MaterialScrollBehavior {
\tconst HaxeS2banaKek();
\t@override
\tWidget buildOverscrollIndicator(BuildContext context, Widget child, ScrollableDetails details) => child;
}

class _HaxeT2l2T2l2Kuba extends StatelessWidget {
	const _HaxeT2l2T2l2Kuba({ required this.qo, required this.haxeQoKa5ik, required this.child });
	final String qo;
	final BorderRadiusGeometry? haxeQoKa5ik;
	final Widget child;
	@override
	Widget build(BuildContext qaroxema) {
		if (HaxeWeh2.haxeT2l2Saxe != HaxeT2l2.tahaq) return child;
		if (HaxeT2l2KubaS2bana.of(qaroxema)) return child;
		final bool haxeSozanu = HaxeWeh2.haxeQoSozanuCsara.contains(qo);
		final bool haxeKek = HaxeWeh2.haxeT2l2S2yot2baSaxe == HaxeT2l2S2yot2ba.kek;
		if (!haxeKek && !haxeSozanu) return child;
		final BorderRadius haxeKakzik = haxeQoKa5ik?.resolve(Directionality.of(qaroxema)) ?? BorderRadius.zero;
		final bool haxeVem2QoKek = qo == 'vem2';
		final Widget haxeQoHunani = haxeVem2QoKek ? const SizedBox.expand() : child;
		final Widget haxeWeh2Kuba = haxeKek ? ColoredBox(color: HaxeWeh2.kf2HaxeKs2buWeh2(false), child: haxeQoHunani) : haxeQoHunani;
		final Widget haxeT2l2Kuba = ClipRRect(
			borderRadius: haxeKakzik,
			child: haxeSozanu
				? BackdropFilter(filter: HaxeWeh2.haxeMahaK2f, child: haxeWeh2Kuba)
				: BackdropFilter.grouped(filter: HaxeWeh2.haxeMahaK2f, child: haxeWeh2Kuba),
		);
		if (!haxeVem2QoKek) return HaxeT2l2KubaS2bana(haxeKubaKek: true, child: haxeT2l2Kuba);
		return HaxeT2l2KubaS2bana(
			haxeKubaKek: true,
			child: Stack(
				fit: StackFit.passthrough,
				children: <Widget>[
					Positioned.fill(child: haxeT2l2Kuba),
					child,
				],
			),
		);
	}
}`),
		"class HaxeWeh2 {",
		"\tHaxeWeh2._();",
		"",
		"\tstatic int haxeC2w2qFal1iqaiPal6 = 0;",
		"\tstatic HaxeC2w2q haxeC2w2qSaxe = HaxeC2w2q.horizontalTb;",
		"\tstatic String haxeGawe = 'aih';",
		"\tstatic HaxeC2w2qS2bana haxeS2banaSaxe = HaxeC2w2qS2bana.ltr;",
		"\tstatic HaxeT2l2 haxeT2l2Saxe = HaxeT2l2.qun2;",
		"\tstatic HaxeT2l2S2yot2ba haxeT2l2S2yot2baSaxe = HaxeT2l2S2yot2ba.t2l2;",
		"\tstatic bool haxeRupaQoK61eCepu = false;",
		"\tstatic bool haxeRupaQoK61eRtl = false;",
		"\tstatic bool haxeRupaQoK61ePsaz = false;",
		"\tstatic const Set<String> haxeQoSozanuCsara = <String>{ 'cakaxa', 'ksaka', 'sozanu', 'thalaN2tase' };",
		"\tstatic final ImageFilter haxeMahaK2f = ImageFilter.blur(sigmaX: haxeMahaPal6, sigmaY: haxeMahaPal6);",
		"\tstatic double haxeQoSozanuNavQaqun2 = 0;",
		"\tstatic final List<_HaxeQoKa5ikSak> haxeQoKa5ikQoCsara = <_HaxeQoKa5ikSak>[];",
		"\tstatic _HaxeQoKa5ikSak? haxeQoKa5ikKakzik;",
		"\tstatic bool haxeQoKa5ikSaxeniK2feKek = false;",
		"\tstatic final Map<String, List<double>> haxeKa5ikKek = <String, List<double>>{};",
		"\tstatic void Function()? haxeKa5ikKekKef;",
		"\tstatic void haxeKa5ikKekSaxeniK2feKek() => haxeKa5ikKekKef?.call();",
		"\tstatic String kf2HaxeKa5ikKekQo(String ksaka, bool haxeRupa) => ksaka + (haxeRupa ? '|r' : '|l') + (haxeC2w2qFal1iqaiPal6 != 0 ? '|b' : '|t');",
		"",
		"\tstatic const Map<String, Color> haxeHunani = <String, Color>{",
		...k2fFlutterWeh2Ca1ara(false),
		"\t};",
		"",
		"\tstatic const Map<String, Color> haxe1ije = <String, Color>{",
		...k2fFlutterWeh2Ca1ara(true),
		"\t};",
		"",
		"\tstatic const Map<String, List<double>> haxeKa5ik = <String, List<double>>{",
		...HAXE_KA5IK_CA1ARA.map((hat) =>
			"\t\t'" + hat.ksakaLa3os + "': <double>[ " + [ hat.wela, hat.lha, hat.kimexoWela, hat.kimexoLha ].join(", ") + " ],",
		),
		"\t};",
		"",
		"\tstatic const Map<String, double> haxeQaqun2 = <String, double>{",
		...qaqun2,
		"\t};",
		"",
		"\tstatic const Map<String, double> haxePse12 = <String, double>{",
		...pse12,
		"\t};",
		"",
		"\tstatic const Map<String, HaxeCatu5ek> haxeCatu5ek = <String, HaxeCatu5ek>{",
		...catu5ek,
		"\t};",
		"",
		"\tstatic const Map<String, bool> haxeQoT2l2 = <String, bool>{ " + HAXE_QO_CA1ARA.map((qo) => "'" + qo.ksakaLa3os + "': " + (kf2HaxeQoT2l2(qo) ? "true" : "false")).join(", ") + " };",
		"\tstatic const double haxeMahaPal6 = " + ksakaMahaPal6 + ";",
		"\tstatic const double haxeMahaS2yot2ba = " + HAXE_MAHA_S2YOT2BA + ";",
		"\tstatic const double haxeCan2kAlfa = " + HAXE_CAN2K.alfa + ";",
		"\tstatic const double haxeCan2kSefini = " + HAXE_CAN2K.wak + ";",
		"\tstatic const double haxeCan2kL6da = " + HAXE_CAN2K.l6da + ";",
		"\tstatic const double haxeCan2kPet = " + HAXE_CAN2K.pet + ";",
		"\tstatic const double haxeCan2kKa5ik = " + HAXE_CAN2K.ka5ik + ";",
		"\tstatic const double haxePal6Niitanu = " + HAXE_K61E_QO.pal6Niitanu + ";",
		"",
		"\tstatic Map<String, Color> kf2HaxeSkexa(bool haxe1ijesai) => haxe1ijesai ? HaxeWeh2.haxe1ije : HaxeWeh2.haxeHunani;",
		"",
		"\tstatic Color kf2HaxeKs2buWeh2(bool haxe1ijesai) {",
		"\t\tfinal haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);",
		"\t\treturn Color.alphaBlend(haxeSkexa['tanek_c2c2he']!, haxeSkexa['t2l2_w2d2']!);",
		"\t}",
		"",
		"\tstatic HaxeC2w2qFal1iqai kf2HaxeC2w2qFal1iqai(HaxeC2w2q c2w2q) => haxeC2w2qFal1iqai[c2w2q]!;",
		"",
		"\tstatic HaxeKantoQo kf2HaxeKantoQoC2x() => HaxeWeh2.kf2HaxeKantoQo(HaxeWeh2.haxeC2w2qSaxe, HaxeWeh2.haxeS2banaSaxe);",
		"",
		"\tstatic double kf2HaxeQoSozanuQoQaqun2() => HaxeWeh2.haxeQaqun2['qaqun2_puf2']!;",
		"\tstatic double kf2HaxeQoSozanuKantoS2bana() => HaxeWeh2.haxeQaqun2['qaqun2_puf2']! * " + HAXE_QO_SOZANU_KANTO_SEFINI + ";",
		"\tstatic double kf2HaxeQoSozanuQaqun2Puf2() => HaxeWeh2.haxeQaqun2['qaqun2_puf2']! * " + HAXE_QO_SOZANU_QAQUN2_KEK + " + HaxeWeh2.haxeQaqun2['qaqun2_x2x2q']!;",
		"\tstatic double kf2HaxeQoSozanuWelaKek() => HaxeWeh2.haxeQaqun2['qaqun2_puf2']! * " + HAXE_QO_SOZANU_WELA_KEK + ";",
		"\tstatic String kf2HaxeQoSozanuQo(String kanto) => kanto == 'soza' ? 'cakaxa' : (kanto == 'psaz' ? 'ksaka' : 'sozanu');",
		"",
		"\tstatic EdgeInsets kf2HaxeQoSozanuQaqun2Kek(String katakano) {",
		"\t\tfinal HaxeKantoQo kantoQo = HaxeWeh2.kf2HaxeKantoQoC2x();",
		"\t\tif (katakano == 'cakaxa') return HaxeWeh2.kf2HaxeQoQaqun2Hat(kantoQo, " + cakaxaQaqun2.join(", ") + ");",
		"\t\tif (katakano == 'ksaka') return HaxeWeh2.kf2HaxeQoQaqun2Hat(kantoQo, " + ksakaQaqun2.join(", ") + ");",
		"\t\treturn HaxeWeh2.kf2HaxeQoQaqun2Hat(kantoQo, " + sozanuQaqun2.join(", ") + ");",
		"\t}",
		"",
		...k2fFlutterDartCa1ara(`
	static Widget kf2HaxeQaqun2Kek(Widget haxeKek) {
		final double haxeQaqun2 = HaxeWeh2.haxeQaqun2['qaqun2_x2x2q']!;
		if (haxeQaqun2 <= 0) return haxeKek;
		bool kf2HaxeQaqun2KekKek(Widget haxeKak) => haxeKak is SizedBox && haxeKak.child == null && ((haxeKak.width ?? 0) != 0 || (haxeKak.height ?? 0) != 0);
		List<Widget> kf2HaxeQaqun2Ca1ara(List<Widget> ca1ara, {required bool haxeKanto}) {
			if (ca1ara.length < 2) return ca1ara;
			final List<Widget> haxe1ara = <Widget>[];
			bool haxeSaxeniKek = false;
			for (int haxeI = 0; haxeI < ca1ara.length; haxeI++) {
				final Widget haxeKak = ca1ara[haxeI];
				final bool haxeKekKanto = kf2HaxeQaqun2KekKek(haxeKak);
				if (haxeI > 0 && !haxeKekKanto && !haxeSaxeniKek) haxe1ara.add(haxeKanto ? SizedBox(height: haxeQaqun2) : SizedBox(width: haxeQaqun2));
				haxe1ara.add(haxeKak);
				haxeSaxeniKek = haxeKekKanto;
			}
			return haxe1ara;
		}
		if (haxeKek is Column) {
			return Column(
				key: haxeKek.key,
				mainAxisAlignment: haxeKek.mainAxisAlignment,
				mainAxisSize: haxeKek.mainAxisSize,
				crossAxisAlignment: haxeKek.crossAxisAlignment,
				textDirection: haxeKek.textDirection,
				verticalDirection: haxeKek.verticalDirection,
				textBaseline: haxeKek.textBaseline,
				children: kf2HaxeQaqun2Ca1ara(haxeKek.children, haxeKanto: true),
			);
		}
		if (haxeKek is Row) {
			return Row(
				key: haxeKek.key,
				mainAxisAlignment: haxeKek.mainAxisAlignment,
				mainAxisSize: haxeKek.mainAxisSize,
				crossAxisAlignment: haxeKek.crossAxisAlignment,
				textDirection: haxeKek.textDirection,
				verticalDirection: haxeKek.verticalDirection,
				textBaseline: haxeKek.textBaseline,
				children: kf2HaxeQaqun2Ca1ara(haxeKek.children, haxeKanto: false),
			);
		}
		if (haxeKek is Wrap) {
			return Wrap(
				key: haxeKek.key,
				direction: haxeKek.direction,
				alignment: haxeKek.alignment,
				spacing: haxeKek.spacing > 0 ? haxeKek.spacing : haxeQaqun2,
				runAlignment: haxeKek.runAlignment,
				runSpacing: haxeKek.runSpacing > 0 ? haxeKek.runSpacing : haxeQaqun2,
				crossAxisAlignment: haxeKek.crossAxisAlignment,
				textDirection: haxeKek.textDirection,
				verticalDirection: haxeKek.verticalDirection,
				clipBehavior: haxeKek.clipBehavior,
				children: haxeKek.children,
			);
		}
		return haxeKek;
	}

	static Widget kf2HaxeQoSozanuKuba({required String kanto, required Widget child, Key? key}) {
		return HaxePal6K2f(k2fKek: (BuildContext qaroxema, BoxConstraints pal6Sefak, Size haxePal6) {
			final BoxDecoration haxeHaba = HaxeWeh2.kf2HaxeThalaN2taseHaba(false, haxePal6.width, haxePal6.height, haxeRupa: true);
			return HaxeWeh2.kf2HaxeT2l2Kuba(
				qo: 'thalaN2tase',
				haxeHaba: haxeHaba,
				child: Container(
					key: key,
					decoration: haxeHaba,
					padding: HaxeWeh2.kf2HaxeQoSozanuQaqun2Kek(HaxeWeh2.kf2HaxeQoSozanuQo(kanto)),
					child: NotificationListener<OverscrollIndicatorNotification>(
						onNotification: (OverscrollIndicatorNotification notification) {
							notification.disallowIndicator();
							return true;
						},
						child: SingleChildScrollView(child: HaxeWeh2.kf2HaxeQaqun2Kek(child)),
					),
				),
			);
		});
	}`),
		"",
		"\tstatic Widget kf2HaxeQoSozanuSozaKek(BuildContext qaroxema, String kanto, Widget haxeQoKek) {",
		"\t\tfinal bool rtl = HaxeWeh2.haxeS2banaSaxe == HaxeC2w2qS2bana.rtl;",
		"\t\tfinal String haxeKantoKek = !rtl ? kanto : (kanto == 'ctama' ? 'ptama' : (kanto == 'ptama' ? 'ctama' : kanto));",
		"\t\treturn Positioned.fill(child: HaxeWeh2.kf2HaxeRupaQoSozanuSozaKek(haxeKantoKek, haxeQoKek));",
		"\t}",
		"",
		"\tstatic Widget kf2HaxeRupaQoSozanuSozaKek(String kanto, Widget haxeQoKek) {",
		"\t\tfinal double qaqunii = HaxeWeh2.kf2HaxeQoSozanuQoQaqun2();",
		"\t\tfinal double kantoQaqunii = HaxeWeh2.kf2HaxeQoSozanuQaqun2Puf2();",
		"\t\treturn LayoutBuilder(builder: (BuildContext qaroxema, BoxConstraints pal6Sefak) {",
		"\t\t\tif (kanto == 'soza' || kanto == 'psaz') {",
		"\t\t\t\tfinal double liihaBukii = (pal6Sefak.maxHeight - qaqunii * 2).clamp(0.0, double.infinity);",
		"\t\t\t\treturn Stack(children: <Widget>[Positioned(",
		"\t\t\t\t\ttop: kanto == 'soza' ? qaqunii : null,",
		"\t\t\t\t\tbottom: kanto == 'psaz' ? qaqunii : null,",
		"\t\t\t\t\tleft: qaqunii,",
		"\t\t\t\t\tright: qaqunii,",
		"\t\t\t\t\tchild: ConstrainedBox(constraints: BoxConstraints(maxHeight: liihaBukii), child: haxeQoKek),",
		"\t\t\t\t)]);",
		"\t\t\t}",
		"\t\t\treturn Stack(children: <Widget>[Positioned(",
		"\t\t\t\ttop: kantoQaqunii,",
		"\t\t\t\tbottom: kantoQaqunii,",
		"\t\t\t\tleft: kanto == 'ctama' ? qaqunii : null,",
		"\t\t\t\tright: kanto == 'ptama' ? qaqunii : null,",
		"\t\t\t\twidth: HaxeWeh2.kf2HaxeQoSozanuKantoS2bana().clamp(0.0, (pal6Sefak.maxWidth - qaqunii * 2).clamp(0.0, double.infinity)),",
		"\t\t\t\tchild: haxeQoKek,",
		"\t\t\t)]);",
		"\t\t});",
		"\t}",
		"\tstatic bool kf2HaxeQoSozanuWelaCepu(Size size) => size.width <= HaxeWeh2.kf2HaxeQoSozanuWelaKek() && size.width <= size.height;",
		"\tstatic bool kf2HaxeQoSozanuWelaTapu(Size size) => size.height <= HaxeWeh2.kf2HaxeQoSozanuWelaKek() && size.width > size.height;",
		"",
		"\tstatic bool kf2HaxeQoSozanuQoK61e(BuildContext qaroxema) {",
		"\t\tfinal haxeKubaHat = View.of(qaroxema);",
		"\t\tfinal Size haxeQoPal6 = haxeKubaHat.physicalSize / haxeKubaHat.devicePixelRatio;",
		"\t\tfinal int haxeFal1iqaiPal6 = HaxeWeh2.haxeC2w2qFal1iqaiPal6;",
		"\t\treturn (HaxeWeh2.kf2HaxeQoSozanuWelaCepu(haxeQoPal6) && haxeFal1iqaiPal6 == 0) || (HaxeWeh2.kf2HaxeQoSozanuWelaTapu(haxeQoPal6) && haxeFal1iqaiPal6 != 0);",
		"\t}",
		"",
		"\tstatic Widget kf2HaxeQoS2banaSozanuKuba(BuildContext qaroxema, Widget haxeQoSozanu) {",
		"\t\tfinal haxeKubaHat = View.of(qaroxema);",
		"\t\tfinal Size haxeKubaHatQoPal6 = haxeKubaHat.physicalSize / haxeKubaHat.devicePixelRatio;",
		"\t\tfinal bool haxeWelaCepu = HaxeWeh2.kf2HaxeQoSozanuWelaCepu(haxeKubaHatQoPal6);",
		"\t\tfinal bool haxeWelaTapu = HaxeWeh2.kf2HaxeQoSozanuWelaTapu(haxeKubaHatQoPal6);",
		"\t\tfinal int haxeFal1iqaiPal6 = HaxeWeh2.haxeC2w2qFal1iqaiPal6;",
		"\t\tfinal double haxeQoQaqun2 = HaxeWeh2.kf2HaxeQoSozanuQoQaqun2();",
		"\t\treturn Positioned.fill(child: LayoutBuilder(builder: (BuildContext qaroxema, BoxConstraints pal6Sefak) {",
		"\t\t\tfinal double haxePuf2W = (pal6Sefak.maxWidth - haxeQoQaqun2 * 2).clamp(0.0, double.infinity);",
		"\t\t\tfinal double haxePuf2H = (pal6Sefak.maxHeight - haxeQoQaqun2 * 2).clamp(0.0, double.infinity);",
		"\t\t\tfinal Widget haxeTlakakKuba = ConstrainedBox(constraints: BoxConstraints(maxWidth: haxePuf2W, maxHeight: haxePuf2H), child: haxeQoSozanu);",
		"\t\t\tif (!haxeWelaCepu && !haxeWelaTapu) return Center(child: haxeTlakakKuba);",
		"\t\t\tfinal HaxeSoza haxeKanto = haxeFal1iqaiPal6 == 0",
		"\t\t\t\t? (haxeWelaCepu ? HaxeSoza.psaz : HaxeSoza.ctamasai)",
		"\t\t\t\t: (haxeFal1iqaiPal6 == 1",
		"\t\t\t\t\t? (haxeWelaCepu ? HaxeSoza.ptamasai : HaxeSoza.psaz)",
		"\t\t\t\t\t: (haxeWelaCepu ? HaxeSoza.ctamasai : HaxeSoza.soza));",
		"\t\t\treturn Stack(children: <Widget>[Positioned(",
		"\t\t\t\tleft: haxeKanto == HaxeSoza.ptamasai ? null : haxeQoQaqun2,",
		"\t\t\t\tright: haxeKanto == HaxeSoza.ctamasai ? null : haxeQoQaqun2,",
		"\t\t\t\ttop: haxeKanto == HaxeSoza.psaz ? null : haxeQoQaqun2,",
		"\t\t\t\tbottom: haxeKanto == HaxeSoza.soza ? null : haxeQoQaqun2 + (haxeWelaCepu && haxeFal1iqaiPal6 == 0 ? HaxeWeh2.haxeQoSozanuNavQaqun2 : 0),",
		"\t\t\t\tchild: haxeTlakakKuba,",
		"\t\t\t)]);",
		"\t\t}));",
		"\t}",
		"",
		"\tstatic HaxeKantoQo kf2HaxeKantoQo(HaxeC2w2q c2w2q, [HaxeC2w2qS2bana s2bana = HaxeC2w2qS2bana.ltr]) {",
		"\t\tfinal haxeFal1iqai = HaxeWeh2.kf2HaxeC2w2qFal1iqai(c2w2q);",
		"\t\tHaxeSoza vfok(HaxeSoza haxeSoza) {",
		"\t\t\tif (!HaxeWeh2.kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana)) {",
		"\t\t\t\treturn haxeSoza;",
		"\t\t\t}",
		"\t\t\tswitch (haxeSoza) {",
		"\t\t\t\tcase HaxeSoza.ctamasai:",
		"\t\t\t\t\treturn HaxeSoza.ptamasai;",
		"\t\t\t\tcase HaxeSoza.ptamasai:",
		"\t\t\t\t\treturn HaxeSoza.ctamasai;",
		"\t\t\t\tcase HaxeSoza.soza:",
		"\t\t\t\t\treturn HaxeSoza.psaz;",
		"\t\t\t\tcase HaxeSoza.psaz:",
		"\t\t\t\t\treturn HaxeSoza.soza;",
		"\t\t\t}",
		"\t\t}",
		"\t\treturn HaxeKantoQo(",
		"\t\t\tc2w2q,",
		"\t\t\ts2bana,",
		"\t\t\thaxeFal1iqai.sakKanto,",
		"\t\t\thaxeFal1iqai.s2banaKanto,",
		"\t\t\tvfok(haxeFal1iqai.soza),",
		"\t\t\tvfok(haxeFal1iqai.psaz),",
		"\t\t\thaxeFal1iqai.saxeni,",
		"\t\t\thaxeFal1iqai.kimexo,",
		"\t\t\thaxeFal1iqai.tafkaq,",
		"\t\t);",
		"\t}",
		"",
		"\tstatic HaxeSoza kf2HaxeKantoQoKek(HaxeKantoQo kantoQo, HaxeKantoKek kanto, HaxeSefak saxeni) {",
		"\t\tif (kanto == HaxeKantoKek.sak) {",
		"\t\t\treturn saxeni == HaxeSefak.saxeni ? kantoQo.sakSaxeni : kantoQo.sakTlakak;",
		"\t\t}",
		"\t\treturn saxeni == HaxeSefak.saxeni ? kantoQo.s2banaSaxeni : kantoQo.s2banaTlakak;",
		"\t}",
		"",
		"\tstatic Size kf2HaxePal6(HaxeKantoQo kantoQo, double sakPal6, double s2banaPal6) {",
		"\t\tif (kantoQo.sakKanto == HaxeKanto.tapu) {",
		"\t\t\treturn Size(sakPal6, s2banaPal6);",
		"\t\t}",
		"\t\treturn Size(s2banaPal6, sakPal6);",
		"\t}",
		"",
		"\tstatic Map<HaxeSoza, double> kf2HaxeQoSoza(HaxeKantoQo kantoQo, double sakSaxeni, double sakTlakak, double s2banaSaxeni, double s2banaTlakak) {",
		"\t\tfinal haxeQaqun2 = <HaxeSoza, double>{ HaxeSoza.soza: 0, HaxeSoza.psaz: 0, HaxeSoza.ctamasai: 0, HaxeSoza.ptamasai: 0 };",
		"\t\thaxeQaqun2[kantoQo.sakSaxeni] = sakSaxeni;",
		"\t\thaxeQaqun2[kantoQo.sakTlakak] = sakTlakak;",
		"\t\thaxeQaqun2[kantoQo.s2banaSaxeni] = s2banaSaxeni;",
		"\t\thaxeQaqun2[kantoQo.s2banaTlakak] = s2banaTlakak;",
		"\t\treturn haxeQaqun2;",
		"\t}",
		"",
		"\tstatic EdgeInsets kf2HaxeQoQaqun2Hat(HaxeKantoQo kantoQo, double sakSaxeni, double sakTlakak, double s2banaSaxeni, double s2banaTlakak) {",
		"\t\tfinal haxeQoQaqun2Hat = HaxeWeh2.kf2HaxeQoSoza(kantoQo, sakSaxeni, sakTlakak, s2banaSaxeni, s2banaTlakak);",
		"\t\treturn EdgeInsets.fromLTRB(haxeQoQaqun2Hat[HaxeSoza.ctamasai]!, haxeQoQaqun2Hat[HaxeSoza.soza]!, haxeQoQaqun2Hat[HaxeSoza.ptamasai]!, haxeQoQaqun2Hat[HaxeSoza.psaz]!);",
		"\t}",
		"",
		"\tstatic EdgeInsets kf2HaxeQaqun2(HaxeKantoQo kantoQo, double sakQaqun2, double s2banaQaqun2) {",
		"\t\treturn HaxeWeh2.kf2HaxeQoQaqun2Hat(kantoQo, sakQaqun2, sakQaqun2, s2banaQaqun2, s2banaQaqun2);",
		"\t}",
		"",
		"\tstatic EdgeInsets kf2HaxeFlakQaqun2Kek(HaxeKantoQo kantoQo) {",
		"\t\treturn HaxeWeh2.kf2HaxeQoQaqun2Hat(kantoQo, " + kf2HaxeFlakQaqun2() + ", " + kf2HaxeFlakQaqun2() + ", " + kf2HaxeFlakQaqun2() + ", " + kf2HaxeFlakQaqun2() + ");",
		"\t}",
		"",
		"\tstatic EdgeInsets kf2HaxeFlakKefKekQaqun2Kek(HaxeKantoQo kantoQo) {",
		"\t\treturn HaxeWeh2.kf2HaxeQoQaqun2Hat(kantoQo, " + kf2HaxeFlakKefKekQaqun2() + ", " + kf2HaxeFlakKefKekQaqun2() + ", " + kf2HaxeFlakKefKekQaqun2() + ", " + kf2HaxeFlakKefKekQaqun2() + ");",
		"\t}",
		"",
		"\tstatic EdgeInsetsDirectional kf2HaxeQoQaqun2HatKanto(double sakSaxeni, double sakTlakak, double s2banaSaxeni, double s2banaTlakak) {",
		"\t\treturn EdgeInsetsDirectional.fromSTEB(sakSaxeni, s2banaSaxeni, sakTlakak, s2banaTlakak);",
		"\t}",
		"",
		"\tstatic Alignment kf2HaxeSefak(HaxeKantoQo kantoQo, HaxeSefak sakSefak, HaxeSefak s2banaSefak) {",
		"\t\tdouble haxeWela = 0;",
		"\t\tdouble haxeLha = 0;",
		"\t\tvoid kf2Kanto(HaxeKanto kanto, HaxeSefak sefak, HaxeSoza saxeni, HaxeSoza kimexo) {",
		"\t\t\tif (sefak == HaxeSefak.sost2) {",
		"\t\t\t\treturn;",
		"\t\t\t}",
		"\t\t\tfinal haxeSoza = sefak == HaxeSefak.saxeni ? saxeni : kimexo;",
		"\t\t\tfinal haxePal6 = haxeSoza == HaxeSoza.ctamasai ? -1.0 : (haxeSoza == HaxeSoza.ptamasai ? 1.0 : 0.0);",
		"\t\t\tif (kanto == HaxeKanto.tapu) {",
		"\t\t\t\thaxeWela = haxePal6;",
		"\t\t\t} else {",
		"\t\t\t\thaxeLha = haxePal6;",
		"\t\t\t}",
		"\t\t}",
		"\t\tkf2Kanto(kantoQo.sakKanto, sakSefak, kantoQo.sakSaxeni, kantoQo.sakTlakak);",
		"\t\tkf2Kanto(kantoQo.s2banaKanto, s2banaSefak, kantoQo.s2banaSaxeni, kantoQo.s2banaTlakak);",
		"\t\treturn Alignment(haxeWela, haxeLha);",
		"\t}",
		"",
		"\tstatic Haxe1el2saiKantoQo kf2Haxe1el2saiKantoQo(HaxeKantoQo kantoQo, EdgeInsets haxeQaqun2Kek) {",
		"\t\tfinal haxe1el2sai = <HaxeSoza, double>{",
		"\t\t\tHaxeSoza.soza: haxeQaqun2Kek.top,",
		"\t\t\tHaxeSoza.psaz: haxeQaqun2Kek.bottom,",
		"\t\t\tHaxeSoza.ctamasai: haxeQaqun2Kek.left,",
		"\t\t\tHaxeSoza.ptamasai: haxeQaqun2Kek.right,",
		"\t\t};",
		"\t\treturn Haxe1el2saiKantoQo(",
		"\t\t\tsakSaxeni: haxe1el2sai[kantoQo.sakSaxeni]!,",
		"\t\t\tsakTlakak: haxe1el2sai[kantoQo.sakTlakak]!,",
		"\t\t\ts2banaSaxeni: haxe1el2sai[kantoQo.s2banaSaxeni]!,",
		"\t\t\ts2banaTlakak: haxe1el2sai[kantoQo.s2banaTlakak]!,",
		"\t\t);",
		"\t}",
		"",
		"\tstatic Haxe1el2saiKantoQo kf2Haxe1el2saiSoza(BuildContext qaroxema, HaxeKantoQo kantoQo) {",
		"\t\treturn HaxeWeh2.kf2Haxe1el2saiKantoQo(kantoQo, MediaQuery.paddingOf(qaroxema));",
		"\t}",
		"",
		"\tstatic EdgeInsets kf2Haxe1el2saiQaqun2(BuildContext qaroxema) {",
		"\t\tfinal haxeQaqun2Kek = MediaQuery.paddingOf(qaroxema);",
		"\t\treturn EdgeInsets.fromLTRB(haxeQaqun2Kek.left, haxeQaqun2Kek.top, haxeQaqun2Kek.right, haxeQaqun2Kek.bottom);",
		"\t}",
		"",
		"\tstatic Widget kf2HaxeK2fC2w2q({required Widget haxeKek, required HaxeC2w2q c2w2q, HaxeC2w2qS2bana s2bana = HaxeC2w2qS2bana.ltr}) {",
		"\t\tfinal haxeFal1iqai = HaxeWeh2.kf2HaxeC2w2qFal1iqai(c2w2q);",
		"\t\tfinal haxeTafkaqKekKuba = RotatedBox(quarterTurns: haxeFal1iqai.tafkaq ~/ 90, child: haxeKek);",
		"\t\treturn Directionality(textDirection: HaxeWeh2.kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana) ? TextDirection.rtl : TextDirection.ltr, child: haxeTafkaqKekKuba);",
		"\t}",
		"",
		"\tstatic final RegExp haxeQun2K61e = RegExp(r'\\s+');",
		"",
		"\tstatic List<String> kf2HaxeXezCa1ara(String haxeK61e) => haxeK61e.split(haxeQun2K61e).where((String haxeXez) => haxeXez.isNotEmpty).toList();",
		"",
		"\tstatic List<String> kf2HaxeVacepu(String k61e) => HaxeWeh2.kf2HaxeXezCa1ara(HaxeWeh2.kf2HaxeTbo(k61e));",
		"",
		"\tstatic final Map<(String, TextStyle, TextScaler, double), Size> haxeK61ePal6Csara = <(String, TextStyle, TextScaler, double), Size>{};",
		"",
		"\tstatic Size kf2HaxeK61ePal6(String k61e, TextStyle katakano, {TextScaler haxeS2yot2ba = TextScaler.noScaling, double haxeSefini = double.infinity}) {",
		"\t\tfinal (String, TextStyle, TextScaler, double) haxeKsaka = (k61e, katakano, haxeS2yot2ba, haxeSefini);",
		"\t\tfinal Size? haxeKekQo = haxeK61ePal6Csara[haxeKsaka];",
		"\t\tif (haxeKekQo != null) return haxeKekQo;",
		"\t\tfinal TextPainter haxeK2feWeh2Kek = TextPainter(text: TextSpan(text: k61e, style: katakano), textAlign: TextAlign.center, textDirection: TextDirection.ltr, textScaler: haxeS2yot2ba)..layout(maxWidth: haxeSefini);",
		"\t\tfinal Size haxePal6 = haxeK2feWeh2Kek.size;",
		"\t\thaxeK2feWeh2Kek.dispose();",
		"\t\tif (haxeK61ePal6Csara.length >= 1024) haxeK61ePal6Csara.clear();",
		"\t\treturn haxeK61ePal6Csara[haxeKsaka] = haxePal6;",
		"\t}",
		"\tstatic bool kf2HaxeC2w2qCepu(HaxeC2w2q c2w2q) => c2w2q != HaxeC2w2q.horizontalTb && c2w2q != HaxeC2w2q.horizontalBt;",
		"",
		"\tstatic bool kf2HaxeC2w2qRl(HaxeC2w2q c2w2q) => c2w2q == HaxeC2w2q.verticalRl || c2w2q == HaxeC2w2q.sidewaysRl;",
		"",
		"\tstatic bool kf2HaxeC2w2qS2banaK2f(HaxeC2w2q c2w2q, HaxeC2w2qS2bana s2bana) {",
		"\t\treturn HaxeWeh2.kf2HaxeC2w2qCepu(c2w2q) ? HaxeWeh2.kf2HaxeC2w2qRl(c2w2q) : s2bana == HaxeC2w2qS2bana.rtl;",
		"\t}",
		"",
		"\tstatic String kf2HaxeC2w2qVacepuK2f(String k61e, HaxeC2w2q c2w2q, HaxeC2w2qS2bana s2bana) {",
		"\t\tfinal List<String> haxeCa1ara = HaxeWeh2.kf2HaxeVacepu(k61e);",
		"\t\tfinal List<String> haxeKekCa1ara = HaxeWeh2.kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana) ? haxeCa1ara.reversed.toList() : haxeCa1ara;",
		"\t\treturn haxeKekCa1ara.join(HaxeWeh2.kf2HaxeC2w2qCepu(c2w2q) ? '\\n' : ' ');",
		"\t}",
		"",
		...k2fFlutterDartCa1ara(`
	static Widget kf2HaxeC2w2qLaqaz({required HaxeC2w2q c2w2q, required HaxeC2w2qS2bana s2bana}) {
		final haxeKantoQo = HaxeWeh2.kf2HaxeKantoQo(c2w2q, s2bana);
		final double haxeQoQaqun2 = HaxeWeh2.haxeQaqun2['qaqun2_x2x2q']!;
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(false);
		final TextStyle haxeKefQo = HaxeWeh2.kf2HaxeKefQo(weh2: haxeSkexa['kef_geles']);
		final double haxeSefini = (c2w2q == HaxeC2w2q.horizontalTb || c2w2q == HaxeC2w2q.horizontalBt) ? ${HAXE_K61E_QO.laqazSefini} : ${HAXE_K61E_QO.laqazL6da};
		return HaxePal6K2f(k2fKek: (BuildContext qaroxema, BoxConstraints pal6Sefak, Size haxePal6) {
			final BoxDecoration haxeHaba = HaxeWeh2.kf2HaxeThalaHaba(false, haxePal6.width, haxePal6.height);
			return HaxeWeh2.kf2HaxeT2l2Kuba(
				qo: 'thala',
				haxeHaba: haxeHaba,
				child: Container(
					width: haxeSefini,
					decoration: haxeHaba,
					padding: HaxeWeh2.kf2HaxeQaqun2(haxeKantoQo, ${HAXE_K61E_QO.laqazQaqun2}, ${HAXE_K61E_QO.laqazQaqun2}),
					child: Column(
						crossAxisAlignment: CrossAxisAlignment.stretch,
						children: <Widget>[
							HaxeWeh2.kf2HaxeQoK61e('ſɭw ʃᴜ j͑ʃᴜꞇ ʌ ſɭɔ˞ᴜ ſɭᴜ', textAlign: TextAlign.center, katakano: haxeKefQo),
							SizedBox(height: haxeQoQaqun2),
							HaxePal6K2f(k2fKek: (BuildContext qaroxema, BoxConstraints pal6Sefak, Size haxePal6) => TextField(
								textAlign: TextAlign.center,
								style: haxeKefQo,
								decoration: HaxeWeh2.kf2HaxeCat2baHaba(false, haxePal6.width, haxePal6.height).copyWith(hint: HaxeWeh2.kf2HaxeQoK61e('j͑ʃɹ ʃᴜ }ʃᴜ }ʃꞇ', katakano: haxeKefQo.copyWith(color: haxeSkexa['kef_sost2']))),
							)),
							SizedBox(height: haxeQoQaqun2),
							HaxePal6K2f(k2fKek: (BuildContext qaroxema, BoxConstraints pal6Sefak, Size haxePal6) => FilledButton(
								style: HaxeWeh2.kf2HaxeCa12naQo(false, haxePal6.width, haxePal6.height),
								onPressed: () {},
								child: HaxeWeh2.kf2HaxeQoK61e('ſ͔ɭɔ j͐ʃɔɔ˞ ʌ ſɟᴜ ſᶘɹ }ʃᴜ', textAlign: TextAlign.center, katakano: haxeKefQo),
							)),
						],
					),
				),
			);
		});
	}`),
		"",
		"\tstatic Widget kf2HaxeC2w2qKantoQo({required Widget haxeKek, required HaxeC2w2q c2w2q, required HaxeC2w2qS2bana s2bana}) {",
		"\t\tfinal int haxeFal1iqaiPal6 = c2w2q == HaxeC2w2q.sidewaysLr ? 3 : ((c2w2q == HaxeC2w2q.horizontalTb || c2w2q == HaxeC2w2q.horizontalBt) ? 0 : 1);",
		"\t\tHaxeWeh2.haxeC2w2qFal1iqaiPal6 = haxeFal1iqaiPal6;",
		"\t\tHaxeWeh2.haxeC2w2qSaxe = c2w2q;",
		"\t\ts2bana = HaxeWeh2.kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana) ? HaxeC2w2qS2bana.rtl : HaxeC2w2qS2bana.ltr;",
		"\t\tHaxeWeh2.haxeS2banaSaxe = s2bana;",
		"\t\tfinal TextDirection haxeCiiwiiq = HaxeWeh2.kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana) ? TextDirection.rtl : TextDirection.ltr;",
		"\t\tif (haxeFal1iqaiPal6 == 0) {",
		"\t\t\treturn BackdropGroup(child: Directionality(textDirection: haxeCiiwiiq, child: haxeKek));",
		"\t\t}",
		"\t\treturn LayoutBuilder(builder: (BuildContext qaroxema, BoxConstraints pal6Sefak) {",
		"\t\t\tfinal MediaQueryData haxeMq = MediaQuery.of(qaroxema);",
		"\t\t\tEdgeInsets kf2HaxeTafkaq(EdgeInsets haxeQaqunii) => haxeFal1iqaiPal6 == 1",
		"\t\t\t\t? EdgeInsets.fromLTRB(haxeQaqunii.top, haxeQaqunii.right, haxeQaqunii.bottom, haxeQaqunii.left)",
		"\t\t\t\t: EdgeInsets.fromLTRB(haxeQaqunii.bottom, haxeQaqunii.left, haxeQaqunii.top, haxeQaqunii.right);",
		"\t\t\treturn RotatedBox(",
		"\t\t\t\tquarterTurns: haxeFal1iqaiPal6,",
		"\t\t\t\tchild: MediaQuery(",
		"\t\t\t\t\tdata: haxeMq.copyWith(",
		"\t\t\t\t\t\tsize: Size(pal6Sefak.maxHeight, pal6Sefak.maxWidth),",
		"\t\t\t\t\t\tpadding: kf2HaxeTafkaq(haxeMq.padding),",
		"\t\t\t\t\t\tviewPadding: kf2HaxeTafkaq(haxeMq.viewPadding),",
		"\t\t\t\t\t\tviewInsets: kf2HaxeTafkaq(haxeMq.viewInsets),",
		"\t\t\t\t\t),",
		"\t\t\t\t\tchild: BackdropGroup(child: Directionality(textDirection: haxeCiiwiiq, child: haxeKek)),",
		"\t\t\t\t),",
		"\t\t\t);",
		"\t\t});",
		"\t}",
		"",
		"\tstatic Widget kf2HaxeQoK61e(String k61e, {Key? key, TextStyle? katakano, TextAlign? textAlign, bool? softWrap, TextOverflow? overflow, int? maxLines, TextScaler? textScaler, Locale? locale, StrutStyle? strutStyle, TextWidthBasis? textWidthBasis, TextHeightBehavior? textHeightBehavior, TextDirection? textDirection, Color? selectionColor, bool haxeRupa = false, bool haxeKekQo = false}) {",
		"\t\tfinal String haxeK61eTbo = HaxeWeh2.kf2HaxeTbo(k61e);",
		"\t\tfinal int haxeFal1iqaiPal6 = haxeRupa ? 0 : HaxeWeh2.haxeC2w2qFal1iqaiPal6;",
		"\t\tfinal bool haxeRtl = HaxeWeh2.haxeRupaQoK61eRtl;",
		"\t\tfinal int haxeHagaFal1iqai = (4 - haxeFal1iqaiPal6) % 4;",
		"\t\tfinal bool haxeQun2 = !haxeRtl && (haxeKekQo || haxeFal1iqaiPal6 == 0);",
		"\t\tfinal List<String> haxeKekS2banaQo = haxeQun2 ? const <String>[] : HaxeWeh2.kf2HaxeXezCa1ara(haxeK61eTbo);",
		"\t\tif (haxeKekS2banaQo.isEmpty) {",
		"\t\t\treturn Text(haxeK61eTbo, key: key, style: katakano, textAlign: textAlign ?? TextAlign.center, softWrap: softWrap, overflow: overflow, maxLines: maxLines, textScaler: textScaler, locale: locale, strutStyle: strutStyle, textWidthBasis: textWidthBasis, textHeightBehavior: textHeightBehavior, textDirection: textDirection, selectionColor: selectionColor);",
		"\t\t}",
		"\t\tfinal List<String> haxeCa1ara = haxeRtl ? haxeKekS2banaQo.reversed.toList() : haxeKekS2banaQo;",
		"\t\tfinal TextAlign haxeQoSefak = textAlign ?? TextAlign.center;",
		"\t\tfinal MainAxisAlignment haxeTcii = haxeQoSefak == TextAlign.center ? MainAxisAlignment.center : ((haxeQoSefak == TextAlign.right || haxeQoSefak == TextAlign.end) ? MainAxisAlignment.end : MainAxisAlignment.start);",
		"\t\tfinal AlignmentGeometry haxeKubaQoSefak = haxeQoSefak == TextAlign.center ? Alignment.center : ((haxeQoSefak == TextAlign.right || haxeQoSefak == TextAlign.end) ? Alignment.centerRight : Alignment.centerLeft);",
		"\t\tfinal double haxeHagaQoPal6 = katakano?.fontSize ?? " + HAXE_K61E_QO.pal6 + ".0;",
		"\t\tfinal double haxeK61eKek = haxeHagaQoPal6 * " + HAXE_K61E_QO.pal6S2yot2ba + ";",
		"\t\tfinal double haxeQaqun2Pal6 = haxeHagaQoPal6 * " + HAXE_K61E_QO.pal6Qaqun2S2yot2ba + ";",
		"\t\tif (haxeFal1iqaiPal6 == 0) {",
		"\t\t\treturn Wrap(spacing: haxeQaqun2Pal6, textDirection: TextDirection.rtl, alignment: haxeQoSefak == TextAlign.center ? WrapAlignment.center : WrapAlignment.start, crossAxisAlignment: WrapCrossAlignment.center, children: <Widget>[",
		"\t\t\t\tfor (final String haxeXez in haxeKekS2banaQo) FittedBox(fit: BoxFit.scaleDown, child: Transform.flip(flipX: true, child: Text(haxeXez, style: katakano, textDirection: TextDirection.ltr, softWrap: false, maxLines: 1, textScaler: textScaler))),",
		"\t\t\t]);",
		"\t\t}",
		"\t\tfinal List<Widget> haxeK61eCsara = <Widget>[];",
		"\t\tfor (int haxeI = 0; haxeI < haxeCa1ara.length; haxeI++) {",
		"\t\t\tif (haxeI > 0) haxeK61eCsara.add(SizedBox(width: haxeQaqun2Pal6));",
		"\t\t\tfinal Widget haxeK61eKekQo = SizedBox(height: haxeK61eKek, child: Center(child: Text(haxeCa1ara[haxeI], style: katakano, textDirection: TextDirection.ltr, textAlign: TextAlign.center, softWrap: false, maxLines: 1, overflow: TextOverflow.visible, textScaler: textScaler)));",
		"\t\t\thaxeK61eCsara.add(RotatedBox(quarterTurns: haxeHagaFal1iqai, child: Transform.flip(flipX: haxeRtl, child: haxeK61eKekQo)));",
		"\t\t}",
		"\t\tfinal Widget haxeKantoKek = Row(mainAxisSize: MainAxisSize.min, mainAxisAlignment: haxeTcii, textDirection: TextDirection.ltr, crossAxisAlignment: CrossAxisAlignment.center, children: haxeK61eCsara);",
		"\t\treturn FittedBox(fit: BoxFit.scaleDown, alignment: haxeKubaQoSefak, child: haxeKantoKek);",
		"\t}",
		"",
		"\tstatic Widget kf2HaxeRupaQoK61e(String k61e, {Key? key, TextStyle? katakano, TextAlign? textAlign, bool? softWrap, TextOverflow? overflow, int? maxLines, TextScaler? textScaler, Locale? locale, StrutStyle? strutStyle, TextWidthBasis? textWidthBasis, TextHeightBehavior? textHeightBehavior, TextDirection? textDirection, Color? selectionColor, bool? haxeCepu}) {",
		"\t\tif (haxeCepu ?? HaxeWeh2.haxeRupaQoK61eCepu) {",
		"\t\t\treturn HaxeWeh2.kf2HaxeRupaCepuQoK61e(k61e, key: key, katakano: katakano, textAlign: textAlign, textScaler: textScaler);",
		"\t\t}",
		"\t\treturn kf2HaxeQoK61e(k61e, key: key, katakano: katakano, textAlign: textAlign, softWrap: softWrap, overflow: overflow, maxLines: maxLines, textScaler: textScaler, locale: locale, strutStyle: strutStyle, textWidthBasis: textWidthBasis, textHeightBehavior: textHeightBehavior, textDirection: textDirection, selectionColor: selectionColor, haxeRupa: true);",
		"\t}",
		"",
		"\tstatic double kf2HaxeRupaCepuQoLha([double haxeHagaQoPal6 = " + HAXE_K61E_QO.pal6 + "]) => haxeHagaQoPal6 * " + HAXE_K61E_QO.kutsuqS2yot2ba + " * 2;",
		"",
		"\tstatic Widget kf2HaxeRupaCepuQoK61e(String k61e, {Key? key, TextStyle? katakano, TextAlign? textAlign, TextScaler? textScaler}) {",
		"\t\tfinal List<String> haxeCa1ara = HaxeWeh2.kf2HaxeVacepu(k61e);",
		"\t\tif (haxeCa1ara.isEmpty) return const SizedBox.shrink();",
		"\t\treturn LayoutBuilder(builder: (BuildContext qaroxema, BoxConstraints pal6Sefak) {",
		"\t\t\tfinal TextStyle haxeK61eKekQoQo = DefaultTextStyle.of(qaroxema).style.merge(katakano);",
		"\t\t\tfinal double haxeHagaQoPal6 = haxeK61eKekQoQo.fontSize ?? " + HAXE_K61E_QO.pal6 + ".0;",
		"\t\t\tfinal double haxeKutsuq = haxeHagaQoPal6 * " + HAXE_K61E_QO.kutsuqS2yot2ba + ";",
		"\t\t\tfinal double haxeQoQaqun2 = haxeHagaQoPal6 * " + HAXE_K61E_QO.pal6Qaqun2S2yot2ba + ";",
		"\t\t\tfinal TextScaler haxePal6KekQoHat = textScaler ?? TextScaler.noScaling;",
		"\t\t\tfinal List<double> haxeWelaHat = haxeCa1ara.map((String haxeK61eKekQo) => HaxeWeh2.kf2HaxeK61ePal6(haxeK61eKekQo, haxeK61eKekQoQo, haxeS2yot2ba: haxePal6KekQoHat).width).toList();",
		"\t\t\tfinal double haxePuf2H = pal6Sefak.hasBoundedHeight ? pal6Sefak.maxHeight : haxeKutsuq * " + HAXE_K61E_QO.pal6Rawa + ".0;",
		"\t\t\tfinal int haxePuf2KantoPal6 = (haxePuf2H / haxeKutsuq).floor().clamp(haxeCa1ara.length < 2 ? 1 : 2, haxeCa1ara.length);",
		"\t\t\tfinal int haxeKantoKekPal6 = (haxeCa1ara.length / haxePuf2KantoPal6).ceil().clamp(1, haxeCa1ara.length);",
		"\t\t\tfinal int haxeKantoPal6 = (haxeCa1ara.length / haxeKantoKekPal6).ceil();",
		"\t\t\tfinal List<Widget> haxeKantoCsara = <Widget>[];",
		"\t\t\tfinal List<double> haxeKantoKekWela = <double>[];",
		"\t\t\tint haxeN2kKek = 0;",
		"\t\t\tfor (int haxeC = 0; haxeC < haxeKantoKekPal6 && haxeN2kKek < haxeCa1ara.length; haxeC++) {",
		"\t\t\t\tfinal int haxeKekTlakak = haxeCa1ara.length - haxeN2kKek;",
		"\t\t\t\tfinal int haxeKantoTlakak = haxeKantoKekPal6 - haxeC;",
		"\t\t\t\tfinal int haxePal6Kek = (haxeKekTlakak / haxeKantoTlakak).ceil();",
		"\t\t\t\tdouble haxeKantoKekSefini = 0.0;",
		"\t\t\t\tfinal List<Widget> haxeKutsuqCsara = <Widget>[];",
		"\t\t\t\tfor (int haxeR = 0; haxeR < haxePal6Kek && haxeN2kKek < haxeCa1ara.length; haxeR++) {",
		"\t\t\t\t\tfinal String haxeK61eKekQo = haxeCa1ara[haxeN2kKek];",
		"\t\t\t\t\tfinal double haxeK61eKekQoW = haxeWelaHat[haxeN2kKek];",
		"\t\t\t\t\tif (haxeKantoKekSefini < haxeK61eKekQoW) haxeKantoKekSefini = haxeK61eKekQoW;",
		"\t\t\t\t\thaxeKutsuqCsara.add(SizedBox(height: haxeKutsuq, child: Center(child: Transform.flip(flipX: HaxeWeh2.haxeRupaQoK61eRtl, child: Text(haxeK61eKekQo, style: haxeK61eKekQoQo, textDirection: TextDirection.ltr, textAlign: TextAlign.center, softWrap: false, maxLines: 1, textScaler: textScaler)))));",
		"\t\t\t\t\thaxeN2kKek++;",
		"\t\t\t\t}",
		"\t\t\t\thaxeKantoKekWela.add(haxeKantoKekSefini);",
		"\t\t\t\thaxeKantoCsara.add(SizedBox(width: haxeKantoKekSefini, child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.center, children: haxeKutsuqCsara)));",
		"\t\t\t}",
		"\t\t\tfinal List<Widget> haxeKantoTsiizo = <Widget>[];",
		"\t\t\tdouble haxeQoPal6HatW = 0.0;",
		"\t\t\tfor (int haxeCi = 0; haxeCi < haxeKantoCsara.length; haxeCi++) {",
		"\t\t\t\tfinal int haxeC = HaxeWeh2.haxeRupaQoK61eRtl ? haxeKantoCsara.length - 1 - haxeCi : haxeCi;",
		"\t\t\t\tif (haxeCi > 0) { haxeKantoTsiizo.add(SizedBox(width: haxeQoQaqun2)); haxeQoPal6HatW += haxeQoQaqun2; }",
		"\t\t\t\tfinal double haxeKantoKekSefini = haxeKantoKekWela[haxeC];",
		"\t\t\t\thaxeQoPal6HatW += haxeKantoKekSefini;",
		"\t\t\t\thaxeKantoTsiizo.add(haxeKantoCsara[haxeC]);",
		"\t\t\t}",
		"\t\t\tfinal double haxeQoPal6HatH = haxeKantoPal6 * haxeKutsuq;",
		"\t\t\tfinal AlignmentGeometry haxeQoSefak = (textAlign == null || textAlign == TextAlign.center) ? Alignment.center : ((textAlign == TextAlign.right || textAlign == TextAlign.end) ? Alignment.centerRight : Alignment.centerLeft);",
		"\t\t\tfinal Widget haxeQoK61eKuba = SizedBox(width: haxeQoPal6HatW, height: haxeQoPal6HatH, child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: haxeKantoTsiizo));",
		"\t\t\tif (!pal6Sefak.hasBoundedWidth && !pal6Sefak.hasBoundedHeight) return haxeQoK61eKuba;",
		"\t\t\treturn FittedBox(fit: BoxFit.scaleDown, alignment: haxeQoSefak, child: haxeQoK61eKuba);",
		"\t\t});",
		"\t}",
		"",
		"\tstatic List<double> kf2HaxeKa5ikQoKa5ikS2banaQo(String ksaka, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {",
		"\t\tfinal haxePal6 = HaxeWeh2.haxeKa5ik[ksaka]!;",
		"\t\tfinal haxePuf2 = HaxeWeh2.haxeQaqun2['qaqun2_puf2']!;",
		"\t\tfinal bool haxeSefiniAla = haxeSefini.isFinite && haxeSefini > 0;",
		"\t\tfinal bool haxeL6daAla = haxeL6da.isFinite && haxeL6da > 0;",
		"\t\tfinal double haxeQoHat = haxeSefiniAla && haxeL6daAla",
		"\t\t\t? (haxeSefini < haxeL6da ? haxeSefini : haxeL6da)",
		"\t\t\t: (haxeSefiniAla ? haxeSefini : (haxeL6daAla ? haxeL6da : 0.0));",
		"\t\tfinal haxeTlakak1 = haxePuf2 * haxePal6[2];",
		"\t\tfinal haxeTlakak2 = haxePuf2 * haxePal6[3];",
		"\t\tfinal haxeR1raw = haxePal6[0] * haxeQoHat;",
		"\t\tfinal haxeR2raw = (haxePal6.length > 2 ? haxePal6[1] : haxePal6[0]) * haxeQoHat;",
		"\t\tfinal haxeR1 = haxeR1raw < haxeTlakak1 ? haxeR1raw : haxeTlakak1;",
		"\t\tfinal haxeR2 = haxeR2raw < haxeTlakak2 ? haxeR2raw : haxeTlakak2;",
		"\t\tfinal bool haxeXesaka = !haxeRupa && HaxeWeh2.haxeC2w2qFal1iqaiPal6 != 0;",
		"\t\treturn haxeXesaka",
		"\t\t\t? <double>[haxeR2, haxeR1, haxeR2, haxeR1]",
		"\t\t\t: <double>[haxeR1, haxeR2, haxeR1, haxeR2];",
		"\t}",
		"",
		"\tstatic bool kf2HaxeQoKa5ikKantiistif(List<double> haxeA, List<double> haxeB) {",
		"\t\tif (haxeA.length != haxeB.length) return false;",
		"\t\tfor (int haxeN2k = 0; haxeN2k < haxeA.length; haxeN2k++) {",
		"\t\t\tif ((haxeA[haxeN2k] - haxeB[haxeN2k]).abs() >= " + HAXE_K61E_QO.ka5ikKanaq + ") return false;",
		"\t\t}",
		"\t\treturn true;",
		"\t}",
		"",
		"\tstatic void kf2HaxeKa5ikSaxeniK2fe() {",
		"\t\tif (HaxeWeh2.haxeQoKa5ikSaxeniK2feKek) return;",
		"\t\tHaxeWeh2.haxeQoKa5ikSaxeniK2feKek = true;",
		"\t\tFuture<void>.microtask(() {",
		"\t\t\tHaxeWeh2.haxeQoKa5ikSaxeniK2feKek = false;",
		"\t\t\tHaxeWeh2.kf2HaxeKa5ikQoXekapii();",
		"\t\t});",
		"\t}",
		"\tstatic EdgeInsets kf2HaxeQoKa5ikQaqun2Kek(RenderObject haxeQoSakHat, Set<RenderObject> haxeMoto) {",
		"\t\tRenderObject haxeCutluKek = haxeQoSakHat;",
		"\t\tfor (int haxeQoT2l2Kek = 0; haxeQoT2l2Kek < 8; haxeQoT2l2Kek++) {",
		"\t\t\tfinal List<RenderObject> haxeTsiizoCsara = <RenderObject>[];",
		"\t\t\thaxeCutluKek.visitChildren((RenderObject haxeQoKek) {",
		"\t\t\t\thaxeTsiizoCsara.add(haxeQoKek);",
		"\t\t\t});",
		"\t\t\tif (haxeTsiizoCsara.length != 1) return EdgeInsets.zero;",
		"\t\t\thaxeCutluKek = haxeTsiizoCsara[0];",
		"\t\t\tif (haxeMoto.contains(haxeCutluKek)) return EdgeInsets.zero;",
		"\t\t\tif (haxeCutluKek is RenderPadding) {",
		"\t\t\t\treturn haxeCutluKek.padding.resolve(haxeCutluKek.textDirection ?? TextDirection.ltr);",
		"\t\t\t}",
		"\t\t}",
		"\t\treturn EdgeInsets.zero;",
		"\t}",
		"",
		"\tstatic RenderObject kf2HaxeQoKa5ikQaqun2Pal6(RenderBox haxeKuba) {",
		"\t\tRenderObject haxeQaqun2Pal6 = haxeKuba;",
		"\t\tRenderObject haxeCutluKek = haxeKuba;",
		"\t\tfinal Matrix4 haxeM = Matrix4.identity();",
		"\t\twhile (haxeCutluKek.parent != null) {",
		"\t\t\tfinal RenderObject haxeKubaP6zuk = haxeCutluKek.parent!;",
		"\t\t\thaxeM.setIdentity();",
		"\t\t\thaxeKubaP6zuk.applyPaintTransform(haxeCutluKek, haxeM);",
		"\t\t\tif ((haxeM.storage[0] - 1).abs() > 1e-6 || haxeM.storage[1].abs() > 1e-6 || haxeM.storage[4].abs() > 1e-6 || (haxeM.storage[5] - 1).abs() > 1e-6) break;",
		"\t\t\thaxeCutluKek = haxeKubaP6zuk;",
		"\t\t\thaxeQaqun2Pal6 = haxeCutluKek;",
		"\t\t}",
		"\t\treturn haxeQaqun2Pal6;",
		"\t}",
		"",
		"\tstatic void kf2HaxeKa5ikQoXekapii() {",
		"\t\tfinal Set<RenderObject> haxeMoto = <RenderObject>{};",
		"\t\tfor (final _HaxeQoKa5ikSak haxeSak in HaxeWeh2.haxeQoKa5ikQoCsara) {",
		"\t\t\tif (haxeSak.kubaQo != null) haxeMoto.add(haxeSak.kubaQo!);",
		"\t\t}",
		"\t\tfinal List<_HaxeQoKa5ikAraq> haxeAraqHat = <_HaxeQoKa5ikAraq>[];",
		"\t\tfor (final _HaxeQoKa5ikSak haxeSak in HaxeWeh2.haxeQoKa5ikQoCsara) {",
		"\t\t\tif (!haxeSak.thaweni.mounted) continue;",
		"\t\t\tfinal RenderBox? haxeKuba = haxeSak.kubaQo;",
		"\t\t\tfinal String? haxeRuva = haxeSak.saxeSkexa;",
		"\t\t\tif (haxeKuba == null || haxeRuva == null || !haxeKuba.attached || !haxeKuba.hasSize) continue;",
		"\t\t\tfinal RenderObject haxeQaqun2Pal6 = HaxeWeh2.kf2HaxeQoKa5ikQaqun2Pal6(haxeKuba);",
		"\t\t\tfinal Matrix4 haxeXf = haxeKuba.getTransformTo(haxeQaqun2Pal6);",
		"\t\t\tfinal Offset haxeSaksiq = MatrixUtils.transformPoint(haxeXf, Offset.zero);",
		"\t\t\tfinal Rect haxeWelaLha = haxeSaksiq & haxeKuba.size;",
		"\t\t\tif (haxeWelaLha.width <= 0 || haxeWelaLha.height <= 0) continue;",
		"\t\t\tfinal EdgeInsets haxeQaqunii = HaxeWeh2.kf2HaxeQoKa5ikQaqun2Kek(haxeKuba, haxeMoto);",
		"\t\t\tfinal Rect haxeQoHunani = haxeQaqunii.deflateRect(haxeWelaLha);",
		"\t\t\tfinal List<double> haxeQoHat = HaxeWeh2.kf2HaxeKa5ikQoKa5ikS2banaQo(haxeRuva, haxeKuba.size.width, haxeKuba.size.height, haxeRupa: haxeSak.saxeRupa);",
		"\t\t\thaxeAraqHat.add(_HaxeQoKa5ikAraq(haxeSak, haxeKuba, haxeWelaLha, haxeQoHunani, haxeKuba.depth, haxeQoHat, List<double>.from(haxeQoHat)));",
		"\t\t}",
		"\t\tif (haxeAraqHat.isEmpty) return;",
		"\t\thaxeAraqHat.sort((_HaxeQoKa5ikAraq haxeA, _HaxeQoKa5ikAraq haxeB) => haxeB.ciina.compareTo(haxeA.ciina));",
		"\t\tfinal Map<RenderObject, _HaxeQoKa5ikAraq> haxeAraqK2fQoKuba = <RenderObject, _HaxeQoKa5ikAraq>{};",
		"\t\tfor (final _HaxeQoKa5ikAraq haxeAraq in haxeAraqHat) {",
		"\t\t\thaxeAraqK2fQoKuba[haxeAraq.kubaQo] = haxeAraq;",
		"\t\t}",
		"\t\tfinal Map<RenderObject, List<_HaxeQoKa5ikAraq>> haxePiica = <RenderObject, List<_HaxeQoKa5ikAraq>>{};",
		"\t\tbool kf2HaxeAla(List<double> haxeKa5ikCa1ara) => haxeKa5ikCa1ara.any((double haxeKa5ikWela) => haxeKa5ikWela > 0);",
		"\t\tfor (final _HaxeQoKa5ikAraq haxeAraq in haxeAraqHat) {",
		"\t\t\tif (!kf2HaxeAla(haxeAraq.k2feKek)) continue;",
		"\t\t\tRenderObject? haxePutse = haxeAraq.kubaQo.parent;",
		"\t\t\twhile (haxePutse != null) {",
		"\t\t\t\tfinal RenderObject haxeKubaP6zukKuba = haxePutse;",
		"\t\t\t\tif (haxeAraqK2fQoKuba.containsKey(haxeKubaP6zukKuba)) haxePiica.putIfAbsent(haxeKubaP6zukKuba, () => <_HaxeQoKa5ikAraq>[]).add(haxeAraq);",
		"\t\t\t\thaxePutse = haxeKubaP6zukKuba.parent;",
		"\t\t\t}",
		"\t\t}",
		"\t\tconst double haxeTol = 2.0;",
		"\t\tfor (final _HaxeQoKa5ikAraq haxeAraq in haxeAraqHat) {",
		"\t\t\tfinal List<double> haxeK2feCsara = haxeAraq.k2feKek;",
		"\t\t\tfinal List<_HaxeQoKa5ikAraq>? haxeQoKa5ikTsiizo = haxePiica[haxeAraq.kubaQo];",
		"\t\t\tif (haxeQoKa5ikTsiizo == null || !kf2HaxeAla(haxeK2feCsara)) continue;",
		"\t\t\tfinal List<double> haxeTlakakHat = <double>[-1, -1, -1, -1];",
		"\t\t\tfor (final _HaxeQoKa5ikAraq haxeAlaKek in haxeQoKa5ikTsiizo) {",
		"\t\t\t\tif (!kf2HaxeAla(haxeAlaKek.k2feKek)) continue;",
		"\t\t\t\tfinal Rect haxeOWelaLha = haxeAlaKek.raqa;",
		"\t\t\t\tfor (int haxeKa5ikKek = 0; haxeKa5ikKek < 4; haxeKa5ikKek++) {",
		"\t\t\t\t\tfinal bool haxeCtama = haxeKa5ikKek == 0 || haxeKa5ikKek == 3;",
		"\t\t\t\t\tfinal bool haxeQoSoza = haxeKa5ikKek < 2;",
		"\t\t\t\t\tdouble kf2HaxeTapu(Rect haxeKubaKek) => haxeCtama ? haxeOWelaLha.left - haxeKubaKek.left : haxeKubaKek.right - haxeOWelaLha.right;",
		"\t\t\t\t\tdouble kf2HaxeCepu(Rect haxeKubaKek) => haxeQoSoza ? haxeOWelaLha.top - haxeKubaKek.top : haxeKubaKek.bottom - haxeOWelaLha.bottom;",
		"\t\t\t\t\tif (kf2HaxeTapu(haxeAraq.bana).abs() > haxeTol || kf2HaxeCepu(haxeAraq.bana).abs() > haxeTol) continue;",
		"\t\t\t\t\tfinal double haxeTapu = kf2HaxeTapu(haxeAraq.raqa);",
		"\t\t\t\t\tfinal double haxeCepu = kf2HaxeCepu(haxeAraq.raqa);",
		"\t\t\t\t\tfinal double haxeTlakak = haxeAlaKek.k2feKek[haxeKa5ikKek] + (haxeTapu < haxeCepu ? haxeTapu : haxeCepu);",
		"\t\t\t\t\tif (haxeTlakak > haxeTlakakHat[haxeKa5ikKek]) haxeTlakakHat[haxeKa5ikKek] = haxeTlakak;",
		"\t\t\t\t}",
		"\t\t\t}",
		"\t\t\tfor (int haxeKa5ikKek = 0; haxeKa5ikKek < 4; haxeKa5ikKek++) {",
		"\t\t\t\tif (haxeTlakakHat[haxeKa5ikKek] >= 0 && haxeTlakakHat[haxeKa5ikKek] < haxeK2feCsara[haxeKa5ikKek]) {",
		"\t\t\t\t\thaxeK2feCsara[haxeKa5ikKek] = haxeTlakakHat[haxeKa5ikKek];",
		"\t\t\t\t}",
		"\t\t\t}",
		"\t\t}",
		"\t\tfor (final _HaxeQoKa5ikAraq haxeAraq in haxeAraqHat) {",
		"\t\t\tfinal _HaxeQoKa5ikSak haxeSak = haxeAraq.malaaxema;",
		"\t\t\tfinal bool haxeKekQoHat = !HaxeWeh2.kf2HaxeQoKa5ikKantiistif(haxeAraq.k2feKek, haxeAraq.xekapii);",
		"\t\t\tfinal bool haxeFal1iqaiKek = haxeKekQoHat && haxeSak.kefFal1iqai != (HaxeWeh2.haxeC2w2qFal1iqaiPal6 != 0);",
		"\t\t\tif (haxeKekQoHat != haxeSak.kefHaba || haxeFal1iqaiKek || (haxeKekQoHat && !HaxeWeh2.kf2HaxeQoKa5ikKantiistif(haxeAraq.k2feKek, haxeSak.k2feKek))) {",
		"\t\t\t\thaxeSak.k2feKek = List<double>.from(haxeAraq.k2feKek);",
		"\t\t\t\thaxeSak.kefHaba = haxeKekQoHat;",
		"\t\t\t\thaxeSak.kefFal1iqai = HaxeWeh2.haxeC2w2qFal1iqaiPal6 != 0;",
		"\t\t\t\tif (haxeSak.thaweni.mounted) haxeSak.thaweni.setState(() {});",
		"\t\t\t}",
		"\t\t\tfinal String? haxeSaxeniKsaka = haxeSak.saxeSkexa;",
		"\t\t\tif (haxeSaxeniKsaka != null) {",
		"\t\t\t\tfinal List<double> haxeKa5ikSaxeni = HaxeWeh2.kf2HaxeKa5ikQoKa5ikS2banaQo(haxeSaxeniKsaka, haxeAraq.kubaQo.size.width, haxeAraq.kubaQo.size.height, haxeRupa: haxeSak.saxeRupa);",
		"\t\t\t\tif (kf2HaxeAla(haxeKa5ikSaxeni)) {",
		"\t\t\t\t\tfinal String haxeKekQo = HaxeWeh2.kf2HaxeKa5ikKekQo(haxeSaxeniKsaka, haxeSak.saxeRupa);",
		"\t\t\t\t\tfinal List<double>? haxeKekS2bana = HaxeWeh2.haxeKa5ikKek[haxeKekQo];",
		"\t\t\t\t\tif (haxeKekS2bana == null || !HaxeWeh2.kf2HaxeQoKa5ikKantiistif(haxeKekS2bana, haxeKa5ikSaxeni)) {",
		"\t\t\t\t\t\tHaxeWeh2.haxeKa5ikKek[haxeKekQo] = List<double>.from(haxeKa5ikSaxeni);",
		"\t\t\t\t\t\tHaxeWeh2.haxeKa5ikKekSaxeniK2feKek();",
		"\t\t\t\t\t}",
		"\t\t\t\t}",
		"\t\t\t}",
		"\t\t}",
		"\t}",
		"",
		"\tstatic BorderRadius kf2HaxeKa5ikCatu5ek(String ksaka, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {",
		"\t\tfinal haxeSak = HaxeWeh2.haxeQoKa5ikKakzik;",
		"\t\tif (haxeSak != null && haxeSak.saxeSkexa == null) {",
		"\t\t\thaxeSak.saxeSkexa = ksaka;",
		"\t\t\thaxeSak.saxeRupa = haxeRupa;",
		"\t\t}",
		"\t\tfinal bool haxeSefiniAla = haxeSefini.isFinite && haxeSefini > 0;",
		"\t\tfinal bool haxeL6daAla = haxeL6da.isFinite && haxeL6da > 0;",
		"\t\tList<double>? haxeKekS2bana = haxeSak?.kakzikTlakak(ksaka, haxeRupa);",
		"\t\tif (haxeKekS2bana == null && !haxeSefiniAla && !haxeL6daAla) {",
		"\t\t\thaxeKekS2bana = HaxeWeh2.haxeKa5ikKek[HaxeWeh2.kf2HaxeKa5ikKekQo(ksaka, haxeRupa)];",
		"\t\t}",
		"\t\tfinal List<double> haxeKa5ikSaxeni = haxeKekS2bana ?? HaxeWeh2.kf2HaxeKa5ikQoKa5ikS2banaQo(ksaka, haxeSefini, haxeL6da, haxeRupa: haxeRupa);",
		"\t\treturn BorderRadius.only(",
		"\t\t\ttopLeft: Radius.circular(haxeKa5ikSaxeni[0]),",
		"\t\t\ttopRight: Radius.circular(haxeKa5ikSaxeni[1]),",
		"\t\t\tbottomRight: Radius.circular(haxeKa5ikSaxeni[2]),",
		"\t\t\tbottomLeft: Radius.circular(haxeKa5ikSaxeni[3]),",
		"\t\t);",
		"\t}",
		"",
		"\tstatic BorderRadius kf2HaxeRupaKa5ikCatu5ek(String ksaka, double haxeSefini, double haxeL6da) {",
		"\t\treturn HaxeWeh2.kf2HaxeKa5ikCatu5ek(ksaka, haxeSefini, haxeL6da, haxeRupa: true);",
		"\t}",
		"",
		"\tstatic BorderRadius kf2HaxeCat2baQoKa5ik(double haxeSefini, double haxeL6da) {",
		"\t\treturn HaxeWeh2.kf2HaxeKa5ikCatu5ek('" + cat2ba.ka5ik + "', haxeSefini, haxeL6da);",
		"\t}",
		"",
		"\tstatic BorderRadius kf2HaxeCa12naQoKa5ik(double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {",
		"\t\treturn HaxeWeh2.kf2HaxeKa5ikCatu5ek('" + ca12na.ka5ik + "', haxeSefini, haxeL6da, haxeRupa: haxeRupa);",
		"\t}",
		"",
		"\tstatic BorderRadius kf2HaxeVem2QoQoKa5ik(double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {",
		"\t\treturn HaxeWeh2.kf2HaxeKa5ikCatu5ek('" + haxeVem2Qo.ka5ik + "', haxeSefini, haxeL6da, haxeRupa: haxeRupa);",
		"\t}",
		"",
		"\tstatic BorderSide kf2HaxeCatu5ekQoCatu5ek(String ksaka, bool haxe1ijesai) {",
		"\t\tfinal haxeCatu5ek = HaxeWeh2.haxeCatu5ek[ksaka]!;",
		"\t\tfinal haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);",
		"\t\treturn BorderSide(width: haxeCatu5ek.pal6, color: haxeSkexa[haxeCatu5ek.weh2]!);",
		"\t}",
		"",
		...k2fFlutterHaba("thala", "kf2HaxeThalaHaba"),
		...k2fFlutterHaba("sukf2quthala", "kf2HaxeSukf2quthalaHaba"),
		"",
		...k2fFlutterHaba("ca12na", "kf2HaxeCa12naHaba"),
		"",
		...k2fFlutterHaba("flak", "kf2HaxeFlakHaba"),
		"",
		...k2fFlutterFlakKefHaba(),
		"",
		...k2fFlutterHaba("sozanu", "kf2HaxeSozanuHaba"),
		"",
		...k2fFlutterHaba("cakaxa", "kf2HaxeCakaxaHaba"),
		"",
		...k2fFlutterHaba("ksaka", "kf2HaxeKsakaHaba"),
		"",
		...k2fFlutterHaba("c2w2qkuba", "kf2HaxeC2w2qkubaHaba"),
		"",
		...k2fFlutterHaba("sak", "kf2HaxeSakHaba"),
		"",
		...k2fFlutterHaba("vem2", "kf2HaxeVem2Haba"),
		"",
		...k2fFlutterHaba("weh2", "kf2HaxeWeh2Haba"),
		"",
		...k2fFlutterHaba("cab6tem2", "kf2HaxeCab6tem2Haba"),
		"",
		...k2fFlutterHaba("cab6tem2Kek", "kf2HaxeCab6tem2KekHaba"),
		"",
		...k2fFlutterHaba("thalaN2tase", "kf2HaxeThalaN2taseHaba"),
		"",
		...k2fFlutterDartCa1ara(`
	static ButtonStyle kf2HaxeQoCa12naQo(bool haxe1ijesai, double haxeSefini, double haxeL6da, {required bool haxeRupa, required String weh2, required String saxeni, required String c2x, required String kef, required String catu5ek, required String ka5ik, required String ka5ikC2x, required EdgeInsetsGeometry haxeQaqun2Kek, required Size haxeM2m2}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return ButtonStyle(
			backgroundColor: WidgetStateProperty.resolveWith<Color>((Set<WidgetState> haxeSefak) {
				if (haxeSefak.contains(WidgetState.pressed)) return haxeSkexa[c2x]!;
				return haxeSkexa[haxeSefak.contains(WidgetState.hovered) || haxeSefak.contains(WidgetState.focused) ? saxeni : weh2]!;
			}),
			foregroundColor: WidgetStatePropertyAll<Color>(haxeSkexa[kef]!),
			textStyle: WidgetStatePropertyAll<TextStyle>(HaxeWeh2.kf2HaxeKefQo()),
			side: WidgetStatePropertyAll<BorderSide>(HaxeWeh2.kf2HaxeCatu5ekQoCatu5ek(catu5ek, haxe1ijesai)),
			shape: WidgetStateProperty.resolveWith<OutlinedBorder>((Set<WidgetState> haxeSefak) {
				return RoundedRectangleBorder(borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek(haxeSefak.contains(WidgetState.pressed) ? ka5ikC2x : ka5ik, haxeSefini, haxeL6da, haxeRupa: haxeRupa));
			}),
			padding: WidgetStatePropertyAll<EdgeInsetsGeometry>(haxeQaqun2Kek),
			minimumSize: WidgetStatePropertyAll<Size>(haxeM2m2),
			tapTargetSize: MaterialTapTargetSize.shrinkWrap,
			overlayColor: const WidgetStatePropertyAll<Color>(Colors.transparent),
			surfaceTintColor: const WidgetStatePropertyAll<Color>(Colors.transparent),
			shadowColor: const WidgetStatePropertyAll<Color>(Colors.transparent),
			elevation: const WidgetStatePropertyAll<double>(0),
		);
	}

	static InputDecoration kf2HaxeQoCat2baHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {required String weh2, required String kefSost2, required String catu5ek, required String ka5ik, required EdgeInsetsGeometry haxeQaqun2Kek}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		final OutlineInputBorder haxeCatu5ek = OutlineInputBorder(borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek(ka5ik, haxeSefini, haxeL6da), borderSide: HaxeWeh2.kf2HaxeCatu5ekQoCatu5ek(catu5ek, haxe1ijesai));
		return InputDecoration(
			filled: true,
			fillColor: haxeSkexa[weh2],
			hintStyle: TextStyle(color: haxeSkexa[kefSost2]),
			contentPadding: haxeQaqun2Kek,
			border: haxeCatu5ek,
			enabledBorder: haxeCatu5ek,
			focusedBorder: haxeCatu5ek,
		);
	}
`),
		...k2fFlutterCa12naQo("ca12na", "kf2HaxeCa12naQo", "0, " + ca12naPal6M2m2),
		"",
		"\tstatic ButtonStyle kf2HaxeRupaCa12naQo(bool haxe1ijesai, double haxeSefini, double haxeL6da) {",
		"\t\treturn HaxeWeh2.kf2HaxeCa12naQo(haxe1ijesai, haxeSefini, haxeL6da, haxeRupa: true).copyWith(minimumSize: WidgetStatePropertyAll<Size>(Size.zero), padding: WidgetStatePropertyAll<EdgeInsetsGeometry>(EdgeInsets.zero));",
		"\t}",
		"",
		...k2fFlutterCa12naQo("ksakaKek", "kf2HaxeKsakaKekQo", ksakaKekPal6Sak + ", 0"),
		"",
		...k2fFlutterCat2baHaba("cat2ba", "kf2HaxeCat2baHaba"),
		"",
		...k2fFlutterCat2baHaba("sukf2qani", "kf2HaxeQoS2banaHaba"),
		"",
		"\tstatic BoxDecoration kf2HaxeK2feS2banaKekHaba(bool haxe1ijesai, bool sukfiiq, double haxeSefini, double haxeL6da) {",
		"\t\tfinal haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);",
		"\t\treturn BoxDecoration(",
		"\t\t\tcolor: sukfiiq ? haxeSkexa['tanek_3ohe'] : haxeSkexa['tanek_sost2'],",
		"\t\t\tborder: Border.all(color: sukfiiq ? haxeSkexa['kef_geles']! : haxeSkexa['tanek_sost2']!, width: " + k2feS2banaKekCatu5ekPal6 + "),",
		"\t\t\tborderRadius: BorderRadius.circular(HaxeWeh2.haxeQaqun2['qaqun2_m2m2']!),",
		"\t\t);",
		"\t}",
		"",
		"\tstatic BoxDecoration kf2HaxeQoN2kHaba(bool haxe1ijesai) {",
		"\t\tfinal haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);",
		"\t\treturn BoxDecoration(color: haxeSkexa['kef_geles'], borderRadius: BorderRadius.circular(HaxeWeh2.haxeQaqun2['qaqun2_m2m2']! / 2));",
		"\t}",
		"",
		"\tstatic double kf2HaxeVem2QoLha() => HaxeWeh2.haxeQaqun2['qaqun2_puf2']! + HaxeWeh2.haxeQaqun2['qaqun2_x2x2q']! + HaxeWeh2.haxeQaqun2['qaqun2_m2m2']! / 2;",
		"",
		"\tstatic BoxDecoration kf2HaxeSkakefaniHaba(bool haxe1ijesai) {",
		"\t\tfinal haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);",
		"\t\tfinal HaxeCatu5ek haxeCatu5ek = HaxeWeh2.haxeCatu5ek['catu5ek_1']!;",
		"\t\treturn BoxDecoration(",
		"\t\t\tcolor: haxeSkexa['kef_geles'],",
		"\t\t\tborder: Border.all(color: haxeSkexa[haxeCatu5ek.weh2]!, width: haxeCatu5ek.pal6),",
		"\t\t\tborderRadius: BorderRadius.circular(HaxeWeh2.haxeQaqun2['qaqun2_m2m2']!),",
		"\t\t);",
		"\t}",
		"",
		"\tstatic BoxDecoration kf2HaxeCan2kKantoKubaHaba(bool haxe1ijesai) {",
		"\t\tfinal haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);",
		"\t\treturn BoxDecoration(color: haxeSkexa['kef_geles'], borderRadius: BorderRadius.circular(HaxeWeh2.haxeCan2kKa5ik));",
		"\t}",
		"",
		"\tstatic Widget kf2HaxeCan2kKantoKuba(bool haxe1ijesai, double haxeSefini, double haxeL6da) {",
		"\t\treturn Container(width: haxeSefini, height: haxeL6da, decoration: HaxeWeh2.kf2HaxeCan2kKantoKubaHaba(haxe1ijesai));",
		"\t}",
		"",
		"\tstatic SliderThemeData kf2HaxeVem2Tom6nu(bool haxe1ijesai) {",
		"\t\tfinal haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);",
		"\t\treturn SliderThemeData(",
		"\t\t\ttrackHeight: HaxeWeh2.kf2HaxeVem2QoLha(),",
		"\t\t\tactiveTrackColor: haxeSkexa['" + kf2HaxeQo("vem2").weh2 + "'],",
		"\t\t\tinactiveTrackColor: haxeSkexa['" + kf2HaxeQo("vem2").weh2 + "'],",
		"\t\t\tthumbColor: haxeSkexa['kef_geles'],",
		"\t\t\toverlayColor: Colors.transparent,",
		"\t\t\toverlayShape: RoundSliderOverlayShape(overlayRadius: HaxeWeh2.kf2HaxeVem2QoLha() / 2),",
		"\t\t\tshowValueIndicator: ShowValueIndicator.never,",
		"\t\t\tthumbShape: HaxeVem2QoVem2KekKubaQo(haxe1ijesai: haxe1ijesai),",
		"\t\t\ttrackShape: HaxeVem2KubaQo(haxe1ijesai: haxe1ijesai),",
		"\t\t);",
		"\t}",
		"",

		...k2fFlutterDartCa1ara(`
	static Widget kf2HaxeCab6tem2({required double haxeVem2Kek, bool haxe1ijesai = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return HaxePal6K2f(k2fKek: (BuildContext qaroxema, BoxConstraints pal6Sefak, Size haxePal6) {
			final BoxDecoration haxeHaba = HaxeWeh2.kf2HaxeCab6tem2Haba(haxe1ijesai, haxePal6.width, haxePal6.height);
			final HaxeCatu5ek haxeCab6tem2KekCatu5ek = HaxeWeh2.haxeCatu5ek['catu5ek_hunani']!;
			final double haxeCab6tem2KekLha = ${cab6tem2KekPal6} + ${cab6tem2Pad[2]} + ${cab6tem2Pad[3]} + haxeCab6tem2KekCatu5ek.pal6 * 2;
			return HaxeWeh2.kf2HaxeT2l2Kuba(
				qo: 'cab6tem2',
				haxeHaba: haxeHaba,
				child: Container(
					decoration: haxeHaba,
					padding: EdgeInsetsDirectional.fromSTEB(${cab6tem2Pad[0]}, ${cab6tem2Pad[2]}, ${cab6tem2Pad[1]}, ${cab6tem2Pad[3]}),
					child: SizedBox(
						height: haxeCab6tem2KekLha,
						child: FractionallySizedBox(
							alignment: AlignmentDirectional.centerStart,
							widthFactor: haxeVem2Kek.clamp(0.0, 1.0),
							child: DecoratedBox(
								decoration: BoxDecoration(
									color: haxeSkexa['kef_geles'],
									border: Border.all(color: haxeSkexa[haxeCab6tem2KekCatu5ek.weh2]!, width: haxeCab6tem2KekCatu5ek.pal6),
									borderRadius: BorderRadius.circular(haxeCab6tem2KekLha / 2),
								),
							),
						),
					),
				),
			);
		});
	}`),
		"",
		...k2fFlutterDartCa1ara(`
	static Widget kf2HaxeKsaka({required Widget haxeKek, bool haxe1ijesai = false, bool haxeRupa = false}) {
		return HaxePal6K2f(k2fKek: (BuildContext qaroxema, BoxConstraints pal6Sefak, Size haxePal6) {
			final BoxDecoration haxeHaba = HaxeWeh2.kf2HaxeKsakaHaba(haxe1ijesai, haxePal6.width, haxePal6.height, haxeRupa: haxeRupa);
			return HaxeWeh2.kf2HaxeT2l2Kuba(
				qo: 'ksaka',
				haxeHaba: haxeHaba,
				child: Container(
					padding: EdgeInsetsDirectional.fromSTEB(${ksakaQaqun2[0]}, ${ksakaQaqun2[2]}, ${ksakaQaqun2[1]}, ${ksakaQaqun2[3]}),
					decoration: haxeHaba,
					child: HaxeWeh2.kf2HaxeQaqun2Kek(haxeKek),
				),
			);
		});
	}

	static ScrollBehavior kf2HaxeS2banaKek() => const HaxeS2banaKek();

	static Widget kf2HaxeT2l2Weh2Kuba({ ImageProvider? haxeT2l2T2l2Sak }) {
		final Color haxeGeles = HaxeWeh2.kf2HaxeSkexa(false)['t2l2_geles']!;
		if (HaxeWeh2.haxeT2l2Saxe != HaxeT2l2.tahaq) return ColoredBox(color: haxeGeles);
		final Widget haxeT2l2Kek = ColoredBox(color: haxeGeles);
		if (haxeT2l2T2l2Sak == null) return haxeT2l2Kek;
		final Widget haxeT2l2Sak = Image(image: haxeT2l2T2l2Sak, fit: BoxFit.cover, gaplessPlayback: true, errorBuilder: (BuildContext qaroxema, Object error, StackTrace? stackTrace) => haxeT2l2Kek);
		if (HaxeWeh2.haxeT2l2S2yot2baSaxe == HaxeT2l2S2yot2ba.t2l2) {
			return ClipRect(child: Stack(fit: StackFit.expand, children: <Widget>[
				RepaintBoundary(child: ImageFiltered(imageFilter: HaxeWeh2.haxeMahaK2f, child: Transform.scale(scale: HaxeWeh2.haxeMahaS2yot2ba, child: haxeT2l2Sak))),
				ColoredBox(color: HaxeWeh2.kf2HaxeKs2buWeh2(false)),
			]));
		}
		return Stack(fit: StackFit.expand, children: <Widget>[haxeT2l2Sak]);
	}

	static Widget kf2HaxeT2l2T2l2Kuba({ required String qo, required BorderRadiusGeometry? haxeQoKa5ik, required Widget child }) {
		if (HaxeWeh2.haxeQoT2l2[qo] != true) return child;
		return _HaxeT2l2T2l2Kuba(qo: qo, haxeQoKa5ik: haxeQoKa5ik, child: child);
	}

	static Widget kf2HaxeT2l2Kuba({ required String qo, required BoxDecoration haxeHaba, required Widget child }) {
		return HaxeWeh2.kf2HaxeT2l2T2l2Kuba(qo: qo, haxeQoKa5ik: haxeHaba.borderRadius, child: child);
	}`),
		"",
		"\tstatic const String haxeKefHaga = 'Gawekiif';",
		"",
		"\tstatic const List<String> haxeKefHagaKek = <String>['GawekiifKekA', 'GawekiifKekB'];",
		"",
		"\tstatic TextStyle kf2HaxeKefQo({Color? weh2, double pal6 = " + HAXE_K61E_QO.pal6 + "}) => TextStyle(fontSize: pal6, color: weh2, fontFamily: haxeKefHaga, fontFamilyFallback: haxeKefHagaKek);",
		"",
		"\tstatic const Map<String, String> haxeTbo = <String, String>{",
		...HAXE_TBO_CA1ARA.map(([ ksaka, val6 ]) => "\t\t'" + ksaka + "': '" + val6 + "',"),
		"\t};",
		"",
		"\tstatic final List<String> haxeTboKsaka = haxeTbo.keys.toList()..sort((haxeKek, haxeKekTol6) => haxeKekTol6.length.compareTo(haxeKek.length));",
		"",
		"\tstatic Map<String, List<String>> haxeSkakefani = <String, List<String>>{};",
		"",
		"\tstatic void kf2HaxeSkakefaniSaxeni(Map<String, List<String>> ca1ara) {",
		"\t\thaxeSkakefani = Map<String, List<String>>.from(ca1ara);",
		"\t\thaxeTboCsara.clear();",
		"\t}",
		"",
		"\tstatic String kf2HaxeSkakefani(String k61e) {",
		"\t\tfinal List<String>? haxeKefSkexa = haxeSkakefani[k61e];",
		"\t\tif (haxeKefSkexa == null) return k61e;",
		"\t\treturn haxeGawe == 'en' ? haxeKefSkexa[1] : haxeKefSkexa[0];",
		"\t}",
		"",
		"\tstatic final Map<(String, String), String> haxeTboCsara = <(String, String), String>{};",
		"",
		"\tstatic String kf2HaxeTbo(String k61e) {",
		"\t\tfinal (String, String) haxeKsaka = (haxeGawe, k61e);",
		"\t\tfinal String? haxeKekQo = haxeTboCsara[haxeKsaka];",
		"\t\tif (haxeKekQo != null) return haxeKekQo;",
		"\t\tvar haxeK61e = kf2HaxeSkakefani(k61e);",
		"\t\tfor (final ksaka in haxeTboKsaka) {",
		"\t\t\thaxeK61e = haxeK61e.replaceAll(ksaka, haxeTbo[ksaka]!);",
		"\t\t}",
		"\t\tif (haxeTboCsara.length >= 1024) haxeTboCsara.clear();",
		"\t\treturn haxeTboCsara[haxeKsaka] = haxeK61e;",
		"\t}",
		"\tstatic ThemeData kf2HaxeTom6nu({bool haxe1ijesai = false}) {",
		"\t\tfinal haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);",
		"\t\tfinal ColorScheme haxeWeh2Tomaanu = ColorScheme.fromSeed(seedColor: haxeSkexa['tanek_3ohe']!, brightness: haxe1ijesai ? Brightness.light : Brightness.dark).copyWith(primary: haxeSkexa['tanek_3ohe'], onPrimary: haxeSkexa['kef_geles'], secondary: haxeSkexa['tanek_3ohe'], onSecondary: haxeSkexa['kef_geles'], surface: haxeSkexa['t2l2_geles'], onSurface: haxeSkexa['kef_geles'], outline: haxeSkexa['tanek_sost2']);",
		"\t\tfinal TextStyle haxeKefQo = HaxeWeh2.kf2HaxeKefQo(weh2: haxeSkexa['kef_geles']);",
		"\t\tfinal double haxeKubaPal6 = HaxeWeh2.haxeQaqun2['qaqun2_puf2']! * 3 + HaxeWeh2.haxeQaqun2['qaqun2_m2m2']!;",
		"\t\tfinal ButtonStyle haxeCa12naQo = HaxeWeh2.kf2HaxeCa12naQo(haxe1ijesai, haxeKubaPal6, haxeKubaPal6);",
		"\t\tfinal InputDecoration haxeCat2baHaba = HaxeWeh2.kf2HaxeCat2baHaba(haxe1ijesai, haxeKubaPal6, haxeKubaPal6);",
		"\t\treturn ThemeData(",
		"\t\t\tbrightness: haxe1ijesai ? Brightness.light : Brightness.dark,",
		"\t\t\tcolorScheme: haxeWeh2Tomaanu,",
		"\t\t\tsplashFactory: NoSplash.splashFactory,",
		"\t\t\tsplashColor: Colors.transparent,",
		"\t\t\thighlightColor: Colors.transparent,",
		"\t\t\thoverColor: Colors.transparent,",
		"\t\t\tfocusColor: Colors.transparent,",
		"\t\t\tscaffoldBackgroundColor: haxeSkexa['t2l2_geles'],",
		"\t\t\ttextTheme: TextTheme(bodyMedium: haxeKefQo, bodyLarge: haxeKefQo, labelLarge: haxeKefQo),",
		"\t\t\tfilledButtonTheme: FilledButtonThemeData(style: haxeCa12naQo),",
		"\t\t\toutlinedButtonTheme: OutlinedButtonThemeData(style: haxeCa12naQo),",
		"\t\t\ttextButtonTheme: TextButtonThemeData(style: haxeCa12naQo),",
		"\t\t\tinputDecorationTheme: InputDecorationThemeData(filled: haxeCat2baHaba.filled!, fillColor: haxeCat2baHaba.fillColor, hintStyle: haxeCat2baHaba.hintStyle, border: haxeCat2baHaba.border),",
		"\t\t);",
		"\t}",
		"}",
		"",
		"class HaxeVem2KubaQo extends RoundedRectSliderTrackShape {",
		"\tconst HaxeVem2KubaQo({this.haxe1ijesai = false});",
		"",
		"\tfinal bool haxe1ijesai;",
		"",
		"\tbool get isRounded => false;",
		"",
		"\t@override",
		"\tRect getPreferredRect({required RenderBox parentBox, Offset offset = Offset.zero, required SliderThemeData sliderTheme, bool isEnabled = false, bool isDiscrete = false}) {",
		"\t\tfinal double haxeVem2KantoLha = sliderTheme.trackHeight ?? HaxeWeh2.kf2HaxeVem2QoLha();",
		"\t\tfinal double haxeVem2KekQoKa5ik = HaxeWeh2.kf2HaxeVem2QoLha() / 2;",
		"\t\tfinal double haxeVem2KekQoZa = parentBox.size.width > haxeVem2KekQoKa5ik * 2 ? parentBox.size.width - haxeVem2KekQoKa5ik * 2 : 0.0;",
		"\t\treturn Rect.fromLTWH(offset.dx + haxeVem2KekQoKa5ik, offset.dy + (parentBox.size.height - haxeVem2KantoLha) / 2, haxeVem2KekQoZa, haxeVem2KantoLha);",
		"\t}",
		"",
		"\t@override",
		"\tvoid paint(PaintingContext qaroxema, Offset offset, {double additionalActiveTrackHeight = 0, required Animation<double> enableAnimation, bool isDiscrete = false, bool isEnabled = false, required RenderBox parentBox, Offset? secondaryOffset, required SliderThemeData sliderTheme, required TextDirection textDirection, required Offset thumbCenter}) {",
		"\t\tfinal double haxeVem2KantoLha = sliderTheme.trackHeight ?? HaxeWeh2.kf2HaxeVem2QoLha();",
		"\t\tfinal haxeWelaLha = Rect.fromLTWH(offset.dx, offset.dy + (parentBox.size.height - haxeVem2KantoLha) / 2, parentBox.size.width, haxeVem2KantoLha);",
		"\t\tfinal RRect haxeVem2Kanto = RRect.fromRectAndRadius(haxeWelaLha, Radius.circular(haxeWelaLha.height / 2));",
		"\t\tfinal Paint haxeP6zuk = Paint()",
		"\t\t\t..style = PaintingStyle.fill",
		"\t\t\t..color = sliderTheme.inactiveTrackColor ?? const Color(0x20FFFFFF);",
		"\t\tqaroxema.canvas.drawRRect(haxeVem2Kanto, haxeP6zuk);",
		"\t\tfinal haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);",
		"\t\tfinal HaxeCatu5ek haxeCatu5ek = HaxeWeh2.haxeCatu5ek['catu5ek_1']!;",
		"\t\tfinal double haxeVem2QoKa5ik = haxeCatu5ek.pal6 + HaxeWeh2.haxeQaqun2['qaqun2_m2m2']!;",
		"\t\tfinal Rect haxeVem2Kek = haxeWelaLha.deflate(haxeVem2QoKa5ik);",
		"\t\tfinal double haxeP6zukLha = haxeVem2Kek.height;",
		"\t\tfinal bool haxeVem2KekK2f = textDirection == TextDirection.rtl;",
		"\t\tfinal double haxeP6zukQoSoza = haxeVem2KekK2f ? (thumbCenter.dx - haxeP6zukLha / 2).clamp(haxeVem2Kek.left, haxeVem2Kek.right) : haxeVem2Kek.left;",
		"\t\tfinal double haxeP6zukTlakak = haxeVem2KekK2f ? haxeVem2Kek.right : (thumbCenter.dx + haxeP6zukLha / 2).clamp(haxeVem2Kek.left, haxeVem2Kek.right);",
		"\t\tif (haxeP6zukTlakak > haxeP6zukQoSoza) {",
		"\t\t\tfinal RRect haxeC2x = RRect.fromRectAndRadius(Rect.fromLTRB(haxeP6zukQoSoza, haxeVem2Kek.top, haxeP6zukTlakak, haxeVem2Kek.bottom), Radius.circular(haxeP6zukLha / 2));",
		"\t\t\tfinal Paint haxeC2xK2feWeh2 = Paint()",
		"\t\t\t\t..style = PaintingStyle.fill",
		"\t\t\t\t..color = haxeSkexa['kef_geles']!;",
		"\t\t\tqaroxema.canvas.drawRRect(haxeC2x, haxeC2xK2feWeh2);",
		"\t\t}",
		"\t\tfinal Paint haxeQoCatu5ek = Paint()",
		"\t\t\t..style = PaintingStyle.stroke",
		"\t\t\t..strokeWidth = haxeCatu5ek.pal6",
		"\t\t\t..color = haxeSkexa[haxeCatu5ek.weh2]!;",
		"\t\tqaroxema.canvas.drawRRect(RRect.fromRectAndRadius(haxeWelaLha.deflate(haxeCatu5ek.pal6 / 2), Radius.circular(haxeWelaLha.height / 2 - haxeCatu5ek.pal6 / 2)), haxeQoCatu5ek);",
		"\t}",
		"}",
		"",

		"class HaxeVem2QoVem2KekKubaQo extends SliderComponentShape {",
		"\tconst HaxeVem2QoVem2KekKubaQo({this.haxe1ijesai = false});",
		"",
		"\tfinal bool haxe1ijesai;",
		"",
		"\t@override",
		"\tSize getPreferredSize(bool isEnabled, bool isDiscrete) => Size(HaxeWeh2.haxeQaqun2['qaqun2_puf2']!, HaxeWeh2.haxeQaqun2['qaqun2_puf2']!);",
		"",
		"\t@override",
		"\tvoid paint(PaintingContext qaroxema, Offset center, {required Animation<double> activationAnimation, required Animation<double> enableAnimation, required bool isDiscrete, required TextPainter labelPainter, required RenderBox parentBox, required SliderThemeData sliderTheme, required TextDirection textDirection, required double value, required double textScaleFactor, required Size sizeWithOverflow}) {",
		"\t\tfinal haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);",
		"\t\tfinal double haxeP6zukQoKa5ik = (HaxeWeh2.haxeQaqun2['qaqun2_puf2']! - HaxeWeh2.haxeQaqun2['qaqun2_m2m2']!) / 2;",
		"\t\tfinal double haxeTiiqiiWela = HaxeWeh2.haxeQaqun2['qaqun2_m2m2']! / 2;",
		"\t\tfinal haxeP6zuk = Paint()",
		"\t\t\t..style = PaintingStyle.fill",
		"\t\t\t..color = sliderTheme.thumbColor ?? haxeSkexa['kef_geles']!;",
		"\t\tqaroxema.canvas.drawCircle(center, haxeP6zukQoKa5ik, haxeP6zuk);",
		"\t\tfinal haxeTiiqii = Paint()",
		"\t\t\t..style = PaintingStyle.stroke",
		"\t\t\t..strokeWidth = haxeTiiqiiWela",
		"\t\t\t..color = haxeSkexa['t2l2_geles']!;",
		"\t\tqaroxema.canvas.drawCircle(center, haxeP6zukQoKa5ik - haxeTiiqiiWela / 2, haxeTiiqii);",
		"\t}",
		"}",
		"",
	].join("\n");
}
