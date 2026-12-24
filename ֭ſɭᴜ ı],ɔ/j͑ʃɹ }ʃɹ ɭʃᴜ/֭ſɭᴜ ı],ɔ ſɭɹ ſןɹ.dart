// ſɭɹ ſᶘɔ ʌ ſɟᴜ ſɭɹ ſןɹ ⟅
import 'dart:ui' show ImageFilter;
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';

enum HaxeC2w2q { horizontalTb, horizontalBt, verticalRl, verticalLr, sidewaysRl, sidewaysLr }
enum HaxeC2w2qS2bana { ltr, rtl }
enum HaxeT2l2 { qun2, tahaq }
enum HaxeT2l2S2yot2ba { t2l2, kek }
enum HaxeKanto { tapu, cepu }
enum HaxeKantoKek { sak, s2bana }
enum HaxeSoza { soza, psaz, ctamasai, ptamasai }
enum HaxeSefak { saxeni, sost2, kimexo }

class HaxeC2w2qFal1iqai {
	const HaxeC2w2qFal1iqai(this.c2w2q, this.sakKanto, this.s2banaKanto, this.soza, this.psaz, this.saxeni, this.kimexo, this.tafkaq);
	final HaxeC2w2q c2w2q;
	final HaxeKanto sakKanto;
	final HaxeKanto s2banaKanto;
	final HaxeSoza soza;
	final HaxeSoza psaz;
	final HaxeSoza saxeni;
	final HaxeSoza kimexo;
	final int tafkaq;
}

class HaxeKantoQo {
	const HaxeKantoQo(this.c2w2q, this.s2bana, this.sakKanto, this.s2banaKanto, this.sakSaxeni, this.sakTlakak, this.s2banaSaxeni, this.s2banaTlakak, this.tafkaq);
	final HaxeC2w2q c2w2q;
	final HaxeC2w2qS2bana s2bana;
	final HaxeKanto sakKanto;
	final HaxeKanto s2banaKanto;
	final HaxeSoza sakSaxeni;
	final HaxeSoza sakTlakak;
	final HaxeSoza s2banaSaxeni;
	final HaxeSoza s2banaTlakak;
	final int tafkaq;
}

class Haxe1el2saiKantoQo {
	const Haxe1el2saiKantoQo({required this.sakSaxeni, required this.sakTlakak, required this.s2banaSaxeni, required this.s2banaTlakak});
	final double sakSaxeni;
	final double sakTlakak;
	final double s2banaSaxeni;
	final double s2banaTlakak;
}

const Map<HaxeC2w2q, HaxeC2w2qFal1iqai> haxeC2w2qFal1iqai = <HaxeC2w2q, HaxeC2w2qFal1iqai>{
	HaxeC2w2q.horizontalTb: HaxeC2w2qFal1iqai(HaxeC2w2q.horizontalTb, HaxeKanto.tapu, HaxeKanto.cepu, HaxeSoza.ctamasai, HaxeSoza.ptamasai, HaxeSoza.soza, HaxeSoza.psaz, 0),
	HaxeC2w2q.horizontalBt: HaxeC2w2qFal1iqai(HaxeC2w2q.horizontalBt, HaxeKanto.tapu, HaxeKanto.cepu, HaxeSoza.psaz, HaxeSoza.soza, HaxeSoza.ctamasai, HaxeSoza.ptamasai, 0),
	HaxeC2w2q.verticalRl: HaxeC2w2qFal1iqai(HaxeC2w2q.verticalRl, HaxeKanto.cepu, HaxeKanto.tapu, HaxeSoza.soza, HaxeSoza.psaz, HaxeSoza.ptamasai, HaxeSoza.ctamasai, 90),
	HaxeC2w2q.verticalLr: HaxeC2w2qFal1iqai(HaxeC2w2q.verticalLr, HaxeKanto.cepu, HaxeKanto.tapu, HaxeSoza.soza, HaxeSoza.psaz, HaxeSoza.ctamasai, HaxeSoza.ptamasai, 90),
	HaxeC2w2q.sidewaysRl: HaxeC2w2qFal1iqai(HaxeC2w2q.sidewaysRl, HaxeKanto.cepu, HaxeKanto.tapu, HaxeSoza.soza, HaxeSoza.psaz, HaxeSoza.ptamasai, HaxeSoza.ctamasai, 90),
	HaxeC2w2q.sidewaysLr: HaxeC2w2qFal1iqai(HaxeC2w2q.sidewaysLr, HaxeKanto.cepu, HaxeKanto.tapu, HaxeSoza.psaz, HaxeSoza.soza, HaxeSoza.ctamasai, HaxeSoza.ptamasai, 270),
};

class HaxeCatu5ek {
	const HaxeCatu5ek(this.pal6, this.weh2);

	final double pal6;
	final String weh2;
}

class HaxePal6K2f extends StatefulWidget {
	const HaxePal6K2f({super.key, required this.k2fKek});
	final Widget Function(BuildContext, BoxConstraints, Size) k2fKek;
	@override
	State<HaxePal6K2f> createState() => _HaxePal6K2fThaweni();
}

class _HaxePal6K2fThaweni extends State<HaxePal6K2f> {
	Size? haxePal6;
	late final _HaxeQoKa5ikSak haxeQoKa5ikSak = _HaxeQoKa5ikSak(this);
	@override
	void initState() {
		super.initState();
		HaxeWeh2.haxeQoKa5ikQoCsara.add(haxeQoKa5ikSak);
	}
	@override
	void dispose() {
		HaxeWeh2.haxeQoKa5ikQoCsara.remove(haxeQoKa5ikSak);
		super.dispose();
	}
	@override
	Widget build(BuildContext qaroxema) {
		return LayoutBuilder(builder: (qaroxema, pal6Sefak) {
			WidgetsBinding.instance.addPostFrameCallback((_) {
				if (!mounted) return;
				final haxeK2f = qaroxema.findRenderObject();
				if (haxeK2f is RenderBox && haxeK2f.hasSize) {
					haxeQoKa5ikSak.kubaQo = haxeK2f;
					if (haxePal6 != haxeK2f.size) {
						setState(() { haxePal6 = haxeK2f.size; });
					}
				}
				HaxeWeh2.kf2HaxeKa5ikSaxeniK2fe();
			});
			final haxePal6Kef = haxePal6 ?? Size(pal6Sefak.hasBoundedWidth ? pal6Sefak.maxWidth : 0, pal6Sefak.hasBoundedHeight ? pal6Sefak.maxHeight : 0);
			final haxeNetlakii = HaxeWeh2.haxeQoKa5ikKakzik;
			HaxeWeh2.haxeQoKa5ikKakzik = haxeQoKa5ikSak;
			try {
				return widget.k2fKek(qaroxema, pal6Sefak, haxePal6Kef);
			} finally {
				HaxeWeh2.haxeQoKa5ikKakzik = haxeNetlakii;
			}
		});
	}
}

class _HaxeQoKa5ikSak {
	_HaxeQoKa5ikSak(this.thaweni);
	final _HaxePal6K2fThaweni thaweni;
	RenderBox? kubaQo;
	String? saxeSkexa;
	bool saxeRupa = false;
	bool kefHaba = false;
	List<double> k2feKek = <double>[];
	BorderRadius? kakzikTlakak(String ksaka, bool haxeRupa) {
		if (!kefHaba || ksaka != saxeSkexa || haxeRupa != saxeRupa || k2feKek.length != 4) return null;
		return BorderRadius.only(
			topLeft: Radius.circular(k2feKek[0]),
			topRight: Radius.circular(k2feKek[1]),
			bottomRight: Radius.circular(k2feKek[2]),
			bottomLeft: Radius.circular(k2feKek[3]),
		);
	}
}

class _HaxeQoKa5ikAraq {
	_HaxeQoKa5ikAraq(this.malaaxema, this.kubaQo, this.raqa, this.bana, this.ciina, this.xekapii, this.k2feKek);
	final _HaxeQoKa5ikSak malaaxema;
	final RenderBox kubaQo;
	final Rect raqa;
	final Rect bana;
	final int ciina;
	final List<double> xekapii;
	final List<double> k2feKek;
}


class HaxeT2l2KubaS2bana extends InheritedWidget {

	const HaxeT2l2KubaS2bana({ super.key, required this.haxeKubaKek, required super.child });

	final bool haxeKubaKek;

	static bool of(BuildContext qaroxema) => qaroxema.dependOnInheritedWidgetOfExactType<HaxeT2l2KubaS2bana>()?.haxeKubaKek ?? false;

	@override

	bool updateShouldNotify(HaxeT2l2KubaS2bana oldWidget) => haxeKubaKek != oldWidget.haxeKubaKek;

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

		final BorderRadius haxeKakzik = haxeQoKa5ik?.resolve(Directionality.of(qaroxema)) ?? BorderRadius.zero;

		final bool haxeVem2QoKek = qo == 'vem2';

		final bool haxeKek = HaxeWeh2.haxeT2l2S2yot2baSaxe == HaxeT2l2S2yot2ba.kek;

		final Widget haxeQoHunani = haxeVem2QoKek ? const SizedBox.expand() : child;

		final Widget haxeT2l2Kuba = ClipRRect(

			borderRadius: haxeKakzik,

			child: BackdropFilter(

				filter: ImageFilter.blur(sigmaX: HaxeWeh2.haxeMahaPal6, sigmaY: HaxeWeh2.haxeMahaPal6),

				child: haxeKek ? ColoredBox(color: HaxeWeh2.kf2HaxeKs2buWeh2(false), child: haxeQoHunani) : haxeQoHunani,

			),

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

}

class HaxeWeh2 {
	HaxeWeh2._();

	static int haxeC2w2qFal1iqaiPal6 = 0;
	static HaxeC2w2q haxeC2w2qSaxe = HaxeC2w2q.horizontalTb;
	static String haxeGawe = 'aih';
	static HaxeC2w2qS2bana haxeS2banaSaxe = HaxeC2w2qS2bana.ltr;
	static HaxeT2l2 haxeT2l2Saxe = HaxeT2l2.qun2;
	static HaxeT2l2S2yot2ba haxeT2l2S2yot2baSaxe = HaxeT2l2S2yot2ba.t2l2;
	static bool haxeRupaQoK61eCepu = false;
	static bool haxeRupaQoK61eRtl = false;
	static bool haxeRupaQoK61ePsaz = false;
	static double haxeQoSozanuNavQaqun2 = 0;
static final List<_HaxeQoKa5ikSak> haxeQoKa5ikQoCsara = <_HaxeQoKa5ikSak>[];
static _HaxeQoKa5ikSak? haxeQoKa5ikKakzik;
static bool haxeQoKa5ikSaxeniK2feKek = false;

	static const Map<String, Color> haxeHunani = <String, Color>{
		't2l2_geles': Color(0xFF000000),
		't2l2_w2d2': Color(0xA0000000),
		'kef_geles': Color(0xFFFFFFFF),
		'kef_sost2': Color(0xFFC8C8C8),
		'tanek_c2c2he': Color(0x10FFFFFF),
		'tanek_sost2': Color(0x20FFFFFF),
		'tanek_3ohe': Color(0x30FFFFFF),
		'tanek_hunani': Color(0x20000000),
	};

	static const Map<String, Color> haxe1ije = <String, Color>{
		't2l2_geles': Color(0xFFFFFFFF),
		't2l2_w2d2': Color(0xA0FFFFFF),
		'kef_geles': Color(0xFF000000),
		'kef_sost2': Color(0xFF484848),
		'tanek_c2c2he': Color(0x08000000),
		'tanek_sost2': Color(0x18000000),
		'tanek_3ohe': Color(0x28000000),
		'tanek_hunani': Color(0x18FFFFFF),
	};

	static const Map<String, List<double>> haxeKa5ik = <String, List<double>>{
		'ka5ik': <double>[ 0.5, 0.25, 3, 1 ],
		'c2q': <double>[ 0.5, 0.5, 6, 6 ],
	};

	static const Map<String, double> haxeQaqun2 = <String, double>{
		'qaqun2_puf2': 16,
		'qaqun2_sost2': 12,
		'qaqun2_x2x2q': 8,
		'qaqun2_m2m2': 4,
	};

	static const Map<String, double> haxePse12 = <String, double>{
		'pse12_sost2': 0.2336092320164805,
		'pse12_puf2': 0.467218464032961,
		'pse12_m2m2': 0.11680461600824026,
	};

	static const Map<String, HaxeCatu5ek> haxeCatu5ek = <String, HaxeCatu5ek>{
		'catu5ek_1': HaxeCatu5ek(1, 'tanek_sost2'),
		'catu5ek_2': HaxeCatu5ek(1, 'tanek_3ohe'),
		'catu5ek_hunani': HaxeCatu5ek(1, 'tanek_hunani'),
	};

	static const Map<String, bool> haxeQoT2l2 = <String, bool>{ 'thala': true, 'ca12na': true, 'cat2ba': true, 'ksaka': true, 'ksakaKek': true, 'sak': false, 'flak': true, 'sozanu': true, 'cakaxa': true, 'vem2': true, 'sukf2qani': true, 'weh2': true, 'cab6tem2': true, 'cab6tem2Kek': false, 'c2w2qkuba': true, 'thalaN2tase': true };
	static const double haxeMahaPal6 = 32;
	static const double haxeMahaS2yot2ba = 1.125;
	static const double haxeCan2kAlfa = 0.4375;
	static const double haxeCan2kSefini = 7;
	static const double haxeCan2kL6da = 2;
	static const double haxeCan2kPet = 2;
	static const double haxeCan2kKa5ik = 1;

	static Map<String, Color> kf2HaxeSkexa(bool haxe1ijesai) => haxe1ijesai ? HaxeWeh2.haxe1ije : HaxeWeh2.haxeHunani;

	static Color kf2HaxeKs2buWeh2(bool haxe1ijesai) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return Color.alphaBlend(haxeSkexa['tanek_c2c2he']!, haxeSkexa['t2l2_w2d2']!);
	}

	static HaxeC2w2qFal1iqai kf2HaxeC2w2qFal1iqai(HaxeC2w2q c2w2q) => haxeC2w2qFal1iqai[c2w2q]!;

	static HaxeKantoQo kf2HaxeKantoQoC2x() => HaxeWeh2.kf2HaxeKantoQo(HaxeWeh2.haxeC2w2qSaxe, HaxeWeh2.haxeS2banaSaxe);

	static double kf2HaxeQoSozanuQoQaqun2() => HaxeWeh2.haxeQaqun2['qaqun2_puf2']!;
	static double kf2HaxeQoSozanuKantoS2bana() => HaxeWeh2.haxeQaqun2['qaqun2_puf2']! * 3;
	static double kf2HaxeQoSozanuQaqun2Puf2() => HaxeWeh2.haxeQaqun2['qaqun2_puf2']! * 5 + HaxeWeh2.haxeQaqun2['qaqun2_x2x2q']!;
	static double kf2HaxeQoSozanuWelaKek() => HaxeWeh2.haxeQaqun2['qaqun2_puf2']! * 32;
	static String kf2HaxeQoSozanuQo(String kanto) => kanto == 'soza' ? 'cakaxa' : (kanto == 'psaz' ? 'ksaka' : 'sozanu');

	static EdgeInsets kf2HaxeQoSozanuQaqun2Kek(String katakano) {
		final HaxeKantoQo kantoQo = HaxeWeh2.kf2HaxeKantoQoC2x();
		if (katakano == 'cakaxa') return HaxeWeh2.kf2HaxeQoQaqun2Hat(kantoQo, 8, 8, 8, 8);
		if (katakano == 'ksaka') return HaxeWeh2.kf2HaxeQoQaqun2Hat(kantoQo, 16, 16, 8, 8);
		return HaxeWeh2.kf2HaxeQoQaqun2Hat(kantoQo, 8, 8, 8, 8);
	}



	static Widget kf2HaxeQoSozanuKuba({required String kanto, required Widget child, Key? key}) {

		final String katakano = HaxeWeh2.kf2HaxeQoSozanuQo(kanto);

		return HaxePal6K2f(k2fKek: (BuildContext qaroxema, BoxConstraints pal6Sefak, Size haxePal6Kek) => HaxePal6K2f(k2fKek: (BuildContext qaroxema, BoxConstraints pal6Sefak, Size haxePal6) {

			final BoxDecoration haxeHaba = katakano == 'cakaxa'

				? HaxeWeh2.kf2HaxeCakaxaHaba(false, haxePal6.width, haxePal6.height)

				: (katakano == 'ksaka' ? HaxeWeh2.kf2HaxeKsakaHaba(false, haxePal6.width, haxePal6.height) : HaxeWeh2.kf2HaxeSozanuHaba(false, haxePal6.width, haxePal6.height));

			return HaxeWeh2.kf2HaxeT2l2Kuba(

				qo: katakano,

				haxeHaba: haxeHaba,

				child: Container(

					key: key,

					decoration: haxeHaba,

					padding: HaxeWeh2.kf2HaxeQoSozanuQaqun2Kek(katakano),

					child: SingleChildScrollView(child: child),

				),

			);

		}));

	}


	static Widget kf2HaxeQoSozanuSozaKek(BuildContext qaroxema, String kanto, Widget haxeQoKek) {
		final double qaqunii = HaxeWeh2.kf2HaxeQoSozanuQoQaqun2();
		return Positioned.fill(child: LayoutBuilder(builder: (BuildContext qaroxema, BoxConstraints pal6Sefak) {
			if (kanto == 'soza' || kanto == 'psaz') {
				final double liihaBukii = (pal6Sefak.maxHeight - qaqunii * 2).clamp(0.0, double.infinity);
				final Widget sefak = ConstrainedBox(constraints: BoxConstraints(maxHeight: liihaBukii), child: haxeQoKek);
				if (kanto == 'soza') return Stack(children: <Widget>[Positioned(top: qaqunii, left: qaqunii, right: qaqunii, child: sefak)]);
				return Stack(children: <Widget>[Positioned(bottom: qaqunii, left: qaqunii, right: qaqunii, child: sefak)]);
			}
			final double kantoQaqunii = HaxeWeh2.kf2HaxeQoSozanuQaqun2Puf2();
			final double nariisa = HaxeWeh2.kf2HaxeQoSozanuKantoS2bana();
			final bool rtl = HaxeWeh2.haxeS2banaSaxe == HaxeC2w2qS2bana.rtl;
			final bool saxe = kanto == 'ctama';
			final Widget nariisaTsiizo = SizedBox(width: nariisa, child: haxeQoKek);
			if (saxe != rtl) return Stack(children: <Widget>[Positioned(left: qaqunii, top: kantoQaqunii, bottom: kantoQaqunii, child: nariisaTsiizo)]);
			return Stack(children: <Widget>[Positioned(right: qaqunii, top: kantoQaqunii, bottom: kantoQaqunii, child: nariisaTsiizo)]);
		}));
	}

	static bool kf2HaxeQoSozanuWelaCepu(Size size) => size.width <= HaxeWeh2.kf2HaxeQoSozanuWelaKek() && size.width <= size.height;
	static bool kf2HaxeQoSozanuWelaTapu(Size size) => size.height <= HaxeWeh2.kf2HaxeQoSozanuWelaKek() && size.width > size.height;

	static bool kf2HaxeQoSozanuQoK61e(BuildContext qaroxema) {
		final haxeKubaHat = View.of(qaroxema);
		final Size haxeQoPal6 = haxeKubaHat.physicalSize / haxeKubaHat.devicePixelRatio;
		final int haxeFal1iqaiPal6 = HaxeWeh2.haxeC2w2qFal1iqaiPal6;
		return (HaxeWeh2.kf2HaxeQoSozanuWelaCepu(haxeQoPal6) && haxeFal1iqaiPal6 == 0) || (HaxeWeh2.kf2HaxeQoSozanuWelaTapu(haxeQoPal6) && haxeFal1iqaiPal6 != 0);
	}

	static Widget kf2HaxeQoS2banaSozanuKuba(BuildContext qaroxema, Widget haxeQoSozanu) {
		final haxeKubaHat = View.of(qaroxema);
		final Size haxeKubaHatQoPal6 = haxeKubaHat.physicalSize / haxeKubaHat.devicePixelRatio;
		final bool haxeWelaCepu = HaxeWeh2.kf2HaxeQoSozanuWelaCepu(haxeKubaHatQoPal6);
		final bool haxeWelaTapu = HaxeWeh2.kf2HaxeQoSozanuWelaTapu(haxeKubaHatQoPal6);
		final int haxeFal1iqaiPal6 = HaxeWeh2.haxeC2w2qFal1iqaiPal6;
		final double haxeQoQaqun2 = HaxeWeh2.kf2HaxeQoSozanuQoQaqun2();
		return Positioned.fill(child: LayoutBuilder(builder: (BuildContext qaroxema, BoxConstraints pal6Sefak) {
			final double haxePuf2W = (pal6Sefak.maxWidth - haxeQoQaqun2 * 2).clamp(0.0, double.infinity);
			final double haxePuf2H = (pal6Sefak.maxHeight - haxeQoQaqun2 * 2).clamp(0.0, double.infinity);
			Widget haxeTlakakKuba(Widget haxeKek) => ConstrainedBox(constraints: BoxConstraints(maxWidth: haxePuf2W, maxHeight: haxePuf2H), child: haxeKek);
			if (haxeWelaCepu) {
				if (haxeFal1iqaiPal6 == 0) return Stack(children: <Widget>[Positioned(left: haxeQoQaqun2, right: haxeQoQaqun2, bottom: haxeQoQaqun2 + HaxeWeh2.haxeQoSozanuNavQaqun2, child: haxeTlakakKuba(haxeQoSozanu))]);
				if (haxeFal1iqaiPal6 == 1) return Stack(children: <Widget>[Positioned(top: haxeQoQaqun2, bottom: haxeQoQaqun2, right: haxeQoQaqun2, child: haxeTlakakKuba(haxeQoSozanu))]);
				return Stack(children: <Widget>[Positioned(top: haxeQoQaqun2, bottom: haxeQoQaqun2, left: haxeQoQaqun2, child: haxeTlakakKuba(haxeQoSozanu))]);
			}
			if (haxeWelaTapu) {
				if (haxeFal1iqaiPal6 == 0) return Stack(children: <Widget>[Positioned(left: haxeQoQaqun2, top: haxeQoQaqun2, bottom: haxeQoQaqun2, child: haxeTlakakKuba(haxeQoSozanu))]);
				if (haxeFal1iqaiPal6 == 1) return Stack(children: <Widget>[Positioned(left: haxeQoQaqun2, right: haxeQoQaqun2, bottom: haxeQoQaqun2, child: haxeTlakakKuba(haxeQoSozanu))]);
				return Stack(children: <Widget>[Positioned(left: haxeQoQaqun2, right: haxeQoQaqun2, top: haxeQoQaqun2, child: haxeTlakakKuba(haxeQoSozanu))]);
			}
			return Center(child: haxeTlakakKuba(haxeQoSozanu));
		}));
	}

	static HaxeKantoQo kf2HaxeKantoQo(HaxeC2w2q c2w2q, [HaxeC2w2qS2bana s2bana = HaxeC2w2qS2bana.ltr]) {
		final haxeFal1iqai = HaxeWeh2.kf2HaxeC2w2qFal1iqai(c2w2q);
		HaxeSoza vfok(HaxeSoza haxeSoza) {
			if (!HaxeWeh2.kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana)) {
				return haxeSoza;
			}
			switch (haxeSoza) {
				case HaxeSoza.ctamasai:
					return HaxeSoza.ptamasai;
				case HaxeSoza.ptamasai:
					return HaxeSoza.ctamasai;
				case HaxeSoza.soza:
					return HaxeSoza.psaz;
				case HaxeSoza.psaz:
					return HaxeSoza.soza;
			}
		}
		return HaxeKantoQo(
			c2w2q,
			s2bana,
			haxeFal1iqai.sakKanto,
			haxeFal1iqai.s2banaKanto,
			vfok(haxeFal1iqai.soza),
			vfok(haxeFal1iqai.psaz),
			haxeFal1iqai.saxeni,
			haxeFal1iqai.kimexo,
			haxeFal1iqai.tafkaq,
		);
	}

	static HaxeSoza kf2HaxeKantoQoKek(HaxeKantoQo kantoQo, HaxeKantoKek kanto, HaxeSefak saxeni) {
		if (kanto == HaxeKantoKek.sak) {
			return saxeni == HaxeSefak.saxeni ? kantoQo.sakSaxeni : kantoQo.sakTlakak;
		}
		return saxeni == HaxeSefak.saxeni ? kantoQo.s2banaSaxeni : kantoQo.s2banaTlakak;
	}

	static Size kf2HaxePal6(HaxeKantoQo kantoQo, double sakPal6, double s2banaPal6) {
		if (kantoQo.sakKanto == HaxeKanto.tapu) {
			return Size(sakPal6, s2banaPal6);
		}
		return Size(s2banaPal6, sakPal6);
	}

	static Map<HaxeSoza, double> kf2HaxeQoSoza(HaxeKantoQo kantoQo, double sakSaxeni, double sakTlakak, double s2banaSaxeni, double s2banaTlakak) {
		final haxeQaqun2 = <HaxeSoza, double>{ HaxeSoza.soza: 0, HaxeSoza.psaz: 0, HaxeSoza.ctamasai: 0, HaxeSoza.ptamasai: 0 };
		haxeQaqun2[kantoQo.sakSaxeni] = sakSaxeni;
		haxeQaqun2[kantoQo.sakTlakak] = sakTlakak;
		haxeQaqun2[kantoQo.s2banaSaxeni] = s2banaSaxeni;
		haxeQaqun2[kantoQo.s2banaTlakak] = s2banaTlakak;
		return haxeQaqun2;
	}

	static EdgeInsets kf2HaxeQoQaqun2Hat(HaxeKantoQo kantoQo, double sakSaxeni, double sakTlakak, double s2banaSaxeni, double s2banaTlakak) {
		final haxeQoQaqun2Hat = HaxeWeh2.kf2HaxeQoSoza(kantoQo, sakSaxeni, sakTlakak, s2banaSaxeni, s2banaTlakak);
		return EdgeInsets.fromLTRB(haxeQoQaqun2Hat[HaxeSoza.ctamasai]!, haxeQoQaqun2Hat[HaxeSoza.soza]!, haxeQoQaqun2Hat[HaxeSoza.ptamasai]!, haxeQoQaqun2Hat[HaxeSoza.psaz]!);
	}

	static EdgeInsets kf2HaxeQaqun2(HaxeKantoQo kantoQo, double sakQaqun2, double s2banaQaqun2) {
		return HaxeWeh2.kf2HaxeQoQaqun2Hat(kantoQo, sakQaqun2, sakQaqun2, s2banaQaqun2, s2banaQaqun2);
	}

	static EdgeInsets kf2HaxeFlakQaqun2Kek(HaxeKantoQo kantoQo) {
		return HaxeWeh2.kf2HaxeQoQaqun2Hat(kantoQo, 8, 8, 8, 8);
	}

	static EdgeInsets kf2HaxeFlakKefKekQaqun2Kek(HaxeKantoQo kantoQo) {
		return HaxeWeh2.kf2HaxeQoQaqun2Hat(kantoQo, 12, 12, 12, 12);
	}

	static EdgeInsetsDirectional kf2HaxeQoQaqun2HatKanto(double sakSaxeni, double sakTlakak, double s2banaSaxeni, double s2banaTlakak) {
		return EdgeInsetsDirectional.fromSTEB(sakSaxeni, s2banaSaxeni, sakTlakak, s2banaTlakak);
	}

	static Alignment kf2HaxeSefak(HaxeKantoQo kantoQo, HaxeSefak sakSefak, HaxeSefak s2banaSefak) {
		double haxeWela = 0;
		double haxeLha = 0;
		void kf2Kanto(HaxeKanto kanto, HaxeSefak sefak, HaxeSoza saxeni, HaxeSoza kimexo) {
			if (sefak == HaxeSefak.sost2) {
				return;
			}
			final haxeSoza = sefak == HaxeSefak.saxeni ? saxeni : kimexo;
			final haxePal6 = haxeSoza == HaxeSoza.ctamasai ? -1.0 : (haxeSoza == HaxeSoza.ptamasai ? 1.0 : 0.0);
			if (kanto == HaxeKanto.tapu) {
				haxeWela = haxePal6;
			} else {
				haxeLha = haxePal6;
			}
		}
		kf2Kanto(kantoQo.sakKanto, sakSefak, kantoQo.sakSaxeni, kantoQo.sakTlakak);
		kf2Kanto(kantoQo.s2banaKanto, s2banaSefak, kantoQo.s2banaSaxeni, kantoQo.s2banaTlakak);
		return Alignment(haxeWela, haxeLha);
	}

	static Haxe1el2saiKantoQo kf2Haxe1el2saiKantoQo(HaxeKantoQo kantoQo, EdgeInsets haxeQaqun2Kek) {
		final haxe1el2sai = <HaxeSoza, double>{
			HaxeSoza.soza: haxeQaqun2Kek.top,
			HaxeSoza.psaz: haxeQaqun2Kek.bottom,
			HaxeSoza.ctamasai: haxeQaqun2Kek.left,
			HaxeSoza.ptamasai: haxeQaqun2Kek.right,
		};
		return Haxe1el2saiKantoQo(
			sakSaxeni: haxe1el2sai[kantoQo.sakSaxeni]!,
			sakTlakak: haxe1el2sai[kantoQo.sakTlakak]!,
			s2banaSaxeni: haxe1el2sai[kantoQo.s2banaSaxeni]!,
			s2banaTlakak: haxe1el2sai[kantoQo.s2banaTlakak]!,
		);
	}

	static Haxe1el2saiKantoQo kf2Haxe1el2saiSoza(BuildContext qaroxema, HaxeKantoQo kantoQo) {
		return HaxeWeh2.kf2Haxe1el2saiKantoQo(kantoQo, MediaQuery.paddingOf(qaroxema));
	}

	static EdgeInsets kf2Haxe1el2saiQaqun2(BuildContext qaroxema) {
		final haxeQaqun2Kek = MediaQuery.paddingOf(qaroxema);
		return EdgeInsets.fromLTRB(haxeQaqun2Kek.left, haxeQaqun2Kek.top, haxeQaqun2Kek.right, haxeQaqun2Kek.bottom);
	}

	static bool kf2HaxeKantoK2f(HaxeC2w2q c2w2q) => c2w2q == HaxeC2w2q.verticalLr || c2w2q == HaxeC2w2q.horizontalBt;

	static Widget kf2HaxeK2fC2w2q({required Widget haxeKek, required HaxeC2w2q c2w2q, HaxeC2w2qS2bana s2bana = HaxeC2w2qS2bana.ltr}) {
		final haxeFal1iqai = HaxeWeh2.kf2HaxeC2w2qFal1iqai(c2w2q);
		final haxeTafkaqKekKuba = RotatedBox(quarterTurns: haxeFal1iqai.tafkaq ~/ 90, child: haxeKek);
		return Directionality(textDirection: HaxeWeh2.kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana) ? TextDirection.rtl : TextDirection.ltr, child: haxeTafkaqKekKuba);
	}

	static List<String> kf2HaxeVacepu(String k61e) {
		final haxeK61e = HaxeWeh2.kf2HaxeTbo(k61e).replaceAll('\r', ' ').replaceAll('\n', ' ').replaceAll('\t', ' ').trim();
		if (haxeK61e.isEmpty) return <String>[];
		return haxeK61e.split(' ').where((String haxeXez) => haxeXez.isNotEmpty).toList();
	}

	static bool kf2HaxeC2w2qCepu(HaxeC2w2q c2w2q) => c2w2q != HaxeC2w2q.horizontalTb && c2w2q != HaxeC2w2q.horizontalBt;

	static bool kf2HaxeC2w2qRl(HaxeC2w2q c2w2q) => c2w2q == HaxeC2w2q.verticalRl || c2w2q == HaxeC2w2q.sidewaysRl;

	static bool kf2HaxeC2w2qS2banaK2f(HaxeC2w2q c2w2q, HaxeC2w2qS2bana s2bana) {
		if (c2w2q == HaxeC2w2q.horizontalTb || c2w2q == HaxeC2w2q.horizontalBt) return s2bana == HaxeC2w2qS2bana.rtl;
		return c2w2q == HaxeC2w2q.verticalRl || c2w2q == HaxeC2w2q.sidewaysRl;
	}

	static String kf2HaxeC2w2qVacepuK2f(String k61e, HaxeC2w2q c2w2q, HaxeC2w2qS2bana s2bana) {
		final List<String> haxeCa1ara = HaxeWeh2.kf2HaxeVacepu(k61e);
		final List<String> haxeKekCa1ara = HaxeWeh2.kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana) ? haxeCa1ara.reversed.toList() : haxeCa1ara;
		return haxeKekCa1ara.join(HaxeWeh2.kf2HaxeC2w2qCepu(c2w2q) ? '\n' : ' ');
	}



	static Widget kf2HaxeC2w2qLaqaz({required HaxeC2w2q c2w2q, required HaxeC2w2qS2bana s2bana}) {

		final haxeKantoQo = HaxeWeh2.kf2HaxeKantoQo(c2w2q, s2bana);

		final double haxeQoQaqun2 = HaxeWeh2.haxeQaqun2['qaqun2_x2x2q']!;

		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(false);

		final TextStyle haxeKefQo = TextStyle(fontFamily: HaxeWeh2.haxeKefHaga, fontFamilyFallback: HaxeWeh2.haxeKefHagaKek, color: haxeSkexa['kef_geles']);

		final double haxeSefini = (c2w2q == HaxeC2w2q.horizontalTb || c2w2q == HaxeC2w2q.horizontalBt) ? 160 : 320;

		return HaxePal6K2f(k2fKek: (BuildContext qaroxema, BoxConstraints pal6Sefak, Size haxePal6) {

			final BoxDecoration haxeHaba = HaxeWeh2.kf2HaxeThalaHaba(false, haxePal6.width, haxePal6.height);

			return HaxeWeh2.kf2HaxeT2l2Kuba(

				qo: 'thala',

				haxeHaba: haxeHaba,

				child: Container(

					width: haxeSefini,

					decoration: haxeHaba,

					padding: HaxeWeh2.kf2HaxeQaqun2(haxeKantoQo, 12, 12),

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

	}


	static Widget kf2HaxeC2w2qKantoQo({required Widget haxeKek, required HaxeC2w2q c2w2q, required HaxeC2w2qS2bana s2bana}) {
		final int haxeFal1iqaiPal6 = c2w2q == HaxeC2w2q.sidewaysLr ? 3 : ((c2w2q == HaxeC2w2q.horizontalTb || c2w2q == HaxeC2w2q.horizontalBt) ? 0 : 1);
		HaxeWeh2.haxeC2w2qFal1iqaiPal6 = haxeFal1iqaiPal6;
		HaxeWeh2.haxeC2w2qSaxe = c2w2q;
		s2bana = HaxeWeh2.kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana) ? HaxeC2w2qS2bana.rtl : HaxeC2w2qS2bana.ltr;
		HaxeWeh2.haxeS2banaSaxe = s2bana;
		final TextDirection haxeCiiwiiq = HaxeWeh2.kf2HaxeC2w2qS2banaK2f(c2w2q, s2bana) ? TextDirection.rtl : TextDirection.ltr;
		if (haxeFal1iqaiPal6 == 0) {
			return Directionality(textDirection: haxeCiiwiiq, child: haxeKek);
		}
		return LayoutBuilder(builder: (BuildContext qaroxema, BoxConstraints pal6Sefak) {
			final MediaQueryData haxeMq = MediaQuery.of(qaroxema);
			final EdgeInsets haxeQaqunii = haxeMq.padding;
			final EdgeInsets haxeKubaQaqun2 = haxeMq.viewPadding;
			final EdgeInsets haxeKubaHatQaqun2Hat = haxeMq.viewInsets;
			final EdgeInsets haxeQaquniiK2f = haxeFal1iqaiPal6 == 1
				? EdgeInsets.fromLTRB(haxeQaqunii.top, haxeQaqunii.right, haxeQaqunii.bottom, haxeQaqunii.left)
				: EdgeInsets.fromLTRB(haxeQaqunii.bottom, haxeQaqunii.left, haxeQaqunii.top, haxeQaqunii.right);
			final EdgeInsets haxeKubaQaqun2Tlakak = haxeFal1iqaiPal6 == 1
				? EdgeInsets.fromLTRB(haxeKubaQaqun2.top, haxeKubaQaqun2.right, haxeKubaQaqun2.bottom, haxeKubaQaqun2.left)
				: EdgeInsets.fromLTRB(haxeKubaQaqun2.bottom, haxeKubaQaqun2.left, haxeKubaQaqun2.top, haxeKubaQaqun2.right);
			final EdgeInsets haxeKubaHatQaqun2HatK2f = haxeFal1iqaiPal6 == 1
				? EdgeInsets.fromLTRB(haxeKubaHatQaqun2Hat.top, haxeKubaHatQaqun2Hat.right, haxeKubaHatQaqun2Hat.bottom, haxeKubaHatQaqun2Hat.left)
				: EdgeInsets.fromLTRB(haxeKubaHatQaqun2Hat.bottom, haxeKubaHatQaqun2Hat.left, haxeKubaHatQaqun2Hat.top, haxeKubaHatQaqun2Hat.right);
			return RotatedBox(
				quarterTurns: haxeFal1iqaiPal6,
				child: MediaQuery(
					data: haxeMq.copyWith(
						size: Size(pal6Sefak.maxHeight, pal6Sefak.maxWidth),
						padding: haxeQaquniiK2f,
						viewPadding: haxeKubaQaqun2Tlakak,
						viewInsets: haxeKubaHatQaqun2HatK2f,
					),
					child: Directionality(textDirection: haxeCiiwiiq, child: haxeKek),
				),
			);
		});
	}

	static Widget kf2HaxeQoK61e(String k61e, {Key? key, TextStyle? katakano, TextAlign? textAlign, bool? softWrap, TextOverflow? overflow, int? maxLines, TextScaler? textScaler, Locale? locale, StrutStyle? strutStyle, TextWidthBasis? textWidthBasis, TextHeightBehavior? textHeightBehavior, TextDirection? textDirection, Color? selectionColor, bool haxeRupa = false, bool haxeKekQo = false}) {
		final int haxeFal1iqaiPal6 = haxeRupa ? 0 : HaxeWeh2.haxeC2w2qFal1iqaiPal6;
		final bool haxeRtl = HaxeWeh2.haxeRupaQoK61eRtl;
		if (k61e.isEmpty || (!haxeRtl && (haxeKekQo || haxeFal1iqaiPal6 == 0))) {
			return Text(k61e, key: key, style: katakano, textAlign: textAlign ?? TextAlign.center, softWrap: softWrap, overflow: overflow, maxLines: maxLines, textScaler: textScaler, locale: locale, strutStyle: strutStyle, textWidthBasis: textWidthBasis, textHeightBehavior: textHeightBehavior, textDirection: textDirection, selectionColor: selectionColor);
		}
		final int haxeHagaFal1iqai = (4 - haxeFal1iqaiPal6) % 4;
		final List<String> haxeKekS2banaQo = HaxeWeh2.kf2HaxeVacepu(k61e);
		if (haxeKekS2banaQo.isEmpty) return Text(k61e, key: key, style: katakano, textAlign: textAlign ?? TextAlign.center, softWrap: softWrap, overflow: overflow, maxLines: maxLines, textScaler: textScaler, locale: locale, strutStyle: strutStyle, textWidthBasis: textWidthBasis, textHeightBehavior: textHeightBehavior, textDirection: textDirection, selectionColor: selectionColor);
		final List<String> haxeCa1ara = haxeRtl ? haxeKekS2banaQo.reversed.toList() : haxeKekS2banaQo;
		final TextAlign haxeQoSefak = textAlign ?? TextAlign.center;
		final MainAxisAlignment haxeTcii = haxeQoSefak == TextAlign.center ? MainAxisAlignment.center : ((haxeQoSefak == TextAlign.right || haxeQoSefak == TextAlign.end) ? MainAxisAlignment.end : MainAxisAlignment.start);
		final AlignmentGeometry haxeKubaQoSefak = haxeQoSefak == TextAlign.center ? Alignment.center : ((haxeQoSefak == TextAlign.right || haxeQoSefak == TextAlign.end) ? Alignment.centerRight : Alignment.centerLeft);
		final double haxeHagaQoPal6 = katakano?.fontSize ?? 14.0;
		final double haxeK61eKek = haxeHagaQoPal6 * 1.55;
		final double haxeQaqun2Pal6 = haxeHagaQoPal6 * 0.25;
		final List<Widget> haxeK61eCsara = <Widget>[];
		for (int haxeI = 0; haxeI < haxeCa1ara.length; haxeI++) {
			if (haxeI > 0) haxeK61eCsara.add(SizedBox(width: haxeQaqun2Pal6));
			final Widget haxeK61eKekQo = SizedBox(height: haxeK61eKek, child: Center(child: Text(haxeCa1ara[haxeI], style: katakano, textAlign: TextAlign.center, softWrap: false, maxLines: 1, overflow: TextOverflow.visible, textScaler: textScaler)));
			haxeK61eCsara.add(RotatedBox(quarterTurns: haxeHagaFal1iqai, child: Transform.flip(flipX: haxeRtl, child: haxeK61eKekQo)));
		}
		final Widget haxeKantoKek = Row(mainAxisSize: MainAxisSize.min, mainAxisAlignment: haxeTcii, textDirection: haxeFal1iqaiPal6 == 0 ? TextDirection.ltr : null, crossAxisAlignment: CrossAxisAlignment.center, children: haxeK61eCsara);
		return FittedBox(fit: BoxFit.scaleDown, alignment: haxeKubaQoSefak, child: haxeKantoKek);
	}

	static Widget kf2HaxeRupaQoK61e(String k61e, {Key? key, TextStyle? katakano, TextAlign? textAlign, bool? softWrap, TextOverflow? overflow, int? maxLines, TextScaler? textScaler, Locale? locale, StrutStyle? strutStyle, TextWidthBasis? textWidthBasis, TextHeightBehavior? textHeightBehavior, TextDirection? textDirection, Color? selectionColor, bool? haxeCepu}) {
		if (haxeCepu ?? HaxeWeh2.haxeRupaQoK61eCepu) {
			return HaxeWeh2.kf2HaxeRupaCepuQoK61e(k61e, key: key, katakano: katakano, textAlign: textAlign, textScaler: textScaler);
		}
		return kf2HaxeQoK61e(k61e, key: key, katakano: katakano, textAlign: textAlign, softWrap: softWrap, overflow: overflow, maxLines: maxLines, textScaler: textScaler, locale: locale, strutStyle: strutStyle, textWidthBasis: textWidthBasis, textHeightBehavior: textHeightBehavior, textDirection: textDirection, selectionColor: selectionColor, haxeRupa: true);
	}

	static Widget kf2HaxeRupaCepuQoK61e(String k61e, {Key? key, TextStyle? katakano, TextAlign? textAlign, TextScaler? textScaler}) {
		final List<String> haxeCa1ara = HaxeWeh2.kf2HaxeVacepu(k61e);
		if (haxeCa1ara.isEmpty) return const SizedBox.shrink();
		final double haxeHagaQoPal6 = katakano?.fontSize ?? 14.0;
		final double haxeKutsuq = haxeHagaQoPal6 * 1.75;
		final double haxeQoQaqun2 = haxeHagaQoPal6 * 0.25;
		final TextStyle haxeK61eKekQoQo = katakano ?? const TextStyle();
		final TextScaler haxePal6KekQoHat = textScaler ?? TextScaler.noScaling;
		final List<double> haxeWelaHat = <double>[];
		for (final String haxeK61eKekQo in haxeCa1ara) {
			final TextPainter haxeK2feWeh2Kek = TextPainter(text: TextSpan(text: haxeK61eKekQo, style: haxeK61eKekQoQo), textDirection: TextDirection.ltr, textScaler: haxePal6KekQoHat, maxLines: 1)..layout();
			haxeWelaHat.add(haxeK2feWeh2Kek.width);
		}
		return LayoutBuilder(builder: (BuildContext qaroxema, BoxConstraints pal6Sefak) {
			final double haxePuf2H = pal6Sefak.hasBoundedHeight ? pal6Sefak.maxHeight : haxeKutsuq * 3.0;
			final int haxePuf2KantoPal6 = (haxePuf2H / haxeKutsuq).floor().clamp(1, haxeCa1ara.length);
			final int haxeKantoKekPal6 = (haxeCa1ara.length / haxePuf2KantoPal6).ceil().clamp(1, haxeCa1ara.length);
			final int haxeKantoPal6 = (haxeCa1ara.length / haxeKantoKekPal6).ceil();
			final List<Widget> haxeKantoCsara = <Widget>[];
			final List<double> haxeKantoKekWela = <double>[];
			int haxeN2kKek = 0;
			for (int haxeC = 0; haxeC < haxeKantoKekPal6 && haxeN2kKek < haxeCa1ara.length; haxeC++) {
				final int haxeKekTlakak = haxeCa1ara.length - haxeN2kKek;
				final int haxeKantoTlakak = haxeKantoKekPal6 - haxeC;
				final int haxePal6Kek = (haxeKekTlakak / haxeKantoTlakak).ceil();
				double haxeKantoKekSefini = 0.0;
				final List<Widget> haxeKutsuqCsara = <Widget>[];
				for (int haxeR = 0; haxeR < haxePal6Kek && haxeN2kKek < haxeCa1ara.length; haxeR++) {
					final String haxeK61eKekQo = haxeCa1ara[haxeN2kKek];
					final double haxeK61eKekQoW = haxeWelaHat[haxeN2kKek];
					if (haxeKantoKekSefini < haxeK61eKekQoW) haxeKantoKekSefini = haxeK61eKekQoW;
					haxeKutsuqCsara.add(SizedBox(height: haxeKutsuq, child: Center(child: Transform.flip(flipX: HaxeWeh2.haxeRupaQoK61eRtl, child: Text(haxeK61eKekQo, style: katakano, textAlign: TextAlign.center, softWrap: false, maxLines: 1, textScaler: textScaler)))));
					haxeN2kKek++; 
				}
				haxeKantoKekWela.add(haxeKantoKekSefini);
				haxeKantoCsara.add(SizedBox(width: haxeKantoKekSefini, child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.center, children: haxeKutsuqCsara)));
			}
			final List<Widget> haxeKantoTsiizo = <Widget>[];
			double haxeQoPal6HatW = 0.0;
			for (int haxeCi = 0; haxeCi < haxeKantoCsara.length; haxeCi++) {
				final int haxeC = HaxeWeh2.haxeRupaQoK61eRtl ? haxeKantoCsara.length - 1 - haxeCi : haxeCi;
				if (haxeCi > 0) { haxeKantoTsiizo.add(SizedBox(width: haxeQoQaqun2)); haxeQoPal6HatW += haxeQoQaqun2; }
				final double haxeKantoKekSefini = haxeKantoKekWela[haxeC];
				haxeQoPal6HatW += haxeKantoKekSefini;
				haxeKantoTsiizo.add(haxeKantoCsara[haxeC]);
			}
			final double haxeQoPal6HatH = haxeKantoPal6 * haxeKutsuq;
			final AlignmentGeometry haxeQoSefak = (textAlign == null || textAlign == TextAlign.center) ? Alignment.center : ((textAlign == TextAlign.right || textAlign == TextAlign.end) ? Alignment.centerRight : Alignment.centerLeft);
			final Widget haxeQoK61eKuba = SizedBox(width: haxeQoPal6HatW, height: haxeQoPal6HatH, child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: haxeKantoTsiizo));
			if (!pal6Sefak.hasBoundedWidth && !pal6Sefak.hasBoundedHeight) return haxeQoK61eKuba;
			return FittedBox(fit: BoxFit.scaleDown, alignment: haxeQoSefak, child: haxeQoK61eKuba);
		});
	}

	static List<double> kf2HaxeKa5ikQoKa5ikS2banaQo(String ksaka, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxePal6 = HaxeWeh2.haxeKa5ik[ksaka]!;
		final haxePuf2 = HaxeWeh2.haxeQaqun2['qaqun2_puf2']!;
		final haxeQoHat = haxeSefini.isFinite && haxeL6da.isFinite
			? (haxeSefini < haxeL6da ? haxeSefini : haxeL6da)
			: (haxeSefini.isFinite ? haxeSefini : (haxeL6da.isFinite ? haxeL6da : 0.0));
		final haxeTlakak1 = haxePuf2 * haxePal6[2];
		final haxeTlakak2 = haxePuf2 * haxePal6[3];
		final haxeR1raw = haxePal6[0] * haxeQoHat;
		final haxeR2raw = (haxePal6.length > 2 ? haxePal6[1] : haxePal6[0]) * haxeQoHat;
		final haxeR1 = haxeR1raw < haxeTlakak1 ? haxeR1raw : haxeTlakak1;
		final haxeR2 = haxeR2raw < haxeTlakak2 ? haxeR2raw : haxeTlakak2;
		final bool haxeXesaka = !haxeRupa && HaxeWeh2.haxeC2w2qFal1iqaiPal6 != 0;
		return haxeXesaka
			? <double>[haxeR2, haxeR1, haxeR2, haxeR1]
			: <double>[haxeR1, haxeR2, haxeR1, haxeR2];
	}

	static bool kf2HaxeQoKa5ikKantiistif(List<double> haxeA, List<double> haxeB) {
		if (haxeA.length != haxeB.length) return false;
		for (int haxeN2k = 0; haxeN2k < haxeA.length; haxeN2k++) {
			if ((haxeA[haxeN2k] - haxeB[haxeN2k]).abs() >= 0.01) return false;
		}
		return true;
	}

	static void kf2HaxeKa5ikSaxeniK2fe() {
		if (HaxeWeh2.haxeQoKa5ikSaxeniK2feKek) return;
		HaxeWeh2.haxeQoKa5ikSaxeniK2feKek = true;
		WidgetsBinding.instance.addPostFrameCallback((_) {
			HaxeWeh2.haxeQoKa5ikSaxeniK2feKek = false;
			HaxeWeh2.kf2HaxeKa5ikQoXekapii();
		});
		WidgetsBinding.instance.scheduleFrame();
	}

	static EdgeInsets kf2HaxeQoKa5ikQaqun2Kek(RenderObject haxeQoSakHat, Set<RenderObject> haxeMoto) {
		RenderObject haxeCutluKek = haxeQoSakHat;
		for (int haxeQoT2l2Kek = 0; haxeQoT2l2Kek < 8; haxeQoT2l2Kek++) {
			final List<RenderObject> haxeTsiizoCsara = <RenderObject>[];
			haxeCutluKek.visitChildren((RenderObject haxeQoKek) {
				haxeTsiizoCsara.add(haxeQoKek);
			});
			if (haxeTsiizoCsara.length != 1) return EdgeInsets.zero;
			haxeCutluKek = haxeTsiizoCsara[0];
			if (haxeMoto.contains(haxeCutluKek)) return EdgeInsets.zero;
			if (haxeCutluKek is RenderPadding) {
				return haxeCutluKek.padding.resolve(haxeCutluKek.textDirection ?? TextDirection.ltr);
			}
		}
		return EdgeInsets.zero;
	}

	static RenderObject kf2HaxeQoKa5ikQaqun2Pal6(RenderBox haxeKuba) {
		RenderObject haxeQaqun2Pal6 = haxeKuba;
		RenderObject haxeCutluKek = haxeKuba;
		while (haxeCutluKek.parent != null) {
			final RenderObject haxeKubaP6zuk = haxeCutluKek.parent!;
			final Matrix4 haxeM = haxeCutluKek.getTransformTo(haxeKubaP6zuk);
			if ((haxeM.storage[0] - 1).abs() > 1e-6 || haxeM.storage[1].abs() > 1e-6 || haxeM.storage[4].abs() > 1e-6 || (haxeM.storage[5] - 1).abs() > 1e-6) break;
			haxeCutluKek = haxeKubaP6zuk;
			haxeQaqun2Pal6 = haxeCutluKek;
		}
		return haxeQaqun2Pal6;
	}

	static void kf2HaxeKa5ikQoXekapii() {
		final Set<RenderObject> haxeMoto = <RenderObject>{};
		for (final _HaxeQoKa5ikSak haxeSak in HaxeWeh2.haxeQoKa5ikQoCsara) {
			if (haxeSak.kubaQo != null) haxeMoto.add(haxeSak.kubaQo!);
		}
		final List<_HaxeQoKa5ikAraq> haxeAraqHat = <_HaxeQoKa5ikAraq>[];
		for (final _HaxeQoKa5ikSak haxeSak in HaxeWeh2.haxeQoKa5ikQoCsara) {
			if (!haxeSak.thaweni.mounted) continue;
			final RenderBox? haxeKuba = haxeSak.kubaQo;
			final String? haxeRuva = haxeSak.saxeSkexa;
			if (haxeKuba == null || haxeRuva == null || !haxeKuba.attached || !haxeKuba.hasSize) continue;
			final RenderObject haxeQaqun2Pal6 = HaxeWeh2.kf2HaxeQoKa5ikQaqun2Pal6(haxeKuba);
			final Matrix4 haxeXf = haxeKuba.getTransformTo(haxeQaqun2Pal6);
			final Offset haxeSaksiq = MatrixUtils.transformPoint(haxeXf, Offset.zero);
			final Rect haxeWelaLha = haxeSaksiq & haxeKuba.size;
			if (haxeWelaLha.width <= 0 || haxeWelaLha.height <= 0) continue;
			int haxeQoT2l2Kek = 0;
			RenderObject? haxeKubaP6zuk = haxeKuba.parent;
			while (haxeKubaP6zuk != null) {
				haxeQoT2l2Kek++;
				haxeKubaP6zuk = haxeKubaP6zuk.parent;
			}
			final EdgeInsets haxeQaqunii = HaxeWeh2.kf2HaxeQoKa5ikQaqun2Kek(haxeKuba, haxeMoto);
			final Rect haxeQoHunani = Rect.fromLTRB(
				haxeWelaLha.left + haxeQaqunii.left,
				haxeWelaLha.top + haxeQaqunii.top,
				haxeWelaLha.right - haxeQaqunii.right,
				haxeWelaLha.bottom - haxeQaqunii.bottom,
			);
			final List<double> haxeQoHat = HaxeWeh2.kf2HaxeKa5ikQoKa5ikS2banaQo(haxeRuva, haxeKuba.size.width, haxeKuba.size.height, haxeRupa: haxeSak.saxeRupa);
			haxeAraqHat.add(_HaxeQoKa5ikAraq(haxeSak, haxeKuba, haxeWelaLha, haxeQoHunani, haxeQoT2l2Kek, haxeQoHat, List<double>.from(haxeQoHat)));
		}
		if (haxeAraqHat.isEmpty) return;
		haxeAraqHat.sort((_HaxeQoKa5ikAraq haxeA, _HaxeQoKa5ikAraq haxeB) => haxeB.ciina.compareTo(haxeA.ciina));
		final Map<RenderObject, _HaxeQoKa5ikAraq> haxeAraqK2fQoKuba = <RenderObject, _HaxeQoKa5ikAraq>{};
		for (final _HaxeQoKa5ikAraq haxeAraq in haxeAraqHat) {
			haxeAraqK2fQoKuba[haxeAraq.kubaQo] = haxeAraq;
		}
		final Map<RenderObject, List<_HaxeQoKa5ikAraq>> haxePiica = <RenderObject, List<_HaxeQoKa5ikAraq>>{};
		for (final _HaxeQoKa5ikAraq haxeAraq in haxeAraqHat) {
			bool haxeAlaHat = false;
			for (final double haxeR in haxeAraq.k2feKek) {
				if (haxeR > 0) haxeAlaHat = true;
			}
			if (!haxeAlaHat) continue;
			RenderObject? haxePutse = haxeAraq.kubaQo.parent;
			while (haxePutse != null) {
				final RenderObject haxeKubaP6zukKuba = haxePutse;
				if (haxeAraqK2fQoKuba.containsKey(haxeKubaP6zukKuba)) haxePiica.putIfAbsent(haxeKubaP6zukKuba, () => <_HaxeQoKa5ikAraq>[]).add(haxeAraq);
				haxePutse = haxeKubaP6zukKuba.parent;
			}
		}
		const double haxeTol = 2.0;
		for (int haxeN2k = 0; haxeN2k < haxeAraqHat.length; haxeN2k++) {
			final _HaxeQoKa5ikAraq haxeAraq = haxeAraqHat[haxeN2k];
			final List<double> haxeK2feCsara = haxeAraq.k2feKek;
			bool haxeAlaHat = false;
			for (final double haxeR in haxeK2feCsara) {
				if (haxeR > 0) haxeAlaHat = true;
			}
			if (!haxeAlaHat) continue;
			final List<_HaxeQoKa5ikAraq>? haxeQoKa5ikTsiizo = haxePiica[haxeAraq.kubaQo];
			if (haxeQoKa5ikTsiizo == null) continue;
			final List<double> haxeTlakakHat = <double>[-1, -1, -1, -1];
			for (final _HaxeQoKa5ikAraq haxeAlaKek in haxeQoKa5ikTsiizo) {
				bool haxeAlaKekAlaHat = false;
				for (final double haxeR in haxeAlaKek.k2feKek) {
					if (haxeR > 0) haxeAlaKekAlaHat = true;
				}
				if (!haxeAlaKekAlaHat) continue;
				final Rect haxeOWelaLha = haxeAlaKek.raqa;
				final double haxeDxCtama = haxeOWelaLha.left - haxeAraq.raqa.left;
				final double haxeDxPtama = haxeAraq.raqa.right - haxeOWelaLha.right;
				final double haxeDyQoSoza = haxeOWelaLha.top - haxeAraq.raqa.top;
				final double haxeDyPsaz = haxeAraq.raqa.bottom - haxeOWelaLha.bottom;
				if ((haxeOWelaLha.left - haxeAraq.bana.left).abs() <= haxeTol && (haxeOWelaLha.top - haxeAraq.bana.top).abs() <= haxeTol) {
					final double haxeTlakak = haxeAlaKek.k2feKek[0] + (haxeDxCtama < haxeDyQoSoza ? haxeDxCtama : haxeDyQoSoza);
					if (haxeTlakak > haxeTlakakHat[0]) haxeTlakakHat[0] = haxeTlakak;
				}
				if ((haxeOWelaLha.right - haxeAraq.bana.right).abs() <= haxeTol && (haxeOWelaLha.top - haxeAraq.bana.top).abs() <= haxeTol) {
					final double haxeTlakak = haxeAlaKek.k2feKek[1] + (haxeDxPtama < haxeDyQoSoza ? haxeDxPtama : haxeDyQoSoza);
					if (haxeTlakak > haxeTlakakHat[1]) haxeTlakakHat[1] = haxeTlakak;
				}
				if ((haxeOWelaLha.right - haxeAraq.bana.right).abs() <= haxeTol && (haxeOWelaLha.bottom - haxeAraq.bana.bottom).abs() <= haxeTol) {
					final double haxeTlakak = haxeAlaKek.k2feKek[2] + (haxeDxPtama < haxeDyPsaz ? haxeDxPtama : haxeDyPsaz);
					if (haxeTlakak > haxeTlakakHat[2]) haxeTlakakHat[2] = haxeTlakak;
				}
				if ((haxeOWelaLha.left - haxeAraq.bana.left).abs() <= haxeTol && (haxeOWelaLha.bottom - haxeAraq.bana.bottom).abs() <= haxeTol) {
					final double haxeTlakak = haxeAlaKek.k2feKek[3] + (haxeDxCtama < haxeDyPsaz ? haxeDxCtama : haxeDyPsaz);
					if (haxeTlakak > haxeTlakakHat[3]) haxeTlakakHat[3] = haxeTlakak;
				}
			}
			for (int haxeKa5ikKek = 0; haxeKa5ikKek < 4; haxeKa5ikKek++) {
				if (haxeTlakakHat[haxeKa5ikKek] >= 0 && haxeTlakakHat[haxeKa5ikKek] < haxeK2feCsara[haxeKa5ikKek]) {
					haxeK2feCsara[haxeKa5ikKek] = haxeTlakakHat[haxeKa5ikKek];
				}
			}
		}
		for (final _HaxeQoKa5ikAraq haxeAraq in haxeAraqHat) {
			final _HaxeQoKa5ikSak haxeSak = haxeAraq.malaaxema;
			final bool haxeKekQoHat = !HaxeWeh2.kf2HaxeQoKa5ikKantiistif(haxeAraq.k2feKek, haxeAraq.xekapii);
			if (haxeKekQoHat != haxeSak.kefHaba || (haxeKekQoHat && !HaxeWeh2.kf2HaxeQoKa5ikKantiistif(haxeAraq.k2feKek, haxeSak.k2feKek))) {
				haxeSak.k2feKek = List<double>.from(haxeAraq.k2feKek);
				haxeSak.kefHaba = haxeKekQoHat;
				if (haxeSak.thaweni.mounted) haxeSak.thaweni.setState(() {});
			}
		}
	}

	static BorderRadius kf2HaxeKa5ikCatu5ek(String ksaka, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSak = HaxeWeh2.haxeQoKa5ikKakzik;
		if (haxeSak != null && haxeSak.saxeSkexa == null) {
			haxeSak.saxeSkexa = ksaka;
			haxeSak.saxeRupa = haxeRupa;
		}
		if (haxeSak != null) {
			final haxeKekQoHat = haxeSak.kakzikTlakak(ksaka, haxeRupa);
			if (haxeKekQoHat != null) return haxeKekQoHat;
		}
		final haxeR = HaxeWeh2.kf2HaxeKa5ikQoKa5ikS2banaQo(ksaka, haxeSefini, haxeL6da, haxeRupa: haxeRupa);
		return BorderRadius.only(
			topLeft: Radius.circular(haxeR[0]),
			topRight: Radius.circular(haxeR[1]),
			bottomRight: Radius.circular(haxeR[2]),
			bottomLeft: Radius.circular(haxeR[3]),
		);
	}
	static BorderRadius kf2HaxePhysKa5ikCatu5ek(String ksaka, double haxeSefini, double haxeL6da) {
		return HaxeWeh2.kf2HaxeKa5ikCatu5ek(ksaka, haxeSefini, haxeL6da, haxeRupa: true);
	}

	static BorderRadius kf2HaxeCat2baQoKa5ik(double haxeSefini, double haxeL6da) {
		return HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da);
	}

	static BorderRadius kf2HaxeCa12naQoKa5ik(double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		return HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da, haxeRupa: haxeRupa);
	}


	static BorderRadius kf2HaxeVem2QoQoKa5ik(double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		return HaxeWeh2.kf2HaxeKa5ikCatu5ek('c2q', haxeSefini, haxeL6da, haxeRupa: haxeRupa);
	}

	static BorderSide kf2HaxeCatu5ekQoCatu5ek(String ksaka, bool haxe1ijesai) {
		final haxeCatu5ek = HaxeWeh2.haxeCatu5ek[ksaka]!;
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return BorderSide(width: haxeCatu5ek.pal6, color: haxeSkexa[haxeCatu5ek.weh2]!);
	}

	static BoxDecoration kf2HaxeThalaHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return BoxDecoration(
			color: haxeSkexa['tanek_c2c2he'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeCa12naHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return BoxDecoration(
			color: haxeSkexa['tanek_sost2'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}





	static BoxDecoration kf2HaxeFlakHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return BoxDecoration(
			color: haxeSkexa['tanek_c2c2he'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeFlakKefHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false, bool haxeSaxeni = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return BoxDecoration(
			color: const Color(0x00000000),
			border: Border.all(color: haxeSkexa[haxeSaxeni ? 'tanek_3ohe' : 'tanek_sost2']!, width: 2),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeSozanuHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return BoxDecoration(
			color: haxeSkexa['tanek_c2c2he'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeCakaxaHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return BoxDecoration(
			color: haxeSkexa['tanek_c2c2he'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeKsakaHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return BoxDecoration(
			color: haxeSkexa['tanek_c2c2he'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('c2q', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeC2w2qkubaHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return BoxDecoration(
			color: haxeSkexa['tanek_c2c2he'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeSakHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return BoxDecoration(
			color: haxeSkexa['kef_sost2'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('c2q', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeVem2Haba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return BoxDecoration(
			color: haxeSkexa['tanek_sost2'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('c2q', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeWeh2Haba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return BoxDecoration(
			color: haxeSkexa['tanek_sost2'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeCab6tem2Haba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return BoxDecoration(
			color: haxeSkexa['tanek_sost2'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('c2q', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeCab6tem2KekHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return BoxDecoration(
			color: haxeSkexa['kef_geles'],
			border: Border.all(color: haxeSkexa['tanek_hunani']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('c2q', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static BoxDecoration kf2HaxeThalaN2taseHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return BoxDecoration(
			color: haxeSkexa['tanek_c2c2he'],
			border: Border.all(color: haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da, haxeRupa: haxeRupa),
		);
	}

	static ButtonStyle kf2HaxeCa12naQo(bool haxe1ijesai, double haxeSefini, double haxeL6da, {bool haxeRupa = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return ButtonStyle(
			backgroundColor: WidgetStateProperty.resolveWith<Color>((Set<WidgetState> haxeSefak) {
				if (haxeSefak.contains(WidgetState.pressed)) {
					return haxeSkexa['tanek_3ohe']!;
				}
				if (haxeSefak.contains(WidgetState.hovered) || haxeSefak.contains(WidgetState.focused)) {
					return haxeSkexa['tanek_3ohe']!;
				}
				return haxeSkexa['tanek_sost2']!;
			}),
			foregroundColor: WidgetStatePropertyAll<Color>(haxeSkexa['kef_geles']!),
			textStyle: WidgetStatePropertyAll<TextStyle>(TextStyle(fontFamily: HaxeWeh2.haxeKefHaga, fontFamilyFallback: HaxeWeh2.haxeKefHagaKek)),
			side: WidgetStateProperty.resolveWith<BorderSide>((Set<WidgetState> haxeSefak) {
				final haxeCatu5ek = haxeSefak.contains(WidgetState.pressed) ? 'catu5ek_2' : 'catu5ek_1';
				return HaxeWeh2.kf2HaxeCatu5ekQoCatu5ek(haxeCatu5ek, haxe1ijesai);
			}),
			shape: WidgetStateProperty.resolveWith<OutlinedBorder>((Set<WidgetState> haxeSefak) {
				final haxeKa5ik = haxeSefak.contains(WidgetState.pressed) ? 'c2q' : 'ka5ik';
				return RoundedRectangleBorder(borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek(haxeKa5ik, haxeSefini, haxeL6da, haxeRupa: haxeRupa));
			}),
			padding: WidgetStatePropertyAll<EdgeInsetsGeometry>(EdgeInsetsDirectional.fromSTEB(12, 12, 12, 12)),
			minimumSize: WidgetStatePropertyAll<Size>(Size(0, 56)),
			tapTargetSize: MaterialTapTargetSize.shrinkWrap,
			overlayColor: WidgetStatePropertyAll<Color>(Colors.transparent),
		);
	}

	static ButtonStyle kf2HaxeRupaCa12naQo(bool haxe1ijesai, double haxeSefini, double haxeL6da) {
		return HaxeWeh2.kf2HaxeCa12naQo(haxe1ijesai, haxeSefini, haxeL6da, haxeRupa: true).copyWith(minimumSize: WidgetStatePropertyAll<Size>(Size(0, 0)));
	}

	static InputDecoration kf2HaxeCat2baHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		final haxeCatu5ek = HaxeWeh2.kf2HaxeCatu5ekQoCatu5ek('catu5ek_1', haxe1ijesai);
		final haxeKa5ik = HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da);
		return InputDecoration(
			filled: true,
			fillColor: haxeSkexa['tanek_sost2'],
			hintStyle: TextStyle(color: haxeSkexa['kef_sost2']),
			contentPadding: EdgeInsetsDirectional.fromSTEB(16, 16, 16, 16),
			border: OutlineInputBorder(borderRadius: haxeKa5ik, borderSide: haxeCatu5ek),
			enabledBorder: OutlineInputBorder(borderRadius: haxeKa5ik, borderSide: haxeCatu5ek),
			focusedBorder: OutlineInputBorder(borderRadius: haxeKa5ik, borderSide: haxeCatu5ek),
		);
	}

	static InputDecoration kf2HaxeQoS2banaHaba(bool haxe1ijesai, double haxeSefini, double haxeL6da) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		final haxeCatu5ek = HaxeWeh2.kf2HaxeCatu5ekQoCatu5ek('catu5ek_1', haxe1ijesai);
		final haxeKa5ik = HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', haxeSefini, haxeL6da);
		return InputDecoration(
			filled: true,
			fillColor: haxeSkexa['tanek_sost2'],
			contentPadding: EdgeInsetsDirectional.fromSTEB(8, 8, 8, 8),
			border: OutlineInputBorder(borderRadius: haxeKa5ik, borderSide: haxeCatu5ek),
			enabledBorder: OutlineInputBorder(borderRadius: haxeKa5ik, borderSide: haxeCatu5ek),
			focusedBorder: OutlineInputBorder(borderRadius: haxeKa5ik, borderSide: haxeCatu5ek),
		);
	}

	static BoxDecoration kf2HaxeK2feS2banaKekHaba(bool haxe1ijesai, bool sukfiiq, double haxeSefini, double haxeL6da) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return BoxDecoration(
			color: sukfiiq ? haxeSkexa['tanek_3ohe'] : haxeSkexa['tanek_sost2'],
			border: Border.all(color: sukfiiq ? haxeSkexa['kef_geles']! : haxeSkexa['tanek_sost2']!, width: 1),
			borderRadius: BorderRadius.circular(HaxeWeh2.haxeQaqun2['qaqun2_m2m2']!),
		);
	}

	static BoxDecoration kf2HaxeQoN2kHaba(bool haxe1ijesai) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return BoxDecoration(color: haxeSkexa['kef_geles'], borderRadius: BorderRadius.circular(HaxeWeh2.haxeQaqun2['qaqun2_m2m2']! / 2));
	}

	static double kf2HaxeVem2QoLha() => HaxeWeh2.haxeQaqun2['qaqun2_puf2']! + HaxeWeh2.haxeQaqun2['qaqun2_x2x2q']! + HaxeWeh2.haxeQaqun2['qaqun2_m2m2']! / 2;

	static BoxDecoration kf2HaxeSkakefaniHaba(bool haxe1ijesai) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		final HaxeCatu5ek haxeCatu5ek = HaxeWeh2.haxeCatu5ek['catu5ek_1']!;
		return BoxDecoration(
			color: haxeSkexa['kef_geles'],
			border: Border.all(color: haxeSkexa[haxeCatu5ek.weh2]!, width: haxeCatu5ek.pal6),
			borderRadius: BorderRadius.circular(HaxeWeh2.haxeQaqun2['qaqun2_m2m2']!),
		);
	}

	static BoxDecoration kf2HaxeCan2kKantoKubaHaba(bool haxe1ijesai) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return BoxDecoration(color: haxeSkexa['kef_geles'], borderRadius: BorderRadius.circular(HaxeWeh2.haxeCan2kKa5ik));
	}

	static Widget kf2HaxeCan2kKantoKuba(bool haxe1ijesai, double haxeSefini, double haxeL6da) {
		return Container(width: haxeSefini, height: haxeL6da, decoration: HaxeWeh2.kf2HaxeCan2kKantoKubaHaba(haxe1ijesai));
	}

	static SliderThemeData kf2HaxeVem2Tom6nu(bool haxe1ijesai) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		return SliderThemeData(
			trackHeight: HaxeWeh2.kf2HaxeVem2QoLha(),
			activeTrackColor: haxeSkexa['tanek_sost2'],
			inactiveTrackColor: haxeSkexa['tanek_sost2'],
			thumbColor: haxeSkexa['kef_geles'],
			overlayColor: Colors.transparent,
			overlayShape: RoundSliderOverlayShape(overlayRadius: HaxeWeh2.kf2HaxeVem2QoLha() / 2),
			showValueIndicator: ShowValueIndicator.never,
			thumbShape: HaxeVem2QoVem2KekKubaQo(haxe1ijesai: haxe1ijesai),
			trackShape: HaxeVem2KubaQo(haxe1ijesai: haxe1ijesai),
		);
	}



	static Widget kf2HaxeCab6tem2({required double haxeVem2Kek, bool haxe1ijesai = false}) {

		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);

		return HaxePal6K2f(k2fKek: (BuildContext qaroxema, BoxConstraints pal6Sefak, Size haxePal6) {

			final BoxDecoration haxeHaba = HaxeWeh2.kf2HaxeCab6tem2Haba(haxe1ijesai, haxePal6.width, haxePal6.height);

			return HaxeWeh2.kf2HaxeT2l2Kuba(

				qo: 'cab6tem2',

				haxeHaba: haxeHaba,

				child: Container(

					decoration: haxeHaba,

					padding: EdgeInsetsDirectional.fromSTEB(4, 4, 4, 4),

					child: SizedBox(

						height: 12,

						child: FractionallySizedBox(

							alignment: AlignmentDirectional.centerStart,

							widthFactor: haxeVem2Kek.clamp(0.0, 1.0),

							child: DecoratedBox(

								decoration: BoxDecoration(

									color: haxeSkexa['kef_geles'],

									borderRadius: BorderRadius.circular(12 / 2),

								),

							),

						),

					),

				),

			);

		});

	}




	static Widget kf2HaxeKsaka({required Widget haxeKek, bool haxe1ijesai = false, bool haxeRupa = false}) {

		return HaxePal6K2f(k2fKek: (BuildContext qaroxema, BoxConstraints pal6Sefak, Size haxePal6) {

			final BoxDecoration haxeHaba = HaxeWeh2.kf2HaxeKsakaHaba(haxe1ijesai, haxePal6.width, haxePal6.height, haxeRupa: haxeRupa);

			return HaxeWeh2.kf2HaxeT2l2Kuba(

				qo: 'ksaka',

				haxeHaba: haxeHaba,

				child: Container(

					padding: EdgeInsetsDirectional.fromSTEB(16, 8, 16, 8),

					decoration: haxeHaba,

					child: haxeKek,

				),

			);

		});

	}



	static Widget kf2HaxeT2l2Weh2Kuba({ ImageProvider? haxeT2l2T2l2Sak }) {

		final Color haxeGeles = HaxeWeh2.kf2HaxeSkexa(false)['t2l2_geles']!;

		if (HaxeWeh2.haxeT2l2Saxe != HaxeT2l2.tahaq) return ColoredBox(color: haxeGeles);

		final Widget haxeT2l2Kek = ColoredBox(color: haxeGeles);

		if (haxeT2l2T2l2Sak == null) return haxeT2l2Kek;

		final Widget haxeT2l2Sak = Image(image: haxeT2l2T2l2Sak, fit: BoxFit.cover, gaplessPlayback: true, errorBuilder: (BuildContext qaroxema, Object error, StackTrace? stackTrace) => haxeT2l2Kek);

		if (HaxeWeh2.haxeT2l2S2yot2baSaxe == HaxeT2l2S2yot2ba.t2l2) {

			return ClipRect(child: Stack(fit: StackFit.expand, children: <Widget>[

				ImageFiltered(imageFilter: ImageFilter.blur(sigmaX: HaxeWeh2.haxeMahaPal6, sigmaY: HaxeWeh2.haxeMahaPal6), child: Transform.scale(scale: HaxeWeh2.haxeMahaS2yot2ba, child: haxeT2l2Sak)),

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

	}


	static const String haxeKefHaga = 'Gawekiif';

	static const List<String> haxeKefHagaKek = <String>['GawekiifKekA', 'GawekiifKekB'];

	static const Map<String, String> haxeTbo = <String, String>{
		'ſן': 'ſꞁ',
		'֭ſɭ': 'ſͅɭ',
		'ͷ̗': 'ᴎ̗',
		'ⰱ': 'w̮',
		'ⱷ̮̀': 'ɛ̀',
		'п́': 'ń',
		'э': 'ꜿ',
		'ц': '𝼐',
		'ԏ͕': 'ɿ͕',
		'ⲝ': 'ᵶ',
	};

	static final List<String> haxeTboKsaka = haxeTbo.keys.toList()..sort((haxeKek, haxeKekTol6) => haxeKekTol6.length.compareTo(haxeKek.length));

	static Map<String, List<String>> haxeSkakefani = <String, List<String>>{};

	static void kf2HaxeSkakefaniSaxeni(Map<String, List<String>> ca1ara) {
		haxeSkakefani = Map<String, List<String>>.from(ca1ara);
	}

	static String kf2HaxeSkakefani(String k61e) {
		final List<String>? haxeKefSkexa = haxeSkakefani[k61e];
		if (haxeKefSkexa == null) return k61e;
		return haxeGawe == 'en' ? haxeKefSkexa[1] : haxeKefSkexa[0];
	}

	static String kf2HaxeTbo(String k61e) {
		final haxeK61e = kf2HaxeSkakefani(k61e);
		final sunta = StringBuffer();
		var ruva = 0;
		while (ruva < haxeK61e.length) {
			var xekox2q = false;
			for (final ksaka in haxeTboKsaka) {
				if (haxeK61e.startsWith(ksaka, ruva)) {
					sunta.write(haxeTbo[ksaka]);
					ruva += ksaka.length;
					xekox2q = true;
					break;
				}
			}
			if (!xekox2q) {
				sunta.write(haxeK61e[ruva]);
				ruva += 1;
			}
		}
		return sunta.toString();
	}

	static ThemeData kf2HaxeTom6nu({bool haxe1ijesai = false}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		final ColorScheme haxeWeh2Tomaanu = ColorScheme.fromSeed(seedColor: haxeSkexa['tanek_3ohe']!, brightness: haxe1ijesai ? Brightness.light : Brightness.dark).copyWith(primary: haxeSkexa['tanek_3ohe'], onPrimary: haxeSkexa['kef_geles'], secondary: haxeSkexa['tanek_3ohe'], onSecondary: haxeSkexa['kef_geles'], surface: haxeSkexa['t2l2_geles'], onSurface: haxeSkexa['kef_geles'], outline: haxeSkexa['tanek_sost2']);
		return ThemeData(
			brightness: haxe1ijesai ? Brightness.light : Brightness.dark,
			colorScheme: haxeWeh2Tomaanu,
			splashFactory: NoSplash.splashFactory,
			splashColor: Colors.transparent,
			highlightColor: Colors.transparent,
			hoverColor: Colors.transparent,
			focusColor: Colors.transparent,
			scaffoldBackgroundColor: haxeSkexa['t2l2_geles'],
			textTheme: TextTheme(bodyMedium: TextStyle(color: haxeSkexa['kef_geles'], fontFamily: HaxeWeh2.haxeKefHaga, fontFamilyFallback: HaxeWeh2.haxeKefHagaKek), bodyLarge: TextStyle(color: haxeSkexa['kef_geles'], fontFamily: HaxeWeh2.haxeKefHaga, fontFamilyFallback: HaxeWeh2.haxeKefHagaKek), labelLarge: TextStyle(color: haxeSkexa['kef_geles'], fontFamily: HaxeWeh2.haxeKefHaga, fontFamilyFallback: HaxeWeh2.haxeKefHagaKek)),
			filledButtonTheme: FilledButtonThemeData(style: HaxeWeh2.kf2HaxeCa12naQo(haxe1ijesai, HaxeWeh2.haxeQaqun2['qaqun2_puf2']! * 3 + HaxeWeh2.haxeQaqun2['qaqun2_m2m2']!, HaxeWeh2.haxeQaqun2['qaqun2_puf2']! * 3 + HaxeWeh2.haxeQaqun2['qaqun2_m2m2']!)),
			outlinedButtonTheme: OutlinedButtonThemeData(style: HaxeWeh2.kf2HaxeCa12naQo(haxe1ijesai, HaxeWeh2.haxeQaqun2['qaqun2_puf2']! * 3 + HaxeWeh2.haxeQaqun2['qaqun2_m2m2']!, HaxeWeh2.haxeQaqun2['qaqun2_puf2']! * 3 + HaxeWeh2.haxeQaqun2['qaqun2_m2m2']!)),
			textButtonTheme: TextButtonThemeData(style: HaxeWeh2.kf2HaxeCa12naQo(haxe1ijesai, HaxeWeh2.haxeQaqun2['qaqun2_puf2']! * 3 + HaxeWeh2.haxeQaqun2['qaqun2_m2m2']!, HaxeWeh2.haxeQaqun2['qaqun2_puf2']! * 3 + HaxeWeh2.haxeQaqun2['qaqun2_m2m2']!)),
			inputDecorationTheme: InputDecorationThemeData(
				filled: true,
				fillColor: haxeSkexa['tanek_sost2'],
				hintStyle: TextStyle(color: haxeSkexa['kef_sost2']),
				border: OutlineInputBorder(borderRadius: HaxeWeh2.kf2HaxeKa5ikCatu5ek('ka5ik', HaxeWeh2.haxeQaqun2['qaqun2_puf2']! * 3 + HaxeWeh2.haxeQaqun2['qaqun2_m2m2']!, HaxeWeh2.haxeQaqun2['qaqun2_puf2']! * 3 + HaxeWeh2.haxeQaqun2['qaqun2_m2m2']!), borderSide: HaxeWeh2.kf2HaxeCatu5ekQoCatu5ek('catu5ek_1', haxe1ijesai)),
			),
		);
	}
}

class HaxeVem2KubaQo extends RoundedRectSliderTrackShape {
	const HaxeVem2KubaQo({this.haxe1ijesai = false});

	final bool haxe1ijesai;

	@override
	Rect getPreferredRect({required RenderBox parentBox, Offset offset = Offset.zero, required SliderThemeData sliderTheme, bool isEnabled = false, bool isDiscrete = false}) {
		final double haxeVem2KantoLha = sliderTheme.trackHeight ?? HaxeWeh2.kf2HaxeVem2QoLha();
		return Rect.fromLTWH(offset.dx, offset.dy + (parentBox.size.height - haxeVem2KantoLha) / 2, parentBox.size.width, haxeVem2KantoLha);
	}

	@override
	void paint(PaintingContext qaroxema, Offset offset, {double additionalActiveTrackHeight = 0, required Animation<double> enableAnimation, bool isDiscrete = false, bool isEnabled = false, required RenderBox parentBox, Offset? secondaryOffset, required SliderThemeData sliderTheme, required TextDirection textDirection, required Offset thumbCenter}) {
		final haxeWelaLha = getPreferredRect(parentBox: parentBox, offset: offset, sliderTheme: sliderTheme, isEnabled: isEnabled, isDiscrete: isDiscrete);
		final RRect haxeVem2Kanto = RRect.fromRectAndRadius(haxeWelaLha, Radius.circular(haxeWelaLha.height / 2));
		final Paint haxeP6zuk = Paint()
			..style = PaintingStyle.fill
			..color = sliderTheme.inactiveTrackColor ?? const Color(0x20FFFFFF);
		qaroxema.canvas.drawRRect(haxeVem2Kanto, haxeP6zuk);
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		final double haxeP6zukLha = haxeWelaLha.height;
		final double haxeP6zukTlakak = (thumbCenter.dx + haxeP6zukLha / 2).clamp(haxeWelaLha.left, haxeWelaLha.right);
		if (haxeP6zukTlakak > haxeWelaLha.left) {
			final RRect haxeC2x = RRect.fromRectAndRadius(Rect.fromLTRB(haxeWelaLha.left, haxeWelaLha.center.dy - haxeP6zukLha / 2, haxeP6zukTlakak, haxeWelaLha.center.dy + haxeP6zukLha / 2), Radius.circular(haxeP6zukLha / 2));
			final Paint haxeC2xK2feWeh2 = Paint()
				..style = PaintingStyle.fill
				..color = haxeSkexa['kef_geles']!;
			qaroxema.canvas.drawRRect(haxeC2x, haxeC2xK2feWeh2);
		}
		final HaxeCatu5ek haxeCatu5ek = HaxeWeh2.haxeCatu5ek['catu5ek_1']!;
		final Paint haxeQoCatu5ek = Paint()
			..style = PaintingStyle.stroke
			..strokeWidth = haxeCatu5ek.pal6
			..color = haxeSkexa[haxeCatu5ek.weh2]!;
		qaroxema.canvas.drawRRect(RRect.fromRectAndRadius(haxeWelaLha.deflate(haxeCatu5ek.pal6 / 2), Radius.circular(haxeWelaLha.height / 2 - haxeCatu5ek.pal6 / 2)), haxeQoCatu5ek);
	}
}

class HaxeVem2QoVem2KekKubaQo extends SliderComponentShape {
	const HaxeVem2QoVem2KekKubaQo({this.haxe1ijesai = false});

	final bool haxe1ijesai;

	@override
	Size getPreferredSize(bool isEnabled, bool isDiscrete) => Size(HaxeWeh2.haxeQaqun2['qaqun2_puf2']!, HaxeWeh2.haxeQaqun2['qaqun2_puf2']!);

	@override
	void paint(PaintingContext qaroxema, Offset center, {required Animation<double> activationAnimation, required Animation<double> enableAnimation, required bool isDiscrete, required TextPainter labelPainter, required RenderBox parentBox, required SliderThemeData sliderTheme, required TextDirection textDirection, required double value, required double textScaleFactor, required Size sizeWithOverflow}) {
		final haxeSkexa = HaxeWeh2.kf2HaxeSkexa(haxe1ijesai);
		final double haxeP6zukQoKa5ik = HaxeWeh2.haxeQaqun2['qaqun2_puf2']! / 2;
		final double haxeTiiqiiWela = HaxeWeh2.haxeQaqun2['qaqun2_m2m2']! / 2;
		final haxeP6zuk = Paint()
			..style = PaintingStyle.fill
			..color = sliderTheme.thumbColor ?? haxeSkexa['kef_geles']!;
		qaroxema.canvas.drawCircle(center, haxeP6zukQoKa5ik, haxeP6zuk);
		final haxeTiiqii = Paint()
			..style = PaintingStyle.stroke
			..strokeWidth = haxeTiiqiiWela
			..color = haxeSkexa['t2l2_geles']!;
		qaroxema.canvas.drawCircle(center, haxeP6zukQoKa5ik - haxeTiiqiiWela / 2, haxeTiiqii);
	}
}
